import { useTranslation } from "react-i18next";

import Panel from "@/components/ui/Panel";
import PortfolioSection from "@/components/ui/PortfolioSection";
import SVGComponent from "../../ui/SVGComponent";

import { useTranslatedList } from "@/hooks/useTranslatedList";
import type { LanguagesProps } from "@/types";

const Languages = ({ languages }: LanguagesProps) => {
	const { t } = useTranslation();
	const languageList = useTranslatedList(languages);

	return (
		<PortfolioSection id="languages" title={t("main.sections.languages")} iconName="languages">
			<Panel>
				<ul className="xsl:flex-row xsl:gap-y-0 flex flex-col gap-y-6">
					{languageList.map((language) => (
						<li key={language} className="xsl:w-1/3 flex w-full items-center justify-start gap-2">
							<span className="flex h-lh items-center">
								<SVGComponent className="stroke-accent size-5 flex-none" viewBox="0 0 20 20">
									<circle cx="10" cy="10" r="5" fill="none" strokeWidth="5" />
								</SVGComponent>
							</span>
							<span>{language}</span>
						</li>
					))}
				</ul>
			</Panel>
		</PortfolioSection>
	);
};

export default Languages;
