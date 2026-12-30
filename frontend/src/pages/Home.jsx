import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap, scrollToId } from '../utils/gsapSetup';
import { profile, experience, education, projects, skills, achievements } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/generateResumePdf';
import Collection from '../components/Collection';
import MarketplaceSections from '../components/MarketplaceSections';
import Skills from '../components/Skills';
import Memories from '../components/Memories';
import Contact from '../components/Contact';

const FIVERR = 'https://www.fiverr.com/hasnain_zaidi08';
const WHATSAPP = 'https://wa.me/923102094550';
const POPULAR = ['E-commerce', 'Restaurant', 'Clinic', 'JavaScript', 'Todo'];

const VALUE_CARDS = [
  {
    icon: 'rocket',
    title: 'From idea to launch',
    text: 'Frontend, backend and deployment handled end to end, with one person to talk to.',
  },
  {
    icon: 'devices',
    title: 'Built for every screen',
    text: 'Responsive layouts that feel right on mobile, tablet and desktop.',
  },
  {
    icon: 'chat',
    title: 'Clear communication',
    text: 'Regular updates and simple explanations, without the technical fog.',
  },
  {
    icon: 'spark',
    title: 'Focused on real results',
    text: 'Fast-loading pages designed around your business goals and your users.',
  },
];

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" />
  </svg>
);
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const CodeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" />
  </svg>
);
const ValueIcon = ({ type }) => {
  const paths = {
    rocket: <><path d="M14 4c3.5.4 5.6 2.5 6 6l-7.5 7.5-4-4L14 4Z" /><path d="m8.5 13.5-3 1 1-3M10.5 15.5l-1 3 3-1M6 18l-2 2M15 9h.01" /></>,
    devices: <><rect x="3" y="4" width="13" height="10" rx="1.5" /><path d="M8 20h4M10 14v6M17 8h4v12h-4z" /></>,
    chat: <><path d="M21 12a8 8 0 0 1-8 8H4l2.4-2.7A8 8 0 1 1 21 12Z" /><path d="M8 11h8M8 15h5" /></>,
    spark: <><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[type]}
    </svg>
  );
};

export default function Home({ q = '', setQ }) {
  const loc = useLocation();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-copy > *', { y: 26, opacity: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' });
      gsap.from('.hero-visual', { y: 24, opacity: 0, duration: 0.8, delay: 0.12, ease: 'power3.out', clearProps: 'transform,opacity' });
      gsap.utils.toArray('.reveal-children').forEach((group) => {
        gsap.from(group.children, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: group, start: 'top 88%', once: true },
        });
      });
    });
    let timer;
    if (loc.state?.scrollTo) timer = setTimeout(() => scrollToId(loc.state.scrollTo), 260);
    return () => { clearTimeout(timer); mm.revert(); };
  }, [loc.state]);

  const go = (e, id) => { e.preventDefault(); scrollToId(id); };
  const search = (e) => { e.preventDefault(); scrollToId('collection'); };
  const pick = (term) => {
    setQ?.(term);
    setTimeout(() => scrollToId('collection'), 60);
  };
  const certificateCount = achievements.filter((a) => a.isCertificate).length || 4;

  return (
    <>
      <main id="main">
        <section id="home" className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <span className="hero-kicker"><i className="k-dot" /> Full Stack Developer · Available for new projects</span>
              <h1>Your ideas, built end to end by <em>Hasnain Zaidi.</em></h1>
              <p className="hero-lead">
                MERN stack developer crafting fast, responsive and beautiful web experiences. From a single landing page to a complete web application, I turn your requirements into something people love to use.
              </p>
              <form className="hero-search" onSubmit={search} role="search">
                <input
                  type="search"
                  value={q}
                  onChange={(e) => setQ?.(e.target.value)}
                  placeholder="What service are you looking for today?"
                  aria-label="Search services and projects"
                />
                <button type="submit" aria-label="Search services"><SearchIcon /></button>
              </form>
              <div className="popular">
                <span>Popular:</span>
                {POPULAR.map((term) => (
                  <button type="button" key={term} onClick={() => pick(term)}>{term}</button>
                ))}
              </div>
              <div className="hero-ctas">
                <a className="btn-green" href={WHATSAPP} target="_blank" rel="noreferrer">Hire me on WhatsApp <ArrowIcon /></a>
                <a className="btn-outline" href="#collection" onClick={(e) => go(e, 'collection')}>Explore my work</a>
              </div>
            </div>

            <div className="hero-visual">
              <span className="hero-shape shape-a" aria-hidden="true" />
              <span className="hero-shape shape-b" aria-hidden="true" />
              <div className="hero-photo-card">
                <img src={profile.photo} alt="Hasnain Zaidi, full stack developer" width="760" height="950" fetchPriority="high" />
                <span className="avail-pill"><i /> Available now</span>
              </div>
              <div className="float-card float-role">
                <span className="float-ic"><CodeIcon /></span>
                <div><b>Full Stack Developer</b><small>React · Node · MongoDB</small></div>
              </div>
              <div className="float-card float-fiverr">
                <span className="f-round">h</span>
                <div><b>Hasnain Zaidi</b><small>Fiverr seller · hasnain_zaidi08</small></div>
                <span className="verified">✓</span>
              </div>
            </div>
          </div>
        </section>

        <div className="tech-strip">
          <div className="tech-inner">
            <span className="tech-label">Trusted toolkit</span>
            {skills.map((skill) => <span className="tech-item" key={skill}>{skill}</span>)}
          </div>
        </div>

        <Collection />

        <MarketplaceSections />

        <section className="value-section">
          <div className="wrap">
            <div className="section-head center">
              <span className="eyebrow">Why work with me</span>
              <h2>A whole world of web talent, <em>minus the hassle</em></h2>
              <p className="section-sub">One reliable developer for design, code and everything in between.</p>
            </div>
            <div className="value-grid reveal-children">
              {VALUE_CARDS.map((v) => (
                <article className="value-card" key={v.title}>
                  <span className="value-icon"><ValueIcon type={v.icon} /></span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Skills />

        <section id="about" className="section about-section">
          <div className="wrap about-grid">
            <div className="about-media">
              <div className="about-photo">
                <img src={profile.photo} alt="Portrait of Hasnain Zaidi" loading="lazy" />
              </div>
              <div className="about-id-card">
                <img src={profile.photo} alt="" aria-hidden="true" />
                <div><b>Hasnain Zaidi</b><small>@hasnain_zaidi08 · Full Stack Developer</small></div>
                <span className="id-dot" title="Available for new projects" />
              </div>
            </div>
            <div className="about-copy">
              <span className="eyebrow">About me</span>
              <h2>Hi, I am Hasnain. I turn ideas into <em>working products.</em></h2>
              <p className="about-role">Full Stack Developer · MERN Stack Developer · {profile.address}</p>
              <p>
                I am a dedicated frontend developer with a strong focus on building interactive and responsive web applications using React.js. With a solid foundation in JavaScript, HTML5, CSS3 and Bootstrap, I enjoy turning complex problems into simple, beautiful and intuitive designs.
              </p>
              <p>
                I am also a Homeopathy Doctor, which gives me a unique perspective on attention to detail and a disciplined approach to problem-solving. I am currently sharpening my full-stack skills at Saylani Mass IT Training (SMIT), TITAN Sukkur.
              </p>
              <div className="about-stats">
                <div><b>{projects.length}+</b><span>Projects built</span></div>
                <div><b>{skills.length}</b><span>Core skills</span></div>
                <div><b>{certificateCount}</b><span>Certificates</span></div>
                <div><b>2023</b><span>Freelancing since</span></div>
              </div>
              <div className="about-actions">
                <button className="btn-green" type="button" onClick={() => downloadResumePdf()}>Download resume</button>
                <Link className="btn-outline" to="/resume">View resume</Link>
                <a className="link-green" href={FIVERR} target="_blank" rel="noreferrer">Fiverr profile <ArrowIcon /></a>
              </div>
            </div>
          </div>
        </section>

        <Memories />

        <section className="section journey-section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Experience &amp; education</span>
                <h2>My journey so far</h2>
              </div>
            </div>
            <div className="journey-grid reveal-children">
              <article className="journey-card exp">
                <span className="j-tag">Experience</span>
                {experience.map((job) => (
                  <div key={job.title}>
                    <h3>{job.title}</h3>
                    <span className="j-date">{job.date}</span>
                    <ul>{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                  </div>
                ))}
              </article>
              <div className="journey-stack">
                <article className="journey-card">
                  <span className="j-tag">Training</span>
                  <h3>Saylani Mass IT Training (SMIT)</h3>
                  <p>TITAN Sukkur · MERN Stack development.</p>
                </article>
                <article className="journey-card">
                  <span className="j-tag">Education</span>
                  {education.map((ed) => (
                    <div key={ed.title}>
                      <h3>{ed.title}</h3>
                      <p>{ed.place} · Intermediate (2024)</p>
                    </div>
                  ))}
                </article>
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <footer className="footer">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <a href="/#home" className="brand brand-3d" onClick={(e) => go(e, 'home')} aria-label="Hasnain Zaidi home">
              <img className="brand-logo" src="/images/logo.png" alt="Hasnain Zaidi logo" />
              <span className="brand-word">Hasnain<span className="brand-dot">.</span></span>
            </a>
            <p>Full stack developer building fast, thoughtful web experiences for businesses and people.</p>
            <a className="footer-fiverr" href={FIVERR} target="_blank" rel="noreferrer">fiverr.com/hasnain_zaidi08 <ArrowIcon /></a>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <a href="#collection" onClick={(e) => go(e, 'collection')}>Services</a>
            <a href="#freelancer" onClick={(e) => go(e, 'freelancer')}>Freelancer</a>
            <a href="#fiverr" onClick={(e) => go(e, 'fiverr')}>Fiverr</a>
            <a href="#expertise" onClick={(e) => go(e, 'expertise')}>Expertise</a>
            <a href="#about" onClick={(e) => go(e, 'about')}>About</a>
            <a href="#memories" onClick={(e) => go(e, 'memories')}>Memories</a>
            <Link to="/resume">Resume</Link>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <a href="#collection" onClick={(e) => pick('E-commerce')}>E-commerce websites</a>
            <a href="#collection" onClick={(e) => pick('Restaurant')}>Restaurant websites</a>
            <a href="#collection" onClick={(e) => pick('Clinic')}>Clinic websites</a>
            <a href="#collection" onClick={(e) => pick('JavaScript')}>Web applications</a>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <a href="https://www.freelancer.com/u/hasnaindev08" target="_blank" rel="noreferrer">Freelancer</a>
            <a href={FIVERR} target="_blank" rel="noreferrer">Fiverr</a>
            <a href="https://www.linkedin.com/in/hasnain-zaidi-93727a35a" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com/Hasnain-zaidi156" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://wa.me/923273911082" target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© 2026 Hasnain Zaidi. All rights reserved.</span>
          <span>Rohri, Sindh, Pakistan</span>
        </div>
      </footer>
    </>
  );
}
