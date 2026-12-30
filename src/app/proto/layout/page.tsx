import type { Metadata } from "next";
import Harness from "./Harness";
import { variants } from "./variants";

export const metadata: Metadata = { title: "Layout prototype", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ v?: string; w?: string }> }) {
	const { v, w } = await searchParams;
	return <Harness initialVariant={variants.find(({ id }) => id === v)?.id ?? "rail"} initialWidth={Number(w) || 1440} />;
}
