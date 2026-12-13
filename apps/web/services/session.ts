import { auth } from "@repo/auth";
import {
	getInvitationById,
	listAllOrganizations,
	listOrganizationsForUser,
} from "@repo/database";
import { headers } from "next/headers";
import { cache } from "react";

export const getSession = cache(async () => {
	const session = await auth.api.getSession({
		headers: await headers(),
		query: {
			disableCookieCache: true,
			// RSCs cannot set cookies. Refreshing here would extend the DB
			// session without updating the browser cookie, so active users
			// still get logged out when the original cookie maxAge elapses.
			// Client-side getSession (via /api/auth) owns sliding renewal.
			disableRefresh: true,
		},
	});

	return session;
});

export const getActiveOrganization = cache(async (slug: string) => {
	try {
		const activeOrganization = await auth.api.getFullOrganization({
			query: {
				organizationSlug: slug,
			},
			headers: await headers(),
		});

		return activeOrganization;
	} catch {
		return null;
	}
});

export const getOrganizationList = cache(async () => {
	const session = await getSession();
	if (!session?.user?.id) {
		return [];
	}

	try {
		const organizationList = await auth.api.listOrganizations({
			headers: await headers(),
		});
		if (organizationList) {
			return organizationList;
		}
	} catch {
		// Fall through to a direct DB read when the auth route fails
		// (e.g. nested getSession bugs in before-hooks).
	}

	try {
		if (session.user.role === "admin") {
			return await listAllOrganizations();
		}
		return await listOrganizationsForUser(session.user.id);
	} catch {
		return [];
	}
});

export const getUserAccounts = cache(async () => {
	try {
		const userAccounts = await auth.api.listUserAccounts({
			headers: await headers(),
		});

		return userAccounts;
	} catch {
		return [];
	}
});

export const getUserPasskeys = cache(async () => {
	try {
		const userPasskeys = await auth.api.listPasskeys({
			headers: await headers(),
		});

		return userPasskeys;
	} catch {
		return [];
	}
});

export const getInvitation = cache(async (id: string) => {
	try {
		return await getInvitationById(id);
	} catch {
		return null;
	}
});
