import styles from "./PathologyIntro.module.css";

const STEPS = [
  {
    title: "Collection",
    text: "A doctor or surgeon takes a small sample (a biopsy) or removes a larger piece of tissue during surgery.",
  },
  {
    title: "Preparation",
    text: "The tissue is preserved, cut into slices much thinner than a human hair, and stained, usually pink and purple, so the cells can be seen.",
  },
  {
    title: "Examination",
    text: "The pathologist studies the slides under a microscope. Sometimes extra tests look at specific proteins or genes in the cells.",
  },
  {
    title: "Report",
    text: "The pathologist writes a report with the diagnosis and sends it to your doctor, who explains what it means for you.",
  },
];

const FAQ = [
  {
    q: "Will I meet my pathologist?",
    a: "Usually not. Pathologists work behind the scenes, much like a detective working from the evidence. Your own doctor stays your main contact and will go over the results with you.",
  },
  {
    q: "Why does a pathology result take several days?",
    a: "Tissue has to be preserved, processed, and prepared with care before it can be read accurately. Special tests can add more time. A careful result is worth the wait.",
  },
  {
    q: "Is a pathology report the same as a blood test report?",
    a: "They come from the same specialty, but they answer different questions. A tissue report describes what the cells look like and what disease, if any, they show. A blood test report measures substances in the blood.",
  },
];

export default function PathologyIntro() {
  return (
    <div className={styles.intro}>
      <h2 className="section-heading" id="what-is-pathology">
        What is Pathology?
      </h2>

      <p className={styles.lead}>
        Pathology is the medical specialty that finds the cause of disease.
        When a doctor needs to know what is really happening in the body,
        such as whether a lump is cancer, why an organ is inflamed, or whether
        an infection is present, the answer often comes from a pathologist.
      </p>

      <p className={styles.body}>
        Pathologists are physicians who study tissues, cells, and body fluids
        with a microscope and laboratory tests. Their diagnosis guides many of
        the decisions made about a patient&rsquo;s care, which is why
        pathology is sometimes called &ldquo;the doctor&rsquo;s doctor.&rdquo;
      </p>

      <h3 className={styles.sub}>Two main branches</h3>
      <div className={styles.grid}>
        <div className={styles.card}>
          <h4>Anatomic pathology</h4>
          <p>
            Examines tissues and cells, such as biopsies, tissue removed at
            surgery, and cervical screening (Pap) samples. It is where most
            cancer diagnoses are made.
          </p>
        </div>
        <div className={styles.card}>
          <h4>Clinical pathology</h4>
          <p>
            Also called laboratory medicine. It runs and interprets tests on
            blood and other fluids, manages the blood bank for transfusions,
            and identifies infections.
          </p>
        </div>
      </div>

      <h3 className={styles.sub}>The journey of a biopsy</h3>
      <ol className={styles.steps}>
        {STEPS.map((s) => (
          <li key={s.title} className={styles.step}>
            <span className={styles.stepTitle}>{s.title}</span>
            <span className={styles.stepText}>{s.text}</span>
          </li>
        ))}
      </ol>

      <h3 className={styles.sub}>Why it matters</h3>
      <p className={styles.body}>
        A pathology diagnosis tells your care team what the disease is, how
        advanced it is, and which treatments are most likely to help. For
        cancer in particular, many treatment decisions depend on the pathology
        report. Pathology also helps diagnose infections and inflammatory
        diseases, check transplanted organs, and confirm that a treatment is
        working.
      </p>

      <h3 className={styles.sub}>Common questions</h3>
      <dl className={styles.faq}>
        {FAQ.map((f) => (
          <div key={f.q} className={styles.faqItem}>
            <dt>{f.q}</dt>
            <dd>{f.a}</dd>
          </div>
        ))}
      </dl>

      <p className={styles.note}>
        This page is general education and is not medical advice. Please talk
        with your own doctor about your results and your care.
      </p>
    </div>
  );
}
