import Link from "next/link";
import type { ReactNode } from "react";

interface SectionProps {
    title: string;
    href: string;
    linkText: string;
    children: ReactNode;
}

export default function Section({ title, href, linkText, children }: SectionProps) {
    return (
        <section className="mt-16">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>

                <Link href={href} className="font-semibold text-primary hover:underline">
                    {linkText} →
                </Link>
            </div>

            {children}
        </section>
    );
}
