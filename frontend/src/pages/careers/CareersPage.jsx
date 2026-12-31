import React, { useState } from 'react';
import styles from './CareersPage.module.css';

const HR_EMAIL = 'hr@flairminds.com';

const ROLES = [
    {
        id: 'bd',
        tag: 'Growth team',
        title: 'Business Development',
        summary: 'Find and open conversations with enterprise buyers who need software, AI and cloud engineering.',
        todo: [
            'Research target companies and the people who decide',
            'Reach out on LinkedIn and email',
            'Qualify leads and set up discovery calls with our engineers',
            'Keep the pipeline up to date',
        ],
        looksFor: [
            'Clear written and spoken English',
            'Curiosity about technology services',
            'Self-driven and comfortable working to targets',
        ],
    },
    {
        id: 'sales',
        tag: 'Growth team',
        title: 'Sales',
        summary: 'Lead discovery conversations, shape proposals with our delivery team and close new business.',
        todo: [
            'Understand client needs in discovery calls',
            'Prepare proposals with our engineers',
            'Negotiate and close deals',
            'Build long-term client relationships',
        ],
        looksFor: [
            'Experience selling services or technology solutions',
            'A record of meeting targets',
            'Strong communication and follow-through',
        ],
    },
    {
        id: 'hr',
        tag: 'Internship · People team',
        intern: true,
        title: 'HR Recruitment Intern',
        summary: 'Support hiring end to end: sourcing, screening and interview coordination.',
        todo: [
            'Source candidates on LinkedIn and job portals',
            'Screen resumes and schedule interviews',
            'Coordinate with hiring managers',
            'Maintain the candidate tracker',
        ],
        looksFor: [
            'Studying or recently completed a degree in HR or a related field',
            'Good communication and organisation',
            'Eager to learn the full hiring cycle',
        ],
    },
];

const WHY = [
    ['Young and dynamic', 'A fast-moving team where your ideas get heard.'],
    ['Endless growth', 'Skill enhancement and career advancement at every level.'],
    ['Global impact', 'Projects that reach users and clients worldwide.'],
    ['Innovation first', 'Work alongside teams building with cutting-edge technology.'],
    ['Inclusive culture', 'A diverse environment that values creativity and collaboration.'],
    ['Visionary leadership', 'Leaders who care about quality and about your growth.'],
];

const STEPS = [
    ['Email us', `Send your resume and cover letter, with your name, to ${HR_EMAIL}.`],
    ['We review', 'Our team reads every application.'],
    ['Let’s talk', 'If there’s a fit, we’ll reach out to set up a conversation.'],
];

const JOB_LD = {
    '@context': 'https://schema.org',
    '@graph': ROLES.map((r) => ({
        '@type': 'JobPosting',
        title: r.title,
        description: r.summary,
        hiringOrganization: {
            '@type': 'Organization',
            name: 'FlairMinds Software Pvt. Ltd.',
            sameAs: 'https://www.flairminds.com/',
        },
        jobLocation: {
            '@type': 'Place',
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Pune',
                addressRegion: 'Maharashtra',
                addressCountry: 'IN',
            },
        },
        datePosted: '2026-12-30',
        employmentType: r.intern ? 'INTERN' : 'FULL_TIME',
    })),
};

// Hero illustration data: [left x, width, top y, body, skin, hair]
const PEOPLE = [
    [725, 150, 310, '#005BA1', '#F1C9A5', '#2B1B12'],
    [880, 160, 260, '#B9ED5E', '#C68E64', '#1B1B1B'],
    [1055, 150, 295, '#0F3A68', '#8D5A3B', '#0F172A'],
    [1210, 160, 250, '#1C86D1', '#F4D3B5', '#7A4A21'],
    [1375, 150, 305, '#004A86', '#D9A47C', '#222'],
];
const CARDS = ['translate(720 150) rotate(-6)', 'translate(1010 70) rotate(4)', 'translate(1330 130) rotate(7)'];

const HeroArt = () => (
    <svg className={styles.heroArt} viewBox="680 0 920 560" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
        <defs>
            <filter id="careersSh" x="-20%" y="-20%" width="140%" height="150%">
                <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#001a33" floodOpacity=".5" />
            </filter>
            <radialGradient id="careersGl" cx="50%" cy="50%" r="50%">
                <stop offset="0" stopColor="#005BA1" stopOpacity=".7" />
                <stop offset="1" stopColor="#005BA1" stopOpacity="0" />
            </radialGradient>
        </defs>
        <circle cx="1150" cy="300" r="380" fill="url(#careersGl)" />
        <circle cx="1150" cy="330" r="250" fill="none" stroke="#fff" strokeOpacity=".14" strokeWidth="2" />
        <circle cx="1150" cy="330" r="340" fill="none" stroke="#fff" strokeOpacity=".08" strokeWidth="2" />
        <g fill="#fff" fillOpacity=".08">
            <circle cx="700" cy="120" r="5" />
            <circle cx="1500" cy="90" r="6" />
            <circle cx="1540" cy="260" r="4" />
            <circle cx="640" cy="330" r="4" />
        </g>
        {PEOPLE.map(([x, w, top, body, skin, hair]) => {
            const cx = x + w / 2;
            const r = w * 0.2;
            const cy = top - Math.round(r * 0.8);
            const neck = w * 0.14;
            return (
                <g key={x}>
                    <path d={`M${x} 560 V${top + w * 0.35} Q${x} ${top} ${cx} ${top} Q${x + w} ${top} ${x + w} ${top + w * 0.35} V560Z`} fill={body} />
                    <rect x={cx - neck / 2} y={top - 8} width={neck} height="16" rx="6" fill={skin} />
                    <circle cx={cx} cy={cy} r={r} fill={skin} />
                    <path d={`M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy} Q${cx} ${cy - r * 0.55} ${cx - r} ${cy}Z`} fill={hair} />
                </g>
            );
        })}
        {CARDS.map((t) => (
            <g key={t} transform={t}>
                <rect width="200" height="130" rx="16" fill="#0B2545" stroke="#2F6FAF" strokeOpacity=".7" filter="url(#careersSh)" />
                <circle cx="40" cy="42" r="20" fill="#16406F" />
                <circle cx="40" cy="36" r="8" fill="#7CC4F5" />
                <path d="M24 58a16 12 0 0 1 32 0Z" fill="#7CC4F5" />
                <rect x="72" y="28" width="96" height="9" rx="4.5" fill="#E2E8F0" />
                <rect x="72" y="46" width="64" height="7" rx="3.5" fill="#4A78A8" />
                <rect x="20" y="84" width="150" height="7" rx="3.5" fill="#1D4A7C" />
                <rect x="20" y="100" width="110" height="7" rx="3.5" fill="#1D4A7C" />
                <circle cx="172" cy="104" r="15" fill="#B9ED5E" />
                <path d="M165 104l5 5 9-10" stroke="#0F172A" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
        ))}
        <g filter="url(#careersSh)">
            <rect x="1190" y="250" width="190" height="64" rx="32" fill="#B9ED5E" />
            <text x="1285" y="291" textAnchor="middle" fontFamily="Space Grotesk,Poppins,sans-serif" fontWeight="700" fontSize="26" fill="#0F172A">We're hiring</text>
        </g>
        <g filter="url(#careersSh)">
            <path d="M880 258h120a18 18 0 0 1 18 18v46a18 18 0 0 1-18 18h-70l-26 22v-22h-24a18 18 0 0 1-18-18v-46a18 18 0 0 1 18-18z" fill="#0B2545" stroke="#2F6FAF" />
            <circle cx="905" cy="299" r="6" fill="#7CC4F5" />
            <circle cx="935" cy="299" r="6" fill="#7CC4F5" />
            <circle cx="965" cy="299" r="6" fill="#B9ED5E" />
        </g>
        <g filter="url(#careersSh)" transform="translate(1440 330)">
            <circle r="46" fill="#0B2545" stroke="#B9ED5E" strokeWidth="3" />
            <circle cx="-4" cy="-4" r="22" fill="none" stroke="#B9ED5E" strokeWidth="8" />
            <path d="M12 12l20 20" stroke="#B9ED5E" strokeWidth="9" strokeLinecap="round" />
        </g>
    </svg>
);

const mailtoFor = (title) => {
    const subject = `Application: ${title} - [Your Name]`;
    const body = `Hi FlairMinds HR team,

I would like to apply for the ${title} position.

Name: 
Phone: 

My resume and cover letter are attached.

Thank you.`;
    return `mailto:${HR_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

const CareersPage = () => {
    const [copied, setCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(HR_EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch { /* clipboard unavailable: the address is visible anyway */ }
    };

    return (
        <div className={styles.careersPage}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JOB_LD) }} />

            <section className={styles.hero}>
                <HeroArt />
                <div className={styles.container}>
                    <p className={styles.eyebrow}>Careers</p>
                    <h1>Join the team behind our <em>growth</em>.</h1>
                    <p className={styles.heroLead}>
                        We&#8217;re hiring in Business Development, Sales and HR recruitment. Work with a young,
                        dynamic team on AI, cloud and software projects for clients around the world.
                    </p>
                    <div className={styles.cta}>
                        <a className={styles.btn} href="#roles">See open positions</a>
                        <a className={`${styles.btn} ${styles.btnGhost}`} href="#apply">Apply now</a>
                    </div>
                </div>
            </section>

            <div className={`${styles.container} ${styles.main}`}>
                <div>
                    <div className={styles.secH} id="roles">
                        <p className={styles.eyebrow}>Open positions</p>
                        <h2>Roles we&#8217;re hiring for</h2>
                        <p>Pick the role that fits you, then email your resume and cover letter to our HR team.</p>
                    </div>
                    <div className={styles.roles}>
                        {ROLES.map((role) => (
                            <article className={styles.role} key={role.id} id={`r-${role.id}`}>
                                <div className={styles.roleTop}>
                                    <div>
                                        <span className={`${styles.tag} ${role.intern ? styles.tagIntern : ''}`}>{role.tag}</span>
                                        <h3>{role.title}</h3>
                                    </div>
                                </div>
                                <p className={styles.roleDesc}>{role.summary}</p>
                                <div className={styles.roleCols}>
                                    <div>
                                        <h4>What you&#8217;ll do</h4>
                                        <ul>{role.todo.map((t) => <li key={t}>{t}</li>)}</ul>
                                    </div>
                                    <div>
                                        <h4>What we look for</h4>
                                        <ul>{role.looksFor.map((t) => <li key={t}>{t}</li>)}</ul>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className={styles.secH}>
                        <p className={styles.eyebrow}>Why FlairMinds</p>
                        <h2>A place to grow</h2>
                    </div>
                    <div className={styles.why}>
                        {WHY.map(([title, text], i) => (
                            <div key={title}>
                                <i>{String(i + 1).padStart(2, '0')}</i>
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </div>
                        ))}
                    </div>

                    <div className={styles.secH}>
                        <p className={styles.eyebrow}>How it works</p>
                        <h2>Applying is simple</h2>
                    </div>
                    <ol className={styles.steps}>
                        {STEPS.map(([title, text]) => (
                            <li key={title}><b>{title}</b>{text}</li>
                        ))}
                    </ol>
                </div>

                <aside className={styles.apply} id="apply" aria-labelledby="apT">
                    <p className={styles.eyebrow}>Apply now</p>
                    <h2 id="apT">Send us your application</h2>
                    <a className={styles.mailLink} href={`mailto:${HR_EMAIL}`}>{HR_EMAIL}</a>
                    <p className={styles.applyText}>Send your resume and cover letter, along with your name and the role you are applying for, to this email ID.</p>
                    <div className={styles.applyActions}>
                        <a className={styles.btn} href={mailtoFor('General application')}>Email your resume &rarr;</a>
                        <button type="button" className={`${styles.btn} ${styles.btnOutline}`} onClick={copyEmail}>
                            {copied ? 'Copied!' : 'Copy email address'}
                        </button>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default CareersPage;
