"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
    { title: "Overview", href: "/dashboard" },
    { title: "Telemetry", href: "/dashboard/telemetry" },
];

export default function DashboardNav() {
    const pathname = usePathname();

    return (
        <div className="flex gap-2">
            {links.map(link => (
                <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-lg border px-4 py-2 ${
                        pathname === link.href
                            ? "border-primary text-primary"
                            : "border-line text-muted hover:text-white"
                    }`}
                >
                    {link.title}
                </Link>
            ))}
        </div>
    );
}
