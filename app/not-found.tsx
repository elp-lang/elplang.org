import type { Metadata } from "next";
import Link from "next/link";
import DesignRecord from "./design-record";
import { EXAMPLES, GOALS, REPO } from "./site";

export const metadata: Metadata = {
	title: "Page not found",
	robots: { index: false },
};

const button = "type-label flex h-12 items-center justify-center rounded-md px-4 md:h-auto md:py-3";
const secondary = `${button} border border-border text-fg transition-colors hover:bg-surface`;

export default function NotFound() {
	return (
		<>
			<main className="mx-auto w-full max-w-[1440px] px-4 md:px-12">
				<section className="flex max-w-[900px] flex-col gap-5 py-10 md:gap-6 md:pb-20 md:pt-24">
					<p className="type-micro-sm md:type-micro text-muted">404 · Page not found</p>
					<h1 className="type-display-md md:type-display-lg text-pretty text-fg">
						There&apos;s nothing at this address.
					</h1>
					<p className="type-title max-w-[680px] leading-[1.5] text-muted">
						The page may have moved, or the link may be wrong. Docs are
						sometimes renamed as the design changes, so the one you&apos;re
						after is probably in the design record below.
					</p>
					<div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
						<Link
							href="/docs"
							className={`${button} bg-accent text-accent-fg shadow-[var(--shadow-accent)] transition hover:brightness-105`}
						>
							Read the design docs
						</Link>
						<Link href="/" className={secondary}>
							Go to the home page
						</Link>
						<a href={GOALS} className={secondary}>
							Goals
						</a>
						<a href={EXAMPLES} className={secondary}>
							Examples
						</a>
						<a href={REPO} className={secondary}>
							GitHub
						</a>
					</div>
				</section>
			</main>
			<DesignRecord />
		</>
	);
}
