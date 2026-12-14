import { useTranslation } from "react-i18next";

import SVGComponent from "@/components/ui/SVGComponent";

import icons from "../../assets/icons/data.json";

import type { Content } from "@/types/content";

type FooterProps = Pick<Content["header"], "name" | "role"> & Content["footer"];

const Footer = ({ name, role, copyright }: FooterProps) => {
	const { t } = useTranslation();

	return (
		<footer className="flex w-full flex-col items-center gap-y-2 bg-black py-8 xsl:p-8 lg:flex-row lg:justify-center lg:gap-y-0 2xl:px-80">
			<span className="border-solid border-gray text-white lg:border-r lg:pr-7">
				© {new Date().getFullYear()} {t(name)}. {t(copyright)}.
			</span>
			<span className="border-solid border-gray text-white lg:border-r lg:px-7">{t(role)}</span>
			<div className="flex-center gap-x-5 lg:px-7">
				<a
					href="https://www.linkedin.com/in/tamasmate/"
					target="_blank"
					rel="noopener noreferrer"
					aria-label={t("a11y.linkedin")}
				>
					<SVGComponent className="size-5 fill-white hover:fill-accent" {...icons["linkedin"]} />
				</a>
				<a href="https://github.com/tamas-mate" target="_blank" rel="noopener noreferrer" aria-label={t("a11y.github")}>
					<SVGComponent className="size-5 fill-white hover:fill-accent" {...icons["github"]} />
				</a>
			</div>
		</footer>
	);
};

export default Footer;
