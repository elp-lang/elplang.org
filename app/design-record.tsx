import Link from "next/link";
import SectionLabel from "./section-label";
import { designAreas, doc, docCount } from "./site";

/** The design docs grouped by area, used on the home page and the 404 page. */
export default function DesignRecord() {
	return (
		<section id="design" className="scroll-mt-4 border-t border-border">
			<div className="mx-auto w-full max-w-[1440px] px-4 md:px-12">
				<div className="flex items-center justify-between py-3.5 md:py-4.5">
					<SectionLabel title="The design record" count={docCount} />
					<Link href="/docs" className="type-micro text-muted transition-colors hover:text-fg">
						Read the record →
					</Link>
				</div>
				{designAreas.map((area) => (
					<div
						key={area.area}
						className="grid gap-4 border-t border-border py-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12 md:py-8"
					>
						<h3 className="type-title-sm text-fg md:pt-0.5">{area.area}</h3>
						<ul className="grid gap-x-12 gap-y-5 md:grid-cols-2">
							{area.docs.map((d) => (
								<li key={d.file} className="flex flex-col gap-1">
									<a
										href={doc(d.file)}
										className="type-label self-start text-fg underline decoration-border-strong underline-offset-[5px] transition-colors hover:text-accent hover:decoration-accent"
									>
										{d.title}
									</a>
									<p className="type-body leading-[1.6] text-muted">{d.summary}</p>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</section>
	);
}
