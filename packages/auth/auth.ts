import { config } from "@repo/config";
import {
	db,
	getInvitationById,
	getPurchasesByOrganizationId,
	getPurchasesByUserId,
	getUserByEmail,
	resolveActiveOrganizationIdForLogin,
	setUserLastActiveOrganizationId,
} from "@repo/database";
import type { Locale } from "@repo/i18n";
import { logger } from "@repo/logs";
import { sendEmail } from "@repo/mail";
import { cancelSubscription } from "@repo/payments";
import { getBaseUrl } from "@repo/utils";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import {
	admin,
	captcha,
	createAuthMiddleware,
	magicLink,
	openAPI,
	organization,
	twoFactor,
	username,
} from "better-auth/plugins";
import { passkey } from "better-auth/plugins/passkey";
import { parse as parseCookies } from "cookie";
import { buildOrganizationInviteUrl } from "./lib/invite";
import { updateSeatsInOrganizationSubscription } from "./lib/organization";
import { decryptAuthPasswords } from "./lib/password-crypto";
import { invitationOnlyPlugin } from "./plugins/invitation-only";
import { platformAdminOrgAccessPlugin } from "./plugins/platform-admin-org-access";
import { resilientStopImpersonatingPlugin } from "./plugins/resilient-stop-impersonating";

const recaptchaSecretKey = process.env.RECAPTCHA_SECRET_KEY?.trim();
const recaptchaMinScore = Number.parseFloat(
	process.env.RECAPTCHA_MIN_SCORE ?? "0.5",
);

const getLocaleFromRequest = (request?: Request) => {
	const cookies = parseCookies(request?.headers.get("cookie") ?? "");
	return (
		(cookies[config.i18n.localeCookieName] as Locale) ??
		config.i18n.defaultLocale
	);
};

const appUrl = getBaseUrl();

export const auth = betterAuth({
	baseURL: appUrl,
	trustedOrigins: [appUrl],
	appName: config.appName,
	database: prismaAdapter(db, {
		provider: "postgresql",
	}),
	advanced: {
		database: {
			generateId: false,
		},
	},
	session: {
		expiresIn: config.auth.sessionCookieMaxAge,
		// Keep sliding renewal within the 30-minute window so active use
		// refreshes the session, but idle sessions expire after 30 minutes.
		updateAge: Math.floor(config.auth.sessionCookieMaxAge / 2),
		freshAge: 0,
	},
	databaseHooks: {
		session: {
			create: {
				before: async (session) => {
					const activeOrganizationId =
						await resolveActiveOrganizationIdForLogin(
							session.userId,
						);
					if (!activeOrganizationId) {
						return;
					}
					return {
						data: {
							...session,
							activeOrganizationId,
						},
					};
				},
				after: async (session) => {
					const activeOrganizationId =
						typeof session?.activeOrganizationId === "string"
							? session.activeOrganizationId
							: null;
					if (!session?.userId || !activeOrganizationId) {
						return;
					}
					// Persist fallback (first membership) chosen at login too.
					await setUserLastActiveOrganizationId(
						session.userId,
						activeOrganizationId,
					);
				},
			},
			update: {
				before: async (session, context) => {
					// Better Auth's updateWithHooks replaces the payload with
					// whatever this hook returns. Bare `return` becomes
					// `undefined` and wipes the update (breaks org switching).
					if (
						!Object.prototype.hasOwnProperty.call(
							session,
							"activeOrganizationId",
						)
					) {
						return { data: session };
					}

					const authContext = context as
						| {
								context?: {
									session?: {
										session?: { userId?: string };
										user?: { id?: string };
									};
								};
								session?: {
									session?: { userId?: string };
									user?: { id?: string };
								};
						  }
						| null
						| undefined;
					const userId =
						authContext?.context?.session?.session?.userId ??
						authContext?.context?.session?.user?.id ??
						authContext?.session?.session?.userId ??
						authContext?.session?.user?.id ??
						(typeof (session as { userId?: unknown }).userId ===
						"string"
							? (session as { userId: string }).userId
							: undefined);

					if (userId) {
						const activeOrganizationId =
							typeof (
								session as { activeOrganizationId?: unknown }
							).activeOrganizationId === "string"
								? (session as { activeOrganizationId: string })
										.activeOrganizationId
								: null;

						await setUserLastActiveOrganizationId(
							userId,
							activeOrganizationId,
						);
					}

					return { data: session };
				},
			},
		},
	},
	// account: {
	// 	accountLinking: {
	// 		enabled: true,
	// 		trustedProviders: ["google", "github"],
	// 	},
	// },
	hooks: {
		after: createAuthMiddleware(async (ctx) => {
			if (ctx.path.startsWith("/organization/accept-invitation")) {
				const { invitationId } = ctx.body;

				if (!invitationId) {
					return;
				}

				const invitation = await getInvitationById(invitationId);

				if (!invitation) {
					return;
				}

				await updateSeatsInOrganizationSubscription(
					invitation.organizationId,
				);
			} else if (ctx.path.startsWith("/organization/remove-member")) {
				const { organizationId } = ctx.body;

				if (!organizationId) {
					return;
				}

				await updateSeatsInOrganizationSubscription(organizationId);
			}
		}),
		before: createAuthMiddleware(async (ctx) => {
			let body = ctx.body as Record<string, unknown> | undefined;

			if (body && typeof body === "object") {
				try {
					body = await decryptAuthPasswords(body);
				} catch (error) {
					throw new APIError("BAD_REQUEST", {
						message:
							error instanceof Error
								? error.message
								: "Invalid encrypted password",
					});
				}
			}

			if (
				ctx.path.startsWith("/delete-user") ||
				ctx.path.startsWith("/organization/delete")
			) {
				const userId = ctx.context.session?.session.userId;
				const organizationId =
					typeof body?.organizationId === "string"
						? body.organizationId
						: undefined;

				if (userId || organizationId) {
					const purchases = organizationId
						? await getPurchasesByOrganizationId(organizationId)
						: // biome-ignore lint/style/noNonNullAssertion: This is a valid case
							await getPurchasesByUserId(userId!);
					const subscriptions = purchases.filter(
						(purchase) =>
							purchase.type === "SUBSCRIPTION" &&
							purchase.subscriptionId !== null,
					);

					if (subscriptions.length > 0) {
						for (const subscription of subscriptions) {
							await cancelSubscription(
								// biome-ignore lint/style/noNonNullAssertion: This is a valid case
								subscription.subscriptionId!,
							);
						}
					}
				}
			}

			if (body && body !== ctx.body) {
				return {
					context: {
						...ctx,
						body,
					},
				};
			}
		}),
	},
	user: {
		additionalFields: {
			onboardingComplete: {
				type: "boolean",
				required: false,
			},
			locale: {
				type: "string",
				required: false,
			},
		},
		deleteUser: {
			enabled: true,
		},
		changeEmail: {
			enabled: true,
			sendChangeEmailVerification: async (
				{ user: { email, name }, url },
				request,
			) => {
				const locale = getLocaleFromRequest(request);
				await sendEmail({
					to: email,
					templateId: "emailVerification",
					context: {
						url,
						name,
					},
					locale,
				});
			},
		},
	},
	emailAndPassword: {
		enabled: true,
		// If signup is disabled, the only way to sign up is via an invitation. So in this case we can auto sign in the user, as the email is already verified by the invitation.
		// If signup is enabled, we can't auto sign in the user, as the email is not verified yet.
		autoSignIn: !config.auth.enableSignup,
		requireEmailVerification: config.auth.enableSignup,
		sendResetPassword: async ({ user, url }, request) => {
			const locale = getLocaleFromRequest(request);
			await sendEmail({
				to: user.email,
				templateId: "forgotPassword",
				context: {
					url,
					name: user.name,
				},
				locale,
			});
		},
	},
	emailVerification: {
		sendOnSignUp: config.auth.enableSignup,
		autoSignInAfterVerification: true,
		sendVerificationEmail: async (
			{ user: { email, name }, url },
			request,
		) => {
			const locale = getLocaleFromRequest(request);
			await sendEmail({
				to: email,
				templateId: "emailVerification",
				context: {
					url,
					name,
				},
				locale,
			});
		},
	},
	// socialProviders: {
	// 	google: {
	// 		clientId: process.env.GOOGLE_CLIENT_ID as string,
	// 		clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
	// 		scope: ["email", "profile"],
	// 	},
	// 	github: {
	// 		clientId: process.env.GITHUB_CLIENT_ID as string,
	// 		clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
	// 		scope: ["user:email"],
	// 	},
	// },
	plugins: [
		username(),
		admin({
			impersonationSessionDuration: 60 * 60,
		}),
		// After admin(): overrides stopImpersonating with admin_session cookie fallback.
		resilientStopImpersonatingPlugin(),
		passkey(),
		magicLink({
			disableSignUp: false,
			sendMagicLink: async ({ email, url }, request) => {
				const locale = getLocaleFromRequest(request);
				await sendEmail({
					to: email,
					templateId: "magicLink",
					context: {
						url,
					},
					locale,
				});
			},
		}),
		organization({
			sendInvitationEmail: async (
				{ email, id, organization },
				request,
			) => {
				const locale = getLocaleFromRequest(request);
				const existingUser = await getUserByEmail(email);
				const url = buildOrganizationInviteUrl({
					invitationId: id,
					email,
					existingUser: Boolean(existingUser),
				});

				await sendEmail({
					to: email,
					templateId: "organizationInvitation",
					locale,
					context: {
						organizationName: organization.name,
						url,
					},
				});
			},
		}),
		// After organization(): platform admins can list/set/load any org.
		platformAdminOrgAccessPlugin(),
		openAPI(),
		invitationOnlyPlugin(),
		twoFactor(),
		...(recaptchaSecretKey
			? [
					captcha({
						provider: "google-recaptcha",
						secretKey: recaptchaSecretKey,
						minScore: Number.isFinite(recaptchaMinScore)
							? recaptchaMinScore
							: 0.5,
						endpoints: [
							"/sign-up/email",
							"/sign-in/email",
							"/sign-in/magic-link",
							"/request-password-reset",
							"/forget-password",
						],
					}),
				]
			: []),
		// Must be last so Set-Cookie from auth.api calls reaches Next.js cookies().
		nextCookies(),
	],
	onAPIError: {
		onError(error, ctx) {
			logger.error(error, { ctx });
		},
	},
});

export * from "./lib/organization";

export type Session = typeof auth.$Infer.Session;

export type ActiveOrganization = NonNullable<
	Awaited<ReturnType<typeof auth.api.getFullOrganization>>
>;

export type Organization = typeof auth.$Infer.Organization;

export type OrganizationMemberRole =
	ActiveOrganization["members"][number]["role"];

export type OrganizationInvitationStatus = typeof auth.$Infer.Invitation.status;

export type OrganizationMetadata = Record<string, unknown> | undefined;
