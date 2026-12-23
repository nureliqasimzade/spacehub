"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { title: "Home", href: "/" },
  { title: "Missions", href: "/missions" },
  { title: "Astronauts", href: "/astronauts" },
  { title: "Satellites", href: "/satellites" },
  { title: "Dashboard", href: "/dashboard" },
  { title: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  function getLinkClass(href: string) {
    const isActive =
      pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

    return `rounded-lg px-4 py-2 transition ${
      isActive ? "bg-primary font-semibold text-space" : "text-muted hover:bg-panel hover:text-white"
    }`;
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-space/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-2xl font-bold text-white">
          🚀 Space<span className="text-primary">Hub</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={getLinkClass(link.href)}>
              {link.title}
            </Link>
          ))}
        </div>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg px-3 py-1 text-2xl hover:bg-panel lg:hidden"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {isOpen && (
        <div className="flex flex-col gap-1 border-t border-line px-4 py-3 lg:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={getLinkClass(link.href)}
            >
              {link.title}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
