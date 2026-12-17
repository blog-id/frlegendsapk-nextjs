"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FOOTER_LEGAL, NAV_LINKS, SITE_NAME } from "@/lib/site";

function isCurrentPath(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href);
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);
  const closeNav = () => {
    setOpen(false);
    setLegalOpen(false);
  };
  const legalIsCurrent = FOOTER_LEGAL.some((link) => isCurrentPath(link.href, pathname));
  const mainLinks = NAV_LINKS.filter((link) => !link.cta);
  const ctaLinks = NAV_LINKS.filter((link) => link.cta);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label={`${SITE_NAME}, Home`} onClick={closeNav}>
          <span className="logo-text">
            FR Legends <em>Fan Guides</em>
          </span>
        </Link>
        <nav
          className={open ? "site-nav open" : "site-nav"}
          id="site-nav"
          aria-label="Primary navigation"
        >
          <ul>
            {mainLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isCurrentPath(link.href, pathname) ? "page" : undefined}
                  onClick={closeNav}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li
              className={legalOpen ? "nav-dropdown open" : "nav-dropdown"}
              onMouseEnter={() => setLegalOpen(true)}
              onMouseLeave={() => setLegalOpen(false)}
            >
              <button
                className="nav-dropdown-toggle"
                type="button"
                aria-haspopup="true"
                aria-expanded={legalOpen}
                aria-controls="legal-menu"
                aria-current={legalIsCurrent ? "page" : undefined}
                onClick={() => setLegalOpen((value) => !value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setLegalOpen(false);
                }}
              >
                Legal
                <span className="nav-dropdown-caret" aria-hidden="true" />
              </button>
              <ul className="nav-dropdown-menu" id="legal-menu" aria-label="Legal pages">
                {FOOTER_LEGAL.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isCurrentPath(link.href, pathname) ? "page" : undefined}
                      onClick={closeNav}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {ctaLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="nav-cta"
                  aria-current={isCurrentPath(link.href, pathname) ? "page" : undefined}
                  onClick={closeNav}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="nav-toggle-bar" aria-hidden="true" />
          <span className="nav-toggle-bar" aria-hidden="true" />
          <span className="nav-toggle-bar" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
