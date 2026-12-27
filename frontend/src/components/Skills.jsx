import { useContext, useState } from 'react';
import { SearchCtx } from '../utils/search';
import { skills } from '../data/portfolioData';

const META = {
  'React.js': ['Component-driven interfaces.', 'Frontend', 'Re'],
  'Node.js & Express.js': ['Server-side JavaScript, routing and middleware.', 'Backend', 'No'],
  MongoDB: ['Flexible document data.', 'Database', 'Db'],
  'JavaScript (ES6+)': ['Modern, modular scripting.', 'Frontend', 'JS'],
  'HTML5 & CSS3': ['Semantic markup, layouts and animation.', 'Frontend', '</>'],
  'Bootstrap 5': ['Rapid responsive UI.', 'Frontend', 'Bs'],
  'Git & GitHub': ['Version control and collaboration.', 'Tools', 'Git'],
  'REST APIs': ['Clean client-server contracts.', 'Backend', 'API'],
};

export default function Skills() {
  const q = useContext(SearchCtx);
  const [filter, setFilter] = useState('all');

  return (
    <section id="expertise" className="section skills-section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Expertise</span>
            <h2>A full-stack toolkit, <em>ready to use</em></h2>
          </div>
          <div className="filters">
            {['all', 'Frontend', 'Backend', 'Database', 'Tools'].map((f) => (
              <button key={f} type="button" className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>{f === 'all' ? 'All skills' : f}</button>
            ))}
          </div>
        </div>
        <div className="skill-grid reveal-children" id="skills">
          {skills.map((s) => {
            const [d, c, ic] = META[s] || ['', 'Tools', '•'];
            const show = (filter === 'all' || c === filter) && (!q || (s + d + c).toLowerCase().includes(q));
            if (!show) return null;
            return (
              <article className="skill-card" key={s}>
                <div className="skill-top">
                  <span className="skill-icon">{ic}</span>
                  <span className="skill-cat">{c}</span>
                </div>
                <h3>{s}</h3>
                <p>{d}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
