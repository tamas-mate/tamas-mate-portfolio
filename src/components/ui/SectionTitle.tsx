import SVGComponent from "./SVGComponent";

import icons from "../../assets/icons/data.json";

import { cl } from "@/utils/utils";

type SectionTitleProps = {
	id?: string;
	title: string;
	iconName: keyof typeof icons;
	stroke?: boolean;
};

const SectionTitle = ({ id, title, iconName, stroke }: SectionTitleProps) => {
	return (
		<div className="flex items-center gap-x-6 pt-7.5 pl-6 sm:pl-0">
			<SVGComponent className={cl("size-6 fill-gray", stroke && "stroke-gray")} {...icons[iconName]} />
			<h2 id={id} className="w-full text-2xl uppercase">
				{title}
			</h2>
		</div>
	);
};

export default SectionTitle;
