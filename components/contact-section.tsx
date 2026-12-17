import { CurrentYear } from "@/components/current-year";

const emailAddress = "nonits.ramirez@gmail.com";
const emailHref = `mailto:${emailAddress}`;

export function ContactSection() {
  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-grid editorial-grid">
        <header className="contact-heading">
          <p className="eyebrow">Get in touch / Contact</p>
          <h2 id="contact-title">Have something in mind?</h2>
        </header>

        <div className="contact-content">
          <h3>Let&apos;s start a conversation.</h3>
          <p className="contact-description">
            Whether it&apos;s about software development, collaboration, or simply
            connecting, feel free to reach out.
          </p>

          <address className="contact-details">
            <div className="contact-detail-email">
              <span className="technical-label">Email</span>
              <a href={emailHref}>{emailAddress}</a>
            </div>
            <div>
              <span className="technical-label">Location</span>
              <span>Philippines</span>
            </div>
          </address>

          <a className="contact-cta" href={emailHref}>
            Send me an email
          </a>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-identity">
        <span className="site-wordmark">NR.</span>
        <span className="footer-name">Nonito Ramirez</span>
        <span className="footer-role">Software Engineer</span>
        <span className="footer-location">Philippines</span>
      </div>
      <small className="footer-copyright">
        © <CurrentYear /> Nonito Ramirez
      </small>
    </footer>
  );
}
