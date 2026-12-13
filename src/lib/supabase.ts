import { PostgrestClient } from "@supabase/postgrest-js";

let client: PostgrestClient | undefined;

export class SupabaseConfigurationError extends Error {
	constructor(cause: unknown) {
		super("Supabase client initialization failed", { cause });
		this.name = "SupabaseConfigurationError";
	}
}

export const getSupabase = (): PostgrestClient => {
	if (client) return client;

	const url = import.meta.env.VITE_SUPABASE_URL;
	const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

	if (!url || !key) {
		throw new SupabaseConfigurationError(new Error("VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY is not set"));
	}

	try {
		// Supabase serves its database API (PostgREST) under /rest/v1. new URL throws on a malformed URL.
		client = new PostgrestClient(new URL("/rest/v1", url).href, {
			headers: { apikey: key },
			retry: false,
		});

		return client;
	} catch (cause) {
		throw new SupabaseConfigurationError(cause);
	}
};
