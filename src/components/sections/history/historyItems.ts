import type { Content, HistoryItem } from "@/types";

// The group an entry is stored in decides where it links to. Optional fields and translated text play no part.
export const toHistoryItems = ({ work, education }: Content["main"]["timeline"]): HistoryItem[] => [
	...work.map((entry) => ({ ...entry, sectionId: "work_history" as const })),
	...education.map((entry) => ({ ...entry, sectionId: "education" as const })),
];
