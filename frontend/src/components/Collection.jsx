import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SearchCtx } from '../utils/search';
import { useProjects } from '../utils/useProjects';
import { profile } from '../data/portfolioData';
import {
  IconCart, IconDocument, IconFood, IconCoin, IconCalculator, IconPlus, IconBeads, IconWatch, IconPlusMinus, IconClose,
} from './Icons';
import {
  slugify, loadLiked, saveLiked, loadMyTokens, saveMyTokens, loadVisitorName, saveVisitorName,
  loadAdminKey, saveAdminKey, clearAdminKey, timeAgo,
} from '../utils/projectFeedback';
import { fetchFeedback, toggleLikeApi, postCommentApi, deleteCommentApi, verifyAdminKey, resolveImg } from '../utils/api';

const ICONS = {
  cart: IconCart, document: IconDocument, food: IconFood, coin: IconCoin, calculator: IconCalculator,
  plus: IconPlus, beads: IconBeads, watch: IconWatch, plusminus: IconPlusMinus,
};
const GRADS = ['#0f9d76,#5fe0a3', '#134e4a,#2bb673', '#0b6b53,#94e6c3', '#166534,#86efac'];

const GIG_TITLES = {
  'Online Universal Mart': 'I will build a modern e-commerce website',
  'Simple Resume Maker': 'I will create a clean resume builder web app',
  'Mehfil e Zaiqa': 'I will design a modern restaurant website',
  'Flip the Coin': 'I will build a responsive crypto landing page',
  Calculator: 'I will develop a clean calculator web app',
  'Sum Checker': 'I will build a simple sum checker tool',
  'Positive & Negative Checker': 'I will create a positive and negative checker app',
  'Tasbeeh Counter': 'I will build a digital tasbeeh counter app',
  'Hzoori Watches': 'I will design a premium watch brand website',
  'Hdr Fawad Ahmed': 'I will build a clean business website',
  'Homeo Order System': 'I will build an online order management system',
  'Todo List App': 'I will create a clean todo list web app',
  'Zaidi Homoeo Clinic': 'I will design a clinic website with appointment booking',
};
const TOOL_TITLES = new Set([
  'Simple Resume Maker', 'Flip the Coin', 'Calculator', 'Sum Checker',
  'Positive & Negative Checker', 'Tasbeeh Counter', 'Todo List App',
]);
const categoryOf = (p) => p.category || (TOOL_TITLES.has(p.title) ? 'Tools & Apps' : 'Websites');

const HeartIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.8 4.6a5.4 5.4 0 0 0-7.7 0L12 5.7l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7L12 21l8.8-8.7a5.4 5.4 0 0 0 0-7.7Z" />
  </svg>
);

export default function Collection() {
  const q = useContext(SearchCtx);
  const { projects } = useProjects();
  const [filter, setFilter] = useState('all');
  const [feedback, setFeedback] = useState({});
  const [liked, setLiked] = useState({});
  const [tokens, setTokens] = useState({});
  const [adminKey, setAdminKey] = useState('');
  const [active, setActive] = useState(null);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [err, setErr] = useState('');
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    setLiked(loadLiked()); setTokens(loadMyTokens()); setName(loadVisitorName()); setAdminKey(loadAdminKey());
    let alive = true;
    fetchFeedback().then((d) => alive && setFeedback(d)).catch(() => {});
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setActive(null);
    addEventListener('keydown', onKey);
    document.body.style.overflow = active !== null ? 'hidden' : '';
    return () => { removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [active]);

  const isAdmin = !!adminKey;
  const entry = (id) => feedback[id] || { likes: 0, comments: [] };

  const toggleLike = async (id) => {
    const was = !!liked[id], cur = entry(id);
    const nl = { ...liked, [id]: !was };
    setLiked(nl); saveLiked(nl);
    setFeedback((p) => ({ ...p, [id]: { ...cur, likes: Math.max(0, cur.likes + (was ? -1 : 1)) } }));
    try {
      const likes = await toggleLikeApi(id, was ? 'unlike' : 'like');
      setFeedback((p) => ({ ...p, [id]: { ...(p[id] || cur), likes } }));
    } catch {
      const rb = { ...liked, [id]: was };
      setLiked(rb); saveLiked(rb);
      setFeedback((p) => ({ ...p, [id]: { ...(p[id] || cur), likes: cur.likes } }));
      setErr('Like save nahi hua. Internet check karein.');
    }
  };

  const addComment = async (id) => {
    const n = name.trim(), t = text.trim();
    if (!n) return setErr('Please enter your name.');
    if (t.length < 2) return setErr('Please write a comment.');
    setPosting(true); setErr('');
    try {
      const c = await postCommentApi(id, { name: n, text: t });
      const cur = entry(id), { ownerToken, ...pub } = c;
      setFeedback((p) => ({ ...p, [id]: { ...cur, comments: [pub, ...cur.comments] } }));
      const tk = { ...tokens, [c.id]: ownerToken };
      setTokens(tk); saveMyTokens(tk); saveVisitorName(n); setText('');
    } catch (e) { setErr(e.message || 'Comment post nahi hua.'); }
    setPosting(false);
  };

  const delComment = async (id, cid) => {
    const cur = entry(id);
    setFeedback((p) => ({ ...p, [id]: { ...cur, comments: cur.comments.filter((c) => c.id !== cid) } }));
    try {
      await deleteCommentApi(id, cid, { ownerToken: tokens[cid], adminKey: isAdmin ? adminKey : undefined });
      if (tokens[cid]) { const tk = { ...tokens }; delete tk[cid]; setTokens(tk); saveMyTokens(tk); }
    } catch (e) {
      setFeedback((p) => ({ ...p, [id]: cur }));
      setErr(e.message || 'Delete nahi hua.');
    }
  };

  const adminToggle = async () => {
    if (isAdmin) { clearAdminKey(); return setAdminKey(''); }
    const key = window.prompt('Admin key:');
    if (!key) return;
    try { if (await verifyAdminKey(key)) { saveAdminKey(key); setAdminKey(key); } } catch { setErr('Admin key galat hai.'); }
  };

  const shown = (p) => {
    const searchText = [p.title, p.desc, GIG_TITLES[p.title] || '', categoryOf(p), (p.tags || []).join(' ')].join(' ').toLowerCase();
    return (filter === 'all' || categoryOf(p) === filter) && (!q || searchText.includes(q));
  };
  const visibleCount = projects.filter(shown).length;
  const ap = active !== null ? projects[active] : null;

  return (
    <section id="collection" className="section services-section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Popular services</span>
            <h2>Websites and apps, <em>built around you</em></h2>
          </div>
          <p className="section-sub">Real projects, real results. Explore the work or search for exactly what you need.</p>
        </div>

        <div className="filters">
          {[['all', 'All services'], ['Websites', 'Websites'], ['Tools & Apps', 'Tools & Apps']].map(([value, label]) => (
            <button key={value} type="button" className={filter === value ? 'on' : ''} onClick={() => setFilter(value)}>{label}</button>
          ))}
          {isAdmin && <Link className="admin manage" to="/admin">Manage Projects</Link>}
          <button type="button" className="admin" onClick={adminToggle}>{isAdmin ? 'Admin · Logout' : 'Admin'}</button>
        </div>
        {err && !ap && <p className="note" role="status">{err}</p>}

        <div className="gig-grid" id="projects">
          {projects.map((p, i) => {
            const id = p.slug || slugify(p.title), Ic = ICONS[p.placeholder], e = entry(id);
            if (!shown(p)) return null;
            return (
              <article className="gig-card" key={id}>
                <div className="gig-media">
                  {p.img ? <img src={resolveImg(p.img)} alt={p.title} loading="lazy" />
                    : <b className="gig-fallback" style={{ background: `linear-gradient(135deg,${GRADS[i % 4]})` }}>{Ic ? <Ic /> : p.title[0]}</b>}
                  <span className="gig-badge">{categoryOf(p)}</span>
                  <button
                    type="button"
                    className={`gig-like${liked[id] ? ' on' : ''}`}
                    aria-pressed={!!liked[id]}
                    aria-label={`Like ${p.title}`}
                    onClick={() => toggleLike(id)}
                  >
                    <HeartIcon filled={!!liked[id]} /><span>{e.likes}</span>
                  </button>
                </div>
                <div className="gig-body">
                  <div className="gig-seller">
                    <img src={profile.photo} alt="" aria-hidden="true" />
                    <span className="gig-seller-name">{profile.name}</span>
                    <span className="gig-level">Full Stack</span>
                  </div>
                  <h3>{GIG_TITLES[p.title] || p.title}</h3>
                  <p className="gig-desc">{p.desc}</p>
                  <div className="gig-tags">{(p.tags || []).slice(0, 3).map((t) => <span key={t}>{t}</span>)}</div>
                  <div className="gig-foot">
                    <span className="gig-price">From <b>Custom quote</b></span>
                    <button type="button" className="gig-details" onClick={() => { setErr(''); setText(''); setActive(i); }}>View details →</button>
                  </div>
                </div>
              </article>
            );
          })}
          {visibleCount === 0 && (
            <div className="empty-state">
              <b>No services match that search</b>
              <span>Try “website”, “JavaScript” or “E-commerce”, or clear the search box above.</span>
            </div>
          )}
        </div>
      </div>

      {ap && (() => {
        const id = ap.slug || slugify(ap.title), e = entry(id);
        return (
          <div className="gig-modal" role="dialog" aria-modal="true" aria-label={ap.title} onClick={(ev) => ev.target === ev.currentTarget && setActive(null)}>
            <div className="gig-modal-card">
              <button type="button" className="gig-modal-close" aria-label="Close details" onClick={() => setActive(null)}><IconClose width="18" height="18" /></button>
              <span className="eyebrow">{categoryOf(ap)}</span>
              <h3>{GIG_TITLES[ap.title] || ap.title}</h3>
              <p className="gig-modal-desc">{ap.desc}</p>
              <div className="gig-modal-meta">{(ap.tags || []).map((t) => <span key={t}>{t}</span>)}</div>
              <div className="gig-modal-actions">
                {ap.demo && <a className="btn-green" href={ap.demo} target="_blank" rel="noreferrer">Live demo</a>}
                {ap.github && <a className="btn-outline" href={ap.github} target="_blank" rel="noreferrer">Source code</a>}
              </div>
              <div className="gig-comments">
                <h4>Questions or feedback <span>({e.comments.length})</span></h4>
                <div className="cm-form">
                  <input placeholder="Your name" aria-label="Your name" value={name} maxLength={40} onChange={(ev) => setName(ev.target.value)} />
                  <textarea rows="3" placeholder="Write a comment..." aria-label="Your comment" value={text} maxLength={400} onChange={(ev) => setText(ev.target.value)} />
                  <button type="button" className="btn-green" disabled={posting} onClick={() => addComment(id)}>{posting ? 'Posting...' : 'Post comment'}</button>
                  {err && <p className="note" role="status">{err}</p>}
                </div>
                <ul className="cm">
                  {e.comments.length === 0 && <li className="muted">No comments yet. Be the first to share your thoughts.</li>}
                  {e.comments.map((c) => (
                    <li key={c.id}><b>{c.name}</b> <time>{timeAgo(c.at)}</time><p>{c.text}</p>
                      {(isAdmin || tokens[c.id]) && <button type="button" onClick={() => delComment(id, c.id)}>Delete</button>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
