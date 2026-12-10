import { useTranslation } from "react-i18next";

import Panel from "@/components/ui/Panel";
import PortfolioSection from "@/components/ui/PortfolioSection";
import Skill from "./Skill";

import type { SkillsProps } from "@/types";

const Skills = ({ skills }: SkillsProps) => {
	const { t } = useTranslation();
	const skillsArray = t(skills, { returnObjects: true }) as string[];

	return (
		<PortfolioSection id="skills" title={t("main.sections.skills")} iconName="skills">
			<Panel>
				<ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
					{skillsArray.map((skill) => {
						return <Skill key={skill} skill={skill} />;
					})}
				</ul>
			</Panel>
		</PortfolioSection>
	);
};

export default Skills;
