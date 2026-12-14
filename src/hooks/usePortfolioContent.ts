import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

import rawFallbackContent from "@/data/content.json";
import { InvalidContentError, parseContent } from "@/data/parseContent";
import { getSupabase, SupabaseConfigurationError } from "@/lib/supabase";

import type { Content } from "@/types/content";

const loadFallbackContent = (): Content => {
	const content = parseContent(rawFallbackContent);

	// This file ships with the app, so a mismatch is a developer mistake: fail loudly while developing.
	if (!content) throw new InvalidContentError();

	return content;
};

const fallbackContent = loadFallbackContent();

const REQUEST_TIMEOUT_MS = 8_000;

export function usePortfolioContent() {
	const query = useQuery<Content, Error>({
		queryKey: ["portfolio_content"],
		queryFn: async ({ signal }) => {
			const { data, error } = await getSupabase()
				.from("portfolio_content")
				.select("content")
				// Cancel when TanStack Query cancels, or when one attempt takes too long.
				.abortSignal(AbortSignal.any([signal, AbortSignal.timeout(REQUEST_TIMEOUT_MS)]))
				.single();

			if (error) throw error;

			const content = parseContent(data.content);

			if (!content) throw new InvalidContentError();

			return content;
		},
		refetchOnWindowFocus: false,
		retry: (failureCount, error) =>
			!(error instanceof SupabaseConfigurationError) && !(error instanceof InvalidContentError) && failureCount < 3,
	});
	const content = query.data ?? fallbackContent;
	const showInitialLoader = query.isPending && !query.isFetched;
	const error = query.error;

	useEffect(() => {
		if (error) {
			console.error("Error fetching portfolio content:", error);
		}
	}, [error]);

	return {
		showInitialLoader,
		content,
	};
}
