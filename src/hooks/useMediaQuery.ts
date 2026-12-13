import { useSyncExternalStore } from "react";

export const useMediaQuery = (query: string) => {
	// React Compiler memoizes this per `query`, so React resubscribes only when the query changes.
	const subscribe = (onChange: () => void) => {
		const mediaQueryList = window.matchMedia(query);

		mediaQueryList.addEventListener("change", onChange);

		return () => mediaQueryList.removeEventListener("change", onChange);
	};

	const getSnapshot = () => window.matchMedia(query).matches;

	// The snapshot is read during render, so a new query is correct immediately, not after its next change event.
	return useSyncExternalStore(subscribe, getSnapshot);
};
