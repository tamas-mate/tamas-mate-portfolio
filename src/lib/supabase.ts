import { createClient, type SupabaseClient, type SupabaseClientOptions } from "@supabase/supabase-js";

let client: SupabaseClient | undefined;

export class SupabaseConfigurationError extends Error {
	constructor(cause: unknown) {
		super("Supabase client initialization failed", { cause });
		this.name = "SupabaseConfigurationError";
	}
}

export const getSupabase = (options: SupabaseClientOptions<"public"> = {}): SupabaseClient => {
	if (client) return client;

	const url = import.meta.env.VITE_SUPABASE_URL;
	const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

	if (!url || !key) {
		throw new SupabaseConfigurationError(new Error("VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY is not set"));
	}

	try {
		client = createClient(url, key, {
			...options,
			db: {
				...options.db,
				retry: false,
			},
		});

		return client;
	} catch (cause) {
		throw new SupabaseConfigurationError(cause);
	}
};
