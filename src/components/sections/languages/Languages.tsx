import { useTranslation } from "react-i18next";

import Panel from "@/components/ui/Panel";
import PortfolioSection from "@/components/ui/PortfolioSection";
import SVGComponent from "@/components/ui/SVGComponent";

import { useTranslatedList } from "@/hooks/useTranslatedList";

type LanguagesProps = {
	languages: string;
};

const Languages = ({ languages }: LanguagesProps) => {
	const { t } = useTranslation();
	const languageList = useTranslatedList(languages);

	return (
		<PortfolioSection id="languages" title={t("main.sections.languages")} iconName="languages">
			<Panel>
				<ul className="flex flex-col gap-y-6 xsl:flex-row xsl:gap-y-0">
					{languageList.map((language) => (
						<li key={language} className="flex w-full items-center justify-start gap-2 xsl:w-1/3">
							<span className="flex h-lh items-center">
								<SVGComponent className="size-5 flex-none stroke-accent" viewBox="0 0 20 20">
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
