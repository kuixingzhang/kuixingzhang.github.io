import SiteHeader from "@/components/SiteHeader";
import PathologyIntro from "@/components/PathologyIntro";
import PhotoJourney from "@/components/PhotoJourney";
export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="section">
          <div className="site-container">
            <PathologyIntro />
            <PhotoJourney />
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
