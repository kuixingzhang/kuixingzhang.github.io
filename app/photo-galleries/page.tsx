import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { GALLERIES } from "./galleries";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Photo Galleries | Zhang Pathology",
  description: "Photographs from Dr. Kuixing Zhang's training and career.",
};

export default function PhotoGalleriesPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="section">
          <div className="site-container">
            <h1 className={styles.title}>Photo Galleries</h1>

            <ul className={styles.grid}>
              {GALLERIES.map((gallery) => (
                <li key={gallery.slug}>
                  <Link href={`/photo-galleries/${gallery.slug}`} className={styles.card}>
                    <span className={styles.frame}>
                      <Image
                        src={`/images/gallery/${gallery.slug}/${gallery.cover}`}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, 600px"
                        className={styles.photo}
                      />
                    </span>
                    <span className={styles.cardTitle}>{gallery.title}</span>
                    <span className={styles.count}>{gallery.photos.length} photos</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container footer-inner">
          <p className="footer-copy">
            © 2026 Kuixing Zhang, MD, PhD.
            <br />
            Dr. Zhang Pathology · Diagnostic Excellence
          </p>
        </div>
      </footer>
    </>
  );
}
