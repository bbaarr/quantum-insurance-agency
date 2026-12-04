"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface HeaderNavProps {
  links: { href: string; label: string }[];
}

/** The header's page links; the section you are in is marked. */
export default function HeaderNav({ links }: HeaderNavProps) {
  const pathname = usePathname();
  return (
    <nav aria-label="ניווט ראשי" className="primary-navigation">
      {links.map((link) => {
        const current = pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link aria-current={current ? "page" : undefined} href={link.href} key={link.href}>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
