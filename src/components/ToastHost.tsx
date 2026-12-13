import { useTranslation } from "react-i18next";
import { ToastContainer } from "react-toastify";

import { useTheme } from "@/context/theme/theme-context";
import { toastContainerConfig } from "@/utils/utils";

const ToastHost = () => {
	const { isDark } = useTheme();
	const { t } = useTranslation();

	return (
		<ToastContainer theme={isDark ? "dark" : "light"} {...toastContainerConfig} aria-label={t("a11y.notifications")} />
	);
};

export default ToastHost;
