import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import type { Gallery } from "./galleries";
import styles from "./page.module.css";

/** One gallery page: numbered previews that open the full photo in a new tab. */
export default function GalleryView({ gallery }: { gallery: Gallery }) {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="section">
          <div className="site-container">
            <Link href="/photo-galleries" className={styles.back}>
              ← All photo galleries
            </Link>
            <h1 className={styles.title}>{gallery.title}</h1>
            {gallery.subtitle && <p className={styles.subtitle}>{gallery.subtitle}</p>}

            <ol className={styles.grid}>
              {gallery.photos.map((photo, i) => {
                const src = `/images/gallery/${gallery.slug}/${photo.file}`;
                return (
                  <li key={photo.file}>
                    <figure className={styles.figure}>
                      <a href={src} target="_blank" rel="noopener" className={styles.frame}>
                        <Image
                          src={src}
                          alt={photo.caption}
                          fill
                          sizes="(max-width: 640px) 100vw, 600px"
                          className={styles.photo}
                          style={{ objectPosition: photo.focus, objectFit: photo.fit }}
                        />
                      </a>
                      <figcaption className={styles.caption}>
                        <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
                        {photo.caption}
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ol>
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
