import Image from "next/image";
import styles from "./PhotoJourney.module.css";

/* ------------------------------------------------------------------------------------------
 * EDIT PHOTOS to change the gallery: one block per photo, shown in this order.
 *   src      = file in /public/images/journey/
 *   caption  = short line under the photo (edit freely)
 *   focus    = (optional) which part of the photo stays in view when it is cropped
 *              to the card shape, as "x% y%". Default is the center.
 * ---------------------------------------------------------------------------------------- */
const PHOTOS = [
  { src: "/images/journey/journey-01.jpg", w: 520, h: 825, caption: "Early school years", focus: "50% 35%" },
  { src: "/images/journey/journey-02.jpg", w: 1024, h: 1536, caption: "Teenage years", focus: "50% 35%" },
  { src: "/images/journey/journey-03.jpg", w: 864, h: 1184, caption: "Young adulthood" },
  { src: "/images/journey/journey-04.jpg", w: 832, h: 1248, caption: "Student years", focus: "50% 35%" },
  { src: "/images/journey/journey-05.jpg", w: 1009, h: 1600, caption: "Graduation day", focus: "50% 30%" },
  { src: "/images/journey/journey-06.jpg", w: 1600, h: 1098, caption: "On the road", focus: "48% 60%" },
  { src: "/images/journey/journey-07.jpg", w: 1070, h: 1600, caption: "Early career", focus: "50% 40%" },
  { src: "/images/journey/journey-08.jpg", w: 640, h: 480, caption: "First clinical posts", focus: "62% 50%" },
  { src: "/images/journey/journey-09.jpg", w: 1549, h: 1600, caption: "New horizons" },
  { src: "/images/journey/journey-10.jpg", w: 1600, h: 900, caption: "At the microscope", focus: "37% 50%" },
  { src: "/images/journey/journey-11.jpg", w: 912, h: 1136, caption: "Today", focus: "50% 35%" },
];

export default function PhotoJourney() {
  return (
    <section id="journey" className={styles.wrap} aria-labelledby="journey-title">
      <header className={styles.head}>
        <h2 id="journey-title" className={styles.title}>
          From Red Scarf to Microscope
        </h2>
        <p className={styles.sub}>A personal journey in photographs</p>
      </header>

      <ol className={styles.grid}>
        {PHOTOS.map((p, i) => (
          <li key={p.src} className={styles.item}>
            <figure className={styles.figure}>
              <a href={p.src} target="_blank" rel="noopener" className={styles.frame}>
                <Image
                  src={p.src}
                  alt={p.caption}
                  width={p.w}
                  height={p.h}
                  sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 260px"
                  className={styles.img}
                  style={{ objectPosition: p.focus ?? "50% 50%" }}
                />
              </a>
              <figcaption className={styles.caption}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                {p.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
    </section>
  );
}
