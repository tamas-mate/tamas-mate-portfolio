import { useTranslation } from "react-i18next";

import ScrollButton from "@/components/layout/ScrollButton";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Main from "@/components/layout/Main";

import { usePortfolioContent } from "@/hooks/usePortfolioContent";

const App = () => {
	const { showInitialLoader, content } = usePortfolioContent();
	const { t } = useTranslation();

	const handleScrollToTop = () => {
		// No behavior option: <html>'s CSS decides (smooth, or instant with reduced motion).
		window.scrollTo({ top: 0 });
		// Keyboard focus follows the visitor to the top instead of staying on the button that is about to hide.
		document.getElementById("page-title")?.focus({ preventScroll: true });
	};

	if (showInitialLoader) return <LoadingSpinner />;

	return (
		<div className="flex w-full flex-col items-center gap-y-15">
			<a
				href="#main-content"
				className="sr-only z-50 rounded-sm bg-secondary px-4 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:px-4 focus:py-2"
			>
				{t("a11y.skip_to_content")}
			</a>
			<Header {...content.header} />
			<Main {...content.main} />
			<ScrollButton onClick={handleScrollToTop} />
			<Footer name={content.header.name} role={content.header.role} copyright={content.footer.copyright} />
		</div>
	);
};

export default App;
