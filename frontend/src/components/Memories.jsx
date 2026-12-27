import { useEffect, useState } from 'react';
import { achievements } from '../data/portfolioData';
import { IconSearch, IconClose } from './Icons';

export default function Memories() {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setActive(null);
    addEventListener('keydown', onKey);
    document.body.style.overflow = active ? 'hidden' : '';
    return () => { removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [active]);

  return (
    <section id="memories" className="section memories-section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Success &amp; recognition</span>
            <h2>Certificates and <em>memories</em></h2>
          </div>
          <p className="section-sub">A few milestones from the learning journey so far.</p>
        </div>
        <div className="memory-grid reveal-children">
          {achievements.map((a, i) => (
            <article className={`memory-card${a.isCertificate ? ' cert' : ''}`} key={i}>
              <button type="button" className="memory-thumb" aria-label={`Open ${a.title}`} onClick={() => setActive(a)}>
                <img src={a.img} alt={a.title} loading="lazy" />
                <span className="memory-zoom"><IconSearch width="18" height="18" /></span>
              </button>
              <div className="memory-body">
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <button type="button" className="lightbox-close" aria-label="Close image" onClick={() => setActive(null)}><IconClose width="18" height="18" /></button>
          <img src={active.img} alt={active.title} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}
