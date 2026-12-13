/// <reference types="vite/client" />

// Makes import.meta.env reject variable names that are not declared below (catches typos).
interface ViteTypeOptions {
	strictImportMetaEnv: unknown;
}

// Optional on purpose: a fresh checkout has no .env.local, so every reader must handle "missing".
interface ImportMetaEnv {
	readonly VITE_SUPABASE_URL?: string;
	readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string;
	readonly VITE_RECAPTCHA_SITE_KEY?: string;
	readonly VITE_EMAILJS_PUBLIC_KEY?: string;
	readonly VITE_EMAILJS_SERVICE_ID?: string;
	readonly VITE_EMAILJS_TEMPLATE_ID?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
