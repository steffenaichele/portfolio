import type { Metadata } from "next";
import ColorSection from "./ColorSection";
import MotionSection from "./MotionSection";
import PartsSection from "./PartsSection";
import ScreenSection from "./ScreenSection";
import ShapeSection from "./ShapeSection";
import TypeSection from "./TypeSection";

export const metadata: Metadata = {
	title: "Design system",
	description: "Every color, text style and component of this portfolio on one page.",
};

export default function DesignSystem() {
	return (
		<div className="flex flex-col gap-10">
			<div className="flex flex-col gap-6">
				<h1 className="text-3xl">Design system</h1>
				<p className="text-base text-paragraph-foreground">
					Every color, text style and component of this portfolio. The components are the real ones, and the numbers are measured in your browser.
				</p>
			</div>
			<ColorSection />
			<TypeSection />
			<ShapeSection />
			<MotionSection />
			<PartsSection />
			<ScreenSection />
		</div>
	);
}
