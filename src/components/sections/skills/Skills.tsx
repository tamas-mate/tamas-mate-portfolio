import { useTranslation } from "react-i18next";

import Panel from "@/components/ui/Panel";
import PortfolioSection from "@/components/ui/PortfolioSection";
import Skill from "./Skill";

import { useTranslatedList } from "@/hooks/useTranslatedList";
import type { SkillsProps } from "@/types";

const Skills = ({ skills }: SkillsProps) => {
	const { t } = useTranslation();
	const skillList = useTranslatedList(skills);

	return (
		<PortfolioSection id="skills" title={t("main.sections.skills")} iconName="skills">
			<Panel>
				<ul className="xsl:grid-cols-2 grid grid-cols-1 gap-4 lg:grid-cols-3">
					{skillList.map((skill) => {
						return <Skill key={skill} skill={skill} />;
					})}
				</ul>
			</Panel>
		</PortfolioSection>
	);
};

export default Skills;
