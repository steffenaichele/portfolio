import type { Metadata } from "next";
import "./styles/preflight.css";
import "./styles/globals.scss";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";

import Header from "./components/Header/Header";
import SectionNav from "./components/SectionNav/SectionNav";
import Footer from "./components/Footer/Footer";
import styles from "./layout.module.scss";

const Areal = localFont({
	src: [
		{
			path: "../fonts/ABCArealSuperfamilyVariable.woff2",
			weight: "400 700", // wght axis
			style: "oblique -12deg 0deg", // slnt axis
		},
	],
	variable: "--areal",
	display: "swap",
});

const DepartureMono = localFont({
	src: "../fonts/DepartureMono-Regular.woff2",
	variable: "--departure-mono",
	display: "swap",
});

export const metadata: Metadata = {
	metadataBase: new URL("https://steffenaichele.xyz"),
	title: {
		default: "Steffen Aichele",
		template: "%s · Steffen Aichele",
	},
	description:
		"Portfolio of Steffen Aichele – UX/UI Designer and Web Developer from Schwäbisch Gmünd.",
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://steffenaichele.xyz",
		siteName: "Steffen Aichele",
		title: "Steffen Aichele",
		description:
			"Portfolio of Steffen Aichele – UX/UI Designer and Web Developer from Schwäbisch Gmünd.",
	},
	twitter: {
		card: "summary_large_image",
	},
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const locale = await getLocale();
	const messages = await getMessages();
	const t = await getTranslations("layout");

	return (
		<html
			lang={locale}
			data-scroll-behavior="smooth"
			suppressHydrationWarning
			className={`${styles.html} ${Areal.variable} ${DepartureMono.variable}`}>
			<head>
				<script
					dangerouslySetInnerHTML={{
						__html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
					}}
				/>
			</head>
			<body className={styles.body}>
				<NextIntlClientProvider locale={locale} messages={messages}>
					<Header />
					<SectionNav />
					<main id="main-content" className={styles.main}>
						{children}
					</main>
					<Footer />
				</NextIntlClientProvider>
				<Analytics />
				<SpeedInsights />
				{process.env.NODE_ENV === "development" && (
					<script
						type="module"
						async
						src="http://localhost:7331/inject.js"
					/>
				)}
			</body>
		</html>
	);
}
