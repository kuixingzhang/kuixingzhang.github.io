import SiteHeader from "@/components/SiteHeader";
export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="hero">
          <div className="site-container">
            <p className="eyebrow">Anatomic & Clinical Pathology</p>

            <h1>
              Diagnostic Excellence.
              <br />
              Clinical Insight.
            </h1>
          </div>
        </section>

        <section className="section">
          <div className="site-container">
            <h2 className="section-heading">Professional Resources</h2>

            <p className="section-description">
              Practical tools and resources supporting professional practice,
              education, and continuous improvement in pathology.
            </p>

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
