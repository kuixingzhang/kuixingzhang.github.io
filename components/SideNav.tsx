"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./SideNav.module.css";

/* ------------------------------------------------------------------------------------------
 * EDIT NAV_ITEMS to change the sidebar: one block per link.
 *   label  = small line above the title
 *   href   = where it goes
 *   match  = (optional) the link is highlighted on this path and everything under it.
 *            Leave it out for links that are never "current", such as files and /#journey.
 * The business card and contact file are in the header (BusinessCardMenu.tsx).
 * ---------------------------------------------------------------------------------------- */
const NAV_ITEMS: { label: string; title: string; href: string; match?: string }[] = [
  {
    label: "1. Education",
    title: "Teaching & Education",
    href: "/teaching",
    match: "/teaching",
  },
  {
    label: "2. Gallery",
    title: "Photo Galleries",
    href: "/photo-galleries",
    match: "/photo-galleries",
  },
  {
    label: "3. Practice",
    title: "Professional Practice",
    href: "/professional-practice/schedule",
    match: "/professional-practice",
  },
  {
    label: "4. Journey",
    title: "From Red Scarf to Microscope",
    href: "/#journey",
  },
];

/** The sidebar is not shown on these paths (and anything under them). */
const HIDE_ON = ["/login"];

function isActive(match: string | undefined, pathname: string) {
  if (!match) return false;
  return pathname === match || pathname.startsWith(match + "/");
}

/** The photo at the top of the sidebar. It links to the home page. */
function SidebarPhoto({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link href="/" className={styles.photoLink} aria-label="Home" onClick={onNavigate}>
      <Image
        src="/images/office.jpg"
        alt="Pathologist examining a slide under a microscope"
        width={960}
        height={640}
        sizes="240px"
        className={styles.photo}
        priority
      />
    </Link>
  );
}

function NavList({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Site sections">
      <ul className={styles.list}>
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.match, pathname);
          const cls = styles.link + (active ? " " + styles.active : "");
          const inner = (
            <>
              <span className={styles.label}>{item.label}</span>
              <span className={styles.title}>{item.title}</span>
            </>
          );
          return (
            <li key={item.href}>
              {item.href.includes(".") ? (
                // a downloadable file, not a page: use a plain link
                <a href={item.href} className={cls} onClick={onNavigate}>
                  {inner}
                </a>
              ) : (
                <Link
                  href={item.href}
                  className={cls}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                >
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function SideNav() {
  const pathname = usePathname();
  // The drawer counts as open only on the page where it was opened, so any navigation closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (HIDE_ON.some((p) => pathname === p || pathname.startsWith(p + "/"))) return null;

  return (
    <>
      {/* Desktop: fixed-width column that stays in view while the page scrolls */}
      <aside className={styles.aside}>
        <SidebarPhoto />
        <NavList pathname={pathname} />
      </aside>

      {/* Phone: a small Menu button in the corner opens the same list as a drawer */}
      <button
        type="button"
        className={styles.fab}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-nav"
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Site menu">
          <button
            type="button"
            className={styles.backdrop}
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div id="mobile-nav" className={styles.drawer}>
            <SidebarPhoto onNavigate={() => setOpen(false)} />
            <NavList pathname={pathname} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
