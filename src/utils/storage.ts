// localStorage can throw: browsers that block site data throw a SecurityError on access,
// and a full quota throws on write. Preferences are a convenience, so failures fall back quietly.

export const readStorage = (key: string): string | null => {
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
};

export const writeStorage = (key: string, value: string) => {
	try {
		localStorage.setItem(key, value);
	} catch {
		// The preference then lasts for this visit only.
	}
};
