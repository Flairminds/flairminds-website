import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Blogs.module.css';
import { blogs } from '../../blogs';
import { FaArrowRight, FaLinkedin, FaSearch } from 'react-icons/fa';

const CATEGORIES = {
  ai: { label: 'AI & Data', color: '#005BA1', icon: 'M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z' },
  web: { label: 'Web & Frontend', color: '#4D7C0F', icon: 'M4 5h16v11H4zM8 20h8M12 16v4' },
  cloud: { label: 'Cloud & Security', color: '#0E7490', icon: 'M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 8.5 4.5 4.5 0 0 1 17.5 18z' },
  team: { label: 'Team & Innovation', color: '#0F3A68', icon: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 12a2.5 2.5 0 1 0 0-5M3 19a5 5 0 0 1 10 0M14 19a4 4 0 0 1 7 0' },
};

const CatIcon = ({ cat, size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={CATEGORIES[cat].icon} />
  </svg>
);

const Tags = ({ tags = [], max = 3 }) => (
  <ul className={styles.tg}>
    {tags.slice(0, max).map((t) => <li key={t}>{t}</li>)}
    {tags.length > max && <li className={styles.more}>+{tags.length - max}</li>}
  </ul>
);

const HeroArt = () => (
  <svg className={styles.heroArt} viewBox="0 0 760 400" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
    <defs>
      <filter id="blogSh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#000b1f" floodOpacity=".5" /></filter>
      <radialGradient id="blogGl" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#005BA1" stopOpacity=".8" /><stop offset="1" stopColor="#005BA1" stopOpacity="0" /></radialGradient>
    </defs>
    <circle cx="420" cy="210" r="270" fill="url(#blogGl)" />
    <circle cx="420" cy="230" r="190" fill="none" stroke="#fff" strokeOpacity=".1" strokeWidth="2" />
    <g filter="url(#blogSh)" transform="translate(300 40) rotate(-6)">
      <rect width="150" height="104" rx="12" fill="#0B2545" stroke="#2F6FAF" strokeOpacity=".8" />
      <rect x="16" y="16" width="86" height="10" rx="5" fill="#B9ED5E" />
      <rect x="16" y="38" width="118" height="7" rx="3.5" fill="#4A78A8" /><rect x="16" y="52" width="104" height="7" rx="3.5" fill="#4A78A8" />
      <rect x="16" y="66" width="112" height="7" rx="3.5" fill="#4A78A8" /><rect x="16" y="80" width="60" height="7" rx="3.5" fill="#4A78A8" />
    </g>
    <g filter="url(#blogSh)" transform="translate(625 92)"><circle r="32" fill="#B9ED5E" />
      <path d="M0-15a11 11 0 0 1 6.5 20v6h-13v-6A11 11 0 0 1 0-15zM-5 15h10M-3.5 21h7" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>
    <rect x="270" y="316" width="14" height="84" fill="#0F3A68" /><rect x="706" y="316" width="14" height="84" fill="#0F3A68" />
    <rect x="250" y="300" width="490" height="18" rx="9" fill="#2F6FAF" />
    <g>
      <rect x="154" y="262" width="28" height="132" rx="8" fill="#0F3A68" /><rect x="194" y="262" width="28" height="132" rx="8" fill="#0F3A68" />
      <ellipse cx="164" cy="396" rx="24" ry="6" fill="#020617" /><ellipse cx="206" cy="396" rx="24" ry="6" fill="#020617" />
      <rect x="144" y="138" width="88" height="140" rx="36" fill="#B9ED5E" />
      <rect x="177" y="118" width="22" height="26" rx="8" fill="#C68E64" />
      <circle cx="188" cy="100" r="29" fill="#C68E64" /><path d="M159 100a29 29 0 0 1 58 0q-29-16-58 0z" fill="#1B1B1B" />
      <path d="M152 168q-26 36-16 62" stroke="#B9ED5E" strokeWidth="20" strokeLinecap="round" fill="none" /><circle cx="137" cy="234" r="10" fill="#C68E64" />
      <path d="M226 170q30 6 48 28" stroke="#B9ED5E" strokeWidth="20" strokeLinecap="round" fill="none" />
      <g transform="translate(246 168) rotate(-10)"><rect width="62" height="82" rx="8" fill="#E2E8F0" /><rect x="21" y="-6" width="20" height="12" rx="4" fill="#005BA1" /><rect x="10" y="20" width="42" height="6" rx="3" fill="#005BA1" /><rect x="10" y="34" width="42" height="5" rx="2.5" fill="#94A3B8" /><rect x="10" y="46" width="36" height="5" rx="2.5" fill="#94A3B8" /><rect x="10" y="58" width="40" height="5" rx="2.5" fill="#94A3B8" /></g>
      <circle cx="276" cy="200" r="10" fill="#C68E64" />
    </g>
    <g>
      <rect x="468" y="178" width="104" height="132" rx="40" fill="#005BA1" />
      <rect x="508" y="160" width="24" height="26" rx="8" fill="#F1C9A5" />
      <circle cx="520" cy="142" r="30" fill="#F1C9A5" /><path d="M490 142a30 30 0 0 1 60 0q-14-18-30-12-18-6-30 12z" fill="#2B1B12" />
      <circle cx="510" cy="146" r="8" fill="none" stroke="#0F172A" strokeWidth="2.5" /><circle cx="532" cy="146" r="8" fill="none" stroke="#0F172A" strokeWidth="2.5" /><path d="M518 146h6" stroke="#0F172A" strokeWidth="2.5" />
      <path d="M512 160q8 6 16 0" stroke="#8A4B2F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M478 206q-16 40 14 78" stroke="#005BA1" strokeWidth="22" strokeLinecap="round" fill="none" /><path d="M562 206q16 40-14 78" stroke="#005BA1" strokeWidth="22" strokeLinecap="round" fill="none" />
    </g>
    <g filter="url(#blogSh)"><rect x="452" y="214" width="136" height="88" rx="9" fill="#14325A" stroke="#2F6FAF" strokeWidth="2" /><circle cx="520" cy="258" r="9" fill="#B9ED5E" /><rect x="440" y="298" width="160" height="8" rx="4" fill="#2F6FAF" /></g>
    <rect x="282" y="288" width="74" height="12" rx="3" fill="#E2E8F0" /><rect x="286" y="278" width="68" height="11" rx="3" fill="#CBD5E1" /><rect x="290" y="269" width="62" height="10" rx="3" fill="#fff" />
    <g><rect x="636" y="272" width="30" height="28" rx="6" fill="#B9ED5E" /><path d="M666 279q14 2 0 14" stroke="#B9ED5E" strokeWidth="5" fill="none" /><path d="M644 262q-6-8 0-14M656 262q-6-8 0-14" stroke="#fff" strokeOpacity=".5" strokeWidth="3" fill="none" strokeLinecap="round" /></g>
    <g><rect x="690" y="268" width="32" height="32" rx="6" fill="#0F3A68" /><ellipse cx="700" cy="252" rx="9" ry="20" fill="#4D7C0F" transform="rotate(-24 700 252)" /><ellipse cx="716" cy="250" rx="9" ry="22" fill="#B9ED5E" transform="rotate(20 716 250)" /><ellipse cx="708" cy="244" rx="7" ry="20" fill="#6BA11E" /></g>
    <rect x="0" y="396" width="760" height="4" fill="#fff" fillOpacity=".08" />
  </svg>
);

const Blogs = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const sorted = useMemo(
    () => [...blogs].sort((a, b) => new Date(b.date) - new Date(a.date)),
    []
  );

  const counts = useMemo(() => {
    const c = { all: sorted.length };
    sorted.forEach((b) => { c[b.category] = (c[b.category] || 0) + 1; });
    return c;
  }, [sorted]);

  const visible = useMemo(() => {
    const s = query.trim().toLowerCase();
    return sorted.filter((b) => {
      if (filter !== 'all' && b.category !== filter) return false;
      if (!s) return true;
      return `${b.title} ${b.excerpt} ${(b.tags || []).join(' ')}`.toLowerCase().includes(s);
    });
  }, [sorted, filter, query]);

  // The latest article is featured only when it is part of the current result set.
  const latestId = sorted[0]?.id;
  const featured = visible.find((b) => b.id === latestId);
  const rest = visible.filter((b) => b.id !== featured?.id);

  const open = (blog) => navigate(`/blogs/${blog.file}`);
  const onKey = (blog) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(blog); }
  };
  const reset = () => { setQuery(''); setFilter('all'); };

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <HeroArt />
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>Our insights</p>
            <h1 className={styles.title}>Engineering notes from the FlairMinds team</h1>
            <p className={styles.heroDescription}>
              Deep dives into AI, cloud and software engineering. Pick a topic or search for what you need.
            </p>
          </div>
        </div>
      </section>

      <div className={styles.bar}>
        <div className={styles.barInner}>
          <div className={styles.chips} role="group" aria-label="Filter by topic">
            <button type="button" className={`${styles.chip} ${filter === 'all' ? styles.on : ''}`} onClick={() => setFilter('all')}>
              All <b>{counts.all}</b>
            </button>
            {Object.entries(CATEGORIES).map(([key, c]) => (
              <button
                key={key}
                type="button"
                className={`${styles.chip} ${filter === key ? styles.on : ''}`}
                onClick={() => setFilter(key)}
              >
                <CatIcon cat={key} size={15} />{c.label} <b>{counts[key] || 0}</b>
              </button>
            ))}
          </div>
          <div className={styles.searchWrap}>
            <label className={styles.search}>
              <FaSearch className={styles.searchIcon} size={16} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles, e.g. RAG, Azure, React"
                aria-label="Search articles"
                autoComplete="off"
              />
            </label>
            {(query.trim() || filter !== 'all') && (
              <p className={styles.count} aria-live="polite">Showing {visible.length} of {sorted.length} articles</p>
            )}
          </div>
        </div>
      </div>

      <main className={styles.main}>
        {featured && (
          <a
            className={styles.feat}
            href={`/blogs/${featured.file}`}
            onClick={(e) => { e.preventDefault(); open(featured); }}
          >
            <div className={styles.fv} style={{ '--c': CATEGORIES[featured.category].color }}>
              <CatIcon cat={featured.category} size={54} />
            </div>
            <div className={styles.fb}>
              <span className={styles.lab}>Latest article</span>
              <span className={styles.cat2} style={{ '--c': CATEGORIES[featured.category].color }}>
                {CATEGORIES[featured.category].label}
              </span>
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <div className={styles.fm}>
                <time>{featured.date}</time>
                {featured.author && <span className={styles.by}>Written by {featured.author}</span>}
                <Tags tags={featured.tags} />
              </div>
              <span className={styles.rd}>Read article <i>&rarr;</i></span>
            </div>
          </a>
        )}

        <div className={styles.grid}>
          {rest.map((blog) => {
            const cat = CATEGORIES[blog.category];
            return (
              <article
                key={blog.id}
                className={styles.cl}
                style={{ '--c': cat.color }}
                role="link"
                tabIndex={0}
                onClick={() => open(blog)}
                onKeyDown={onKey(blog)}
              >
                <div className={styles.cv}>
                  <CatIcon cat={blog.category} />
                  <span className={styles.catLabel}>{cat.label}</span>
                </div>
                <div className={styles.cb}>
                  <div className={styles.meta}>
                    <time>{blog.date}</time>
                    {blog.author && <span className={styles.by}>Written by {blog.author}</span>}
                  </div>
                  <h3>{blog.title}</h3>
                  <p>{blog.excerpt}</p>
                  <Tags tags={blog.tags} />
                  <div className={styles.ft}>
                    <span className={styles.rd}>Read article <i>&rarr;</i></span>
                    {blog.linkedinUrl && (
                      <a
                        className={styles.li}
                        href={blog.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={blog.linkedinTitle}
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => e.stopPropagation()}
                      >
                        <FaLinkedin size={14} color="#0A66C2" aria-hidden="true" />
                        <span>On LinkedIn</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {visible.length === 0 && (
          <div className={styles.empty}>
            <h3>No articles match that search</h3>
            <p>Try a different keyword or topic.</p>
            <button type="button" onClick={reset}>Clear filters</button>
          </div>
        )}

        <section className={styles.cta}>
          <div>
            <h2>See how we put this into practice</h2>
            <p>Read how FlairMinds delivers production-ready AI systems, or browse the tools you can try today.</p>
          </div>
          <div className={styles.ctaLinks}>
            <a href="/case-study" onClick={(e) => { e.preventDefault(); navigate('/case-study'); }}>Case studies</a>
            <a href="/store" onClick={(e) => { e.preventDefault(); navigate('/store'); }}>Solutions</a>
            <a href="https://www.linkedin.com/newsletters/flairminds-insights-7249322033048633344" target="_blank" rel="noopener noreferrer">Follow on LinkedIn</a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Blogs;
