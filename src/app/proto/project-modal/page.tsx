import type { Metadata } from "next";
import Harness from "./Harness";

export const metadata: Metadata = { title: "Proto: project modal", robots: { index: false } };

// ?p=<project slug> restores the open project.
export default async function ProtoProjectModal({
	searchParams,
}: {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
	const { p } = await searchParams;
	return <Harness initialSlug={typeof p === "string" ? p : null} />;
}
