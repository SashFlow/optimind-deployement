"use client";

import type { Session } from "@repo/auth";
import { authClient } from "@repo/auth/client";
import { useQueryClient } from "@tanstack/react-query";

import React, { type ReactNode, useContext, useEffect, useState } from "react";
import { redirectToLoginOnSessionExpiry } from "@/lib/auth-redirect";
import { sessionQueryKey, useSessionQuery } from "@/services/auth";

export const SessionContext = React.createContext<
	| {
			session: Session["session"] | null;
			user: Session["user"] | null;
			loaded: boolean;
			reloadSession: () => Promise<void>;
	  }
	| undefined
>(undefined);

export function SessionProvider({ children }: { children: ReactNode }) {
	const queryClient = useQueryClient();

	const { data: session, refetch, isFetched } = useSessionQuery();
	const [loaded, setLoaded] = useState(!!session);
	const [hadSession, setHadSession] = useState(!!session);

	useEffect(() => {
		if (session && !loaded) {
			setLoaded(true);
		}
	}, [session, loaded]);

	useEffect(() => {
		if (session) {
			setHadSession(true);
		}
	}, [session]);

	// Server components read the session with disableRefresh. Kick a client
	// getSession on mount so sliding cookie renewal can run when due.
	useEffect(() => {
		void refetch();
	}, [refetch]);

	// After a successful session fetch returns null, send expired users back
	// to login. Skip until we have fetched at least once so public/auth pages
	// that never had a session are left alone.
	useEffect(() => {
		if (!isFetched || session || !hadSession) {
			return;
		}

		redirectToLoginOnSessionExpiry();
	}, [hadSession, isFetched, session]);

	return (
		<SessionContext.Provider
			value={{
				loaded,
				session: session?.session ?? null,
				user: session?.user ?? null,
				reloadSession: async () => {
					const { data: newSession, error } =
						await authClient.getSession({
							query: {
								disableCookieCache: true,
							},
						});

					if (error) {
						throw new Error(
							error.message || "Failed to fetch session",
						);
					}

					queryClient.setQueryData(sessionQueryKey, () => newSession);
				},
			}}
		>
			{children}
		</SessionContext.Provider>
	);
}

export const useSession = () => {
	const sessionContext = useContext(SessionContext);

	if (sessionContext === undefined) {
		throw new Error("useSession must be used within SessionProvider");
	}

	return sessionContext;
};
