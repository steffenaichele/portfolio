import type { Metadata } from "next";
import ColorSection from "./ColorSection";
import DocsNav from "./DocsNav";
import Feed from "./Feed";
import LayoutSection from "./LayoutSection";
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
		<div data-full-width className="-mx-6 border-t border-border flex flex-col px-6 lg:flex-row lg:gap-10">
			{/* Both are `contents` below lg: there the nav sits between the title and the sections, and sticks until the page ends. */}
			<div className="contents lg:block">
				<DocsNav />
			</div>
			<div className="contents lg:mx-auto lg:block lg:max-w-246 lg:min-w-0 lg:flex-1">
				<div id="overview" className="flex flex-col gap-8 py-10 max-lg:order-first lg:flex-row lg:items-center lg:gap-10 lg:py-6">
					<div className="flex max-w-90 flex-col gap-4">
						<h1 className="text-3xl">Design system</h1>
						<p className="text-base text-paragraph-foreground">
							Every color, text style and component of this portfolio. The components are the real ones, and the numbers are measured in your browser.
						</p>
					</div>
					<Feed />
				</div>
				<ColorSection />
				<TypeSection />
				<ShapeSection />
				<LayoutSection />
				<MotionSection />
				<PartsSection />
				<ScreenSection />
			</div>
		</div>
	);
}
