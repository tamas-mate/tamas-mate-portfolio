import { useTranslation } from "react-i18next";

import Panel from "@/components/ui/Panel";
import PortfolioSection from "@/components/ui/PortfolioSection";
import SVGComponent from "../../ui/SVGComponent";

import type { Content } from "@/types/content";
import icons from "../../../assets/icons/data.json";

type QuoteProps = Content["main"]["quote"];

const Quote = ({ text, author }: QuoteProps) => {
	const { t } = useTranslation();

	return (
		<PortfolioSection id="quote" title={t("main.sections.quote")} iconName="quote">
			<Panel>
				<div className="relative min-h-15 w-full">
					<div className={"absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform"}>
						<SVGComponent className={"size-25 fill-surface-muted/50"} {...icons["quote"]} />
					</div>
					<figure className="relative flex flex-col text-center">
						<blockquote className="pt-12 pb-8">
							<p className="text-xl text-pretty italic">{t(text)}</p>
						</blockquote>
						<figcaption className="text-sm text-muted">{author}</figcaption>
					</figure>
				</div>
			</Panel>
		</PortfolioSection>
	);
};

export default Quote;
