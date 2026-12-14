import { useState } from "react";
import { useTranslation } from "react-i18next";

import SVGComponent from "@/components/ui/SVGComponent";

import { useTranslatedList } from "@/hooks/useTranslatedList";
import { cl } from "@/utils/utils";

type TimelineItemDetailsProps = {
	/** Unique id of the panel, referenced by the button's aria-controls. */
	id: string;
	/** Translation key whose value is the list of bullet points. */
	extraContentKey: string;
};

const TimelineItemDetails = ({ id, extraContentKey }: TimelineItemDetailsProps) => {
	const { t } = useTranslation();
	const items = useTranslatedList(extraContentKey);
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div className="max-w-xl">
			<button
				type="button"
				aria-expanded={isOpen}
				aria-controls={id}
				onClick={() => setIsOpen((open) => !open)}
				className="group flex cursor-pointer items-center justify-start gap-4 py-3 lg:py-0"
			>
				<span className="text-accent-strong dark:text-white dark:group-hover:text-accent">
					{t("main.timeline.details")}
				</span>
				<span
					aria-hidden="true"
					className={cl("transition-transform duration-500 motion-reduce:transition-none", !isOpen && "-rotate-180")}
				>
					<SVGComponent
						className="h-3 w-4.5 stroke-accent dark:stroke-white dark:group-hover:stroke-accent"
						viewBox="0 0 18 12"
					>
						<path fill="none" strokeWidth="3" d="M2 10 L9 3 L16 10" />
					</SVGComponent>
				</span>
			</button>
			{/*
			 * Collapsed = visibility: hidden, which removes the bullets from the accessibility tree.
			 * visibility is transitioned too, so it flips only after the height animation finishes.
			 */}
			<div
				id={id}
				className={cl(
					"grid transition-[grid-template-rows,visibility] duration-500 motion-reduce:transition-none",
					isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
				)}
			>
				<div className="overflow-hidden">
					<ul className="mt-2 flex flex-col gap-y-2">
						{items.map((item) => (
							<li key={item} className="flex items-start gap-x-4 text-pretty">
								<span className="-ml-1 flex h-lh items-center">
									<SVGComponent className="size-5 flex-none fill-accent" viewBox="0 0 20 20">
										<circle cx="10" cy="10" r="5" />
									</SVGComponent>
								</span>
								<p>{item}</p>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
};

export default TimelineItemDetails;
