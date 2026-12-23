import type { Metadata } from "next";
import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Photo Galleries | Zhang Pathology",
  description: "Photographs from Dr. Kuixing Zhang's years in pathology.",
};

type Photo = {
  file: string;
  caption: string;
  /** Optional: which part stays visible in the cropped preview, "horizontal vertical". */
  focus?: string;
};

type Gallery = { title: string; folder: string; photos: Photo[] };

/* ------------------------------------------------------------------------------------------
 * EDIT GALLERIES to change this page.
 *   Add a photo:   put the file in public/images/gallery/<folder>/ and add one line below.
 *   Add a section: copy a whole { title, folder, photos } block.
 *   Photos are shown, and numbered, in the order listed.
 * ---------------------------------------------------------------------------------------- */
const GALLERIES: Gallery[] = [
  {
    title: "University of California, Irvine",
    folder: "uci",
    photos: [
      { file: "uci-01-portrait.jpg", caption: "Portrait", focus: "50% 25%" },
      { file: "uci-02-white-coats.jpg", caption: "White coats, UC Irvine Health" },
      { file: "uci-03-pathology-team.jpg", caption: "Pathology team, UC Irvine Health" },
      { file: "uci-04-attendings-residents.jpg", caption: "With attendings and fellow residents" },
      { file: "uci-05-multihead-microscope.jpg", caption: "Conference at the multi-head microscope, 2015" },
      { file: "uci-06-scrubs.jpg", caption: "In scrubs" },
      { file: "uci-07-poster-cap17.jpg", caption: "Poster at CAP17: myeloid sarcoma of the temporal bone" },
      { file: "uci-08-poster-ascp.jpg", caption: "Poster at ASCP: two cases of PLNTY" },
      { file: "uci-09-las-vegas.jpg", caption: "With colleagues in Las Vegas", focus: "50% 25%" },
      { file: "uci-10-cleveland-clinic-symposium.jpg", caption: "Cleveland Clinic pathology symposium, Las Vegas, January 2020" },
      { file: "uci-11-dinner-2017-a.jpg", caption: "Celebration dinner, June 2017" },
      { file: "uci-12-dinner-2017-b.jpg", caption: "Group photo at the dinner, June 2017" },
      { file: "uci-13-dinner-colleagues.jpg", caption: "Dinner with colleagues" },
      { file: "uci-14-dinner-2019.jpg", caption: "Dinner, June 2019" },
      { file: "uci-15-beach-bonfire.jpg", caption: "Beach bonfire" },
      { file: "uci-16-halloween.jpg", caption: "Halloween party" },
      { file: "uci-17-yellowstone.jpg", caption: "Yellowstone National Park" },
      { file: "uci-18-waterfall.jpg", caption: "By a waterfall", focus: "50% 52%" },
      { file: "uci-19-residents-group.jpg", caption: "Group photo with fellow residents" },
      { file: "uci-20-uc-walks-2018.jpg", caption: "UC Walks, 2018" },
      { file: "uci-21-halloween-hospital-a.jpg", caption: "Halloween at the hospital" },
      { file: "uci-22-halloween-hospital-b.jpg", caption: "Halloween with colleagues" },
      { file: "uci-23-pathology-colleague.jpg", caption: "With a pathology colleague" },
      { file: "uci-24-uci-health-backdrop.jpg", caption: "UCI Health and Honda Center, 25th anniversary", focus: "50% 36%" },
      { file: "uci-25-poster-bpll.jpg", caption: "Poster at ASCP: lymphoplasmacytic lymphoma transforming to B-cell prolymphocytic leukemia" },
      { file: "uci-26-poster-igf2bp3.jpg", caption: "Poster at ASCP: IGF2BP3 expression in cervical cells" },
      { file: "uci-27-evening-event.jpg", caption: "Evening event with colleagues" },
      { file: "uci-28-family-snow.jpg", caption: "Family day in the snow" },
      { file: "uci-29-graduation-2018-a.jpg", caption: "Pathology graduation, June 1, 2018" },
      { file: "uci-30-graduation-2018-b.jpg", caption: "Graduation portrait, June 1, 2018", focus: "50% 7%" },
      { file: "uci-31-graduation-2018-c.jpg", caption: "Colleague at graduation, June 1, 2018", focus: "50% 10%" },
      { file: "uci-32-graduation-2018-d.jpg", caption: "Colleague at graduation, June 1, 2018", focus: "50% 7%" },
      { file: "uci-33-graduation-2018-e.jpg", caption: "Residents at graduation, June 1, 2018" },
      { file: "uci-34-graduation-2018-f.jpg", caption: "Faculty and residents at graduation, June 1, 2018" },
      { file: "uci-35-graduation-2018-g.jpg", caption: "Department group at graduation, June 1, 2018" },
    ],
  },
];

export default function PhotoGalleriesPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="section">
          <div className="site-container">
            <h1 className={styles.title}>Photo Galleries</h1>
            <p className={styles.subtitle}>Select a photo to see it full size</p>

            {GALLERIES.map((gallery) => (
              <section key={gallery.folder} id={gallery.folder} className={styles.gallery}>
                <h2 className={styles.heading}>{gallery.title}</h2>
                <ol className={styles.grid}>
                  {gallery.photos.map((photo, i) => {
                    const src = `/images/gallery/${gallery.folder}/${photo.file}`;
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
                              style={photo.focus ? { objectPosition: photo.focus } : undefined}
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
              </section>
            ))}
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
