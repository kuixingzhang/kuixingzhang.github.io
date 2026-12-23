"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./BusinessCardMenu.module.css";

/** Header item that holds both contact files: the printable card and the address-book file. */
export default function BusinessCardMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className={styles.root}>
      <button
        ref={button}
        type="button"
        className={styles.button}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="business-card-menu"
      >
        Business Card
        <span aria-hidden="true" className={styles.arrow}>
          ▾
        </span>
      </button>

      {open && (
        <ul id="business-card-menu" className={styles.menu}>
          <li>
            <a
              href="/business-card.pdf"
              target="_blank"
              rel="noreferrer"
              className={styles.item}
              onClick={() => setOpen(false)}
            >
              View business card (PDF)
            </a>
          </li>
          <li>
            <a href="/business-card.vcf" className={styles.item} onClick={() => setOpen(false)}>
              Save to contacts
            </a>
          </li>
        </ul>
      )}
    </div>
  );
}
