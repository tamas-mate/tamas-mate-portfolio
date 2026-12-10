import { useTranslation } from "react-i18next";

import Panel from "@/components/ui/Panel";
import PortfolioSection from "@/components/ui/PortfolioSection";
import SVGComponent from "../../ui/SVGComponent";

import type { LanguagesProps } from "@/types";

const Languages = ({ languages }: LanguagesProps) => {
	const { t } = useTranslation();
	const languagesArray = t(languages, { returnObjects: true }) as string[];

	return (
		<PortfolioSection id="languages" title={t("main.sections.languages")} iconName="languages">
			<Panel className="xsl:flex-row xsl:gap-y-0 flex flex-col gap-y-6">
				{languagesArray.map((language) => {
					return (
						<div className="flex w-1/3 items-center justify-start gap-2" key={"language-" + language}>
							<span className="flex h-lh items-center">
								<SVGComponent className="stroke-accent size-5 flex-none" viewBox="0 0 20 20">
									<circle cx="10" cy="10" r="5" fill="none" strokeWidth="5" />
								</SVGComponent>
							</span>
							<div className="flex w-full flex-col">
								<span>{language}</span>
							</div>
						</div>
					);
				})}
			</Panel>
		</PortfolioSection>
	);
};

export default Languages;
