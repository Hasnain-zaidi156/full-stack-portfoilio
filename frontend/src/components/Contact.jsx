import { profile } from '../data/portfolioData';

const FIVERR = 'https://www.fiverr.com/hasnain_zaidi08';
const WHATSAPP = { label: 'WhatsApp', value: '0327 3911082', href: 'https://wa.me/923273911082', ext: true, short: 'Wa' };
const CALL = { label: 'Call', value: '0310 2094550', href: 'tel:+923102094550', short: 'Ca' };
const EMAIL = 'drhasnain953@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/hasnain-zaidi-93727a35a';
const GITHUB = 'https://github.com/Hasnain-zaidi156';

const CARDS = [
  { label: 'Fiverr', value: 'hasnain_zaidi08', href: FIVERR, ext: true, short: 'Fi' },
  WHATSAPP,
  CALL,
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, short: 'Em' },
  { label: 'LinkedIn', value: 'hasnain-zaidi-93727a35a', href: LINKEDIN, ext: true, short: 'In' },
  { label: 'GitHub', value: 'Hasnain-zaidi156', href: GITHUB, ext: true, short: 'Gh' },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="wrap">
        <div className="contact-grid">
          <div className="contact-cta">
            <span className="eyebrow">Let&apos;s work together</span>
            <h2>Have a project in mind? <em>Let&apos;s make it happen.</em></h2>
            <p>
              Need a website, a web app or a helping hand on an existing project? Send a message or order directly through Fiverr, and let&apos;s turn the idea into something real.
            </p>
            <div className="contact-cta-buttons">
              <a className="btn-white" href={FIVERR} target="_blank" rel="noreferrer">Hire me on Fiverr →</a>
              <a className="btn-ghost-light" href={WHATSAPP.href} target="_blank" rel="noreferrer">WhatsApp me</a>
            </div>
            <p className="contact-location">{profile.address} · Available for new projects</p>
          </div>

          <div className="contact-list">
            {CARDS.map((c) => (
              <a
                key={c.label}
                className="contact-item"
                href={c.href}
                {...(c.ext ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <span className="ci-icon" aria-hidden="true">{c.short}</span>
                <span className="ci-copy"><small>{c.label}</small><b>{c.value}</b></span>
                <span className="ci-arrow" aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
