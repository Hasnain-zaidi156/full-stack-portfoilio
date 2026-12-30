import { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { scrollToId } from '../utils/gsapSetup';

const LINKS = [
  ['collection', 'Services'],
  ['freelancer', 'Freelancer'],
  ['fiverr', 'Fiverr'],
  ['expertise', 'Expertise'],
  ['about', 'About'],
  ['memories', 'Memories'],
  ['contact', 'Contact'],
];
const FIVERR = 'https://www.fiverr.com/hasnain_zaidi08';
const WHATSAPP = 'https://wa.me/923102094550';

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" />
  </svg>
);
const MenuIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export default function Navbar({ q = '', setQ }) {
  const [open, setOpen] = useState(false);
  const [sOpen, setSOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => { setOpen(false); setSOpen(false); }, [pathname]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    if (pathname === '/') scrollToId(id);
    else navigate('/', { state: { scrollTo: id } });
  };

  const submit = (e) => {
    e.preventDefault();
    setOpen(false);
    setSOpen(false);
    if (pathname === '/') scrollToId('collection');
    else navigate('/', { state: { scrollTo: 'collection' } });
  };

  const toggleMenu = () => { setSOpen(false); setOpen((v) => !v); };
  const toggleSearch = () => { setOpen(false); setSOpen((v) => !v); };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a href="/" className="brand brand-3d" onClick={(e) => go(e, 'home')} aria-label="Hasnain Zaidi home">
            <img className="brand-logo" src="/images/logo.png" alt="Hasnain Zaidi logo" />
            <span className="brand-word">Hasnain<span className="brand-dot">.</span></span>
          </a>

          <form className="nav-search" onSubmit={submit} role="search">
            <input
              type="search"
              value={q}
              onChange={(e) => setQ?.(e.target.value)}
              placeholder="What service are you looking for today?"
              aria-label="Search services and projects"
            />
            <button type="submit" aria-label="Search"><SearchIcon /></button>
          </form>

          <nav className="nav-links" aria-label="Main">
            {LINKS.map(([id, label]) => (
              <a key={id} href={`/#${id}`} onClick={(e) => go(e, id)}>{label}</a>
            ))}
          </nav>

          <div className="nav-actions">
            <Link className="nav-text" to="/resume">Resume</Link>
            <a className="btn-green nav-hire" href={WHATSAPP} target="_blank" rel="noreferrer">Hire Me</a>
            <button className="nav-icon search-toggle" type="button" aria-label="Search" aria-expanded={sOpen} onClick={toggleSearch}>
              <SearchIcon />
            </button>
            <button className="nav-icon burger" type="button" aria-label={open ? 'Close menu' : 'Menu'} aria-expanded={open} onClick={toggleMenu}>
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        <div className={`mobile-search${sOpen ? ' open' : ''}`}>
          <form onSubmit={submit} role="search">
            <input
              type="search"
              value={q}
              onChange={(e) => setQ?.(e.target.value)}
              placeholder="Search services and projects"
              aria-label="Search services and projects"
            />
            <button type="submit" aria-label="Search"><SearchIcon /></button>
          </form>
        </div>
      </header>

      {open && (
        <div className="mobile-panel" id="mobile-menu">
          {LINKS.map(([id, label]) => (
            <a key={id} className="m-link" href={`/#${id}`} onClick={(e) => go(e, id)}>
              {label}<span aria-hidden="true">+</span>
            </a>
          ))}
          <Link className="m-link" to="/resume" onClick={() => setOpen(false)}>Resume<span aria-hidden="true">+</span></Link>
          <a className="btn-green" href={WHATSAPP} target="_blank" rel="noreferrer">Hire Me on WhatsApp</a>
        </div>
      )}
    </>
  );
}
