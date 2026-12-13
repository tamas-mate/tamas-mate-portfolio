// prettier.config.cjs
/** @type {import("prettier").Config} */
module.exports = {
	plugins: [require.resolve("prettier-plugin-tailwindcss")],
	// Tailwind 4 has no JS config: the plugin reads theme, breakpoints and custom utilities from the CSS entry.
	tailwindStylesheet: "./src/index.css",
	// Also sort class lists passed to these helpers.
	tailwindFunctions: ["cl"],
};
