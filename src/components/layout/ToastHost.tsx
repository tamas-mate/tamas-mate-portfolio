import { useTranslation } from "react-i18next";
import { Bounce, ToastContainer, type ToastContainerProps } from "react-toastify";

import { useTheme } from "@/context/theme/theme-context";

const toastContainerConfig: ToastContainerProps = {
	position: "bottom-center",
	autoClose: 5000,
	hideProgressBar: false,
	newestOnTop: false,
	closeOnClick: true,
	rtl: false,
	pauseOnFocusLoss: true,
	draggable: true,
	pauseOnHover: true,
	transition: Bounce,
};

const ToastHost = () => {
	const { isDark } = useTheme();
	const { t } = useTranslation();

	return (
		<ToastContainer theme={isDark ? "dark" : "light"} {...toastContainerConfig} aria-label={t("a11y.notifications")} />
	);
};

export default ToastHost;
