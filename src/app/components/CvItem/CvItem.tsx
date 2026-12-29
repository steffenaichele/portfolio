import Image from "next/image";
import Link from "next/link";
import { RiArrowRightUpLine } from "@remixicon/react";

import type { CvEntry } from "../../data/cv";
import { buttonVariants } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardPanel, CardTitle } from "../ui/card";

const CvItem = ({ organization, description, roles }: Omit<CvEntry, "id">) => (
	<Card className="items-start lg:grid-cols-2">
		<CardContent>
			{organization && (
				<CardHeader className="md:pt-5 xl:pt-0">
					{/* From md to xl it hangs over the top edge of the card, the header's padding makes room. */}
					<Image
						src={organization.logo}
						alt=""
						className="size-10 shrink-0 rounded-lg bg-secondary shadow-outline md:absolute md:-top-13 md:left-0 md:size-14 md:shadow-lg xl:static xl:size-8 xl:rounded-sm xl:shadow-outline"
					/>
					<CardTitle>{organization.name}</CardTitle>
					<Link
						href={organization.href}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={`Visit ${organization.name} (opens in new window)`}
						className={buttonVariants({ variant: "ghost", size: "icon-sm", className: "self-center" })}>
						<RiArrowRightUpLine />
					</Link>
				</CardHeader>
			)}
			{description && <CardDescription>{description}</CardDescription>}
		</CardContent>
		<CardPanel className="h-full">
			{roles.map((group) => (
				<div
					key={group[0].title}
					className="flex flex-col gap-4 not-first:mt-4 not-first:border-t not-first:border-dashed not-first:border-border-strong not-first:pt-4 md:gap-6 md:not-first:mt-6 md:not-first:pt-6">
					{group.map((role) => (
						<div key={role.title} className="flex flex-col gap-1.5">
							<h4 className="text-base">{role.title}</h4>
							<p className="font-mono text-sm leading-none tracking-[-1px] whitespace-nowrap text-muted-foreground">{role.date}</p>
						</div>
					))}
				</div>
			))}
		</CardPanel>
	</Card>
);

export default CvItem;
