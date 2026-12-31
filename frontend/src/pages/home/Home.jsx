/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import BookingModal from "../../components/bookingModal/BookingModal"
import "./fmhome.css"

import messung from "../../assets/clients-logo/messung.jpg"
import iksula from "../../assets/clients-logo/iksula.png"
import minbowser from "../../assets/clients-logo/minbowser.png"
import kale from "../../assets/clients-logo/kale.jpg"
import turnsku from "../../assets/clients-logo/turnsku.png"
import cloudify from "../../assets/clients-logo/cloudify.png"
import firstPolicy from "../../assets/clients-logo/FirstPolicy.jpg"
import greenfinch from "../../assets/clients-logo/greenfinch.png"
import terrafirm from "../../assets/clients-logo/Terrafirm.png"

/* Static assets live in the root-level assets folder, served from /assets (frontend/public/assets). */
const A = "/assets"

const CLIENTS = [
  ["Messung", messung], ["Iksula", iksula], ["Minbowser", minbowser], ["Kale Logistics", kale], ["Turnsku", turnsku],
  ["Cloudify", cloudify], ["First Policy", firstPolicy], ["Greenfinch", greenfinch], ["Terrafirm", terrafirm],
]

const STATS = [
  ["50+", "Strong engineering team"], ["20+", "AI solutions shipped"], ["12", "Published case studies"],
  ["14+", "Enterprise clients"], ["4", "Global locations"],
]

const Icon = ({ children }) => <svg viewBox="0 0 24 24" aria-hidden="true">{children}</svg>

const WHY = [
  { t: "Scalable architecture", p: "Microservices and cloud-native patterns that grow with your business. Modular, integration-ready infrastructure designed to meet enterprise standards.", g: false, i: <><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></> },
  { t: "Secure by design", p: "Rigorous security protocols embedded into every layer of development, backed by Agile and DevSecOps practices.", g: true, i: <><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" /><path d="M9 12l2 2 4-4" /></> },
  { t: "End-to-end delivery", p: "One team, one outcome, from discovery to production. Accountability does not get handed off between vendors.", g: false, i: <><path d="M4 12h13M13 7l5 5-5 5" /><path d="M21 5v14" /></> },
]

const SERVICES = [
  { t: "Custom Software Development", to: "/services/web-mobile-development", l: ["Full-stack web platforms", "Mobile applications"], i: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" /> },
  { t: "AI & Data Solutions", to: "/services/ai-data-science", l: ["LLMs and RAG pipelines", "Explainable ML and MLOps"], i: <><circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M7.5 7.5l3.5 9M16.5 7.5L13 16.5M8 6h8" /></> },
  { t: "Cloud & DevOps Engineering", to: "/services/cloud-devops", l: ["AWS, Azure and GCP", "Kubernetes and Terraform"], i: <path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.6 4.2 4.2 0 0 0 7 18z" /> },
  { t: "Industrial Automation & PLC Solutions", to: "/industrial-building-automation", l: ["PLC programming platforms", "BACnet and IoT integration"], i: <><rect x="4" y="5" width="16" height="14" rx="2" /><path d="M8 9h3M8 12h8M8 15h5M14 9h2" /></> },
  { t: "Product Engineering", to: "/services/quality-engineering", l: ["Web and mobile products, end to end", "Secure, role-based user workflows"], i: <><rect x="3" y="4" width="14" height="12" rx="2" /><path d="M7 20h6M10 16v4" /><rect x="17" y="9" width="4" height="9" rx="1" /></> },
  { t: "Enterprise Application Modernisation", to: "/services/digital-transformation", l: ["Legacy system modernisation", "Monolith-to-modular refactoring"], i: <><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></> },
]

const INDUSTRIES = [
  { t: "Supply Chain & Logistics", c: "#E3EDFF", img: "container-yard-with-trucks-and-a-cargo-plane-overhead.jpg", alt: "Container yard with trucks and a cargo plane overhead", p: "Supply chains span many partners and systems. Visibility gaps and manual planning mean delay and cost.", l: ["End-to-end supply chain visibility", "AI route optimisation", "Warehouse management systems"], rel: [["Supply Chain Decision Orchestration", "/supply-chain-orchestration"]] },
  { t: "Healthcare", c: "#DDF6EA", img: "tablet-showing-a-heart-scan-and-health-dashboard.jpg", alt: "Tablet showing a heart scan and health dashboard", p: "Patient data sits in disconnected systems and must stay private. Fragmented records slow the move to digital care.", l: ["Secure EHR integrations", "Telehealth platforms", "HIPAA-compliant cloud hosting"], rel: [] },
  { t: "Industrial & Building Automation", c: "#E6EBFA", img: "a-human-hand-and-a-robotic-hand-holding-gears.jpg", alt: "A human hand and a robotic hand holding gears", p: "PLCs, protocols and sensors come from many vendors. Integration and testing are slow and costly by hand.", l: ["PLC programming platforms", "BACnet and IoT integration", "Predictive maintenance"], rel: [["Enterprise Test Automation", "/case-study/test-automation"]] },
  { t: "BFSI", c: "#E3EDFF", img: "banking-icons-over-a-desk-with-a-laptop-and-coins.jpg", alt: "Banking icons over a desk with a laptop and coins", p: "Money must move faster under tighter compliance. Manual screening and legacy systems raise cost and risk.", l: ["Custom payment gateways", "Real-time fraud and AML detection", "Automated compliance technology"], rel: [["SwiftIQ Guard AML", "/case-study/swiftiq-guard"], ["Vendor Risk Assessment", "/case-study/vendor_risk_assessment"], ["Fable Fintech", "/case-study/fable_fintech"]] },
  { t: "Legal Technology", c: "#E6F1F4", img: "judge-gavel-with-legal-technology-icons.jpg", alt: "Judge gavel with legal technology icons", p: "Legal teams lose time reading, drafting and reviewing documents across scattered systems.", l: ["Case management systems", "AI e-discovery tools", "Contract summarisation and review"], rel: [] },
]

const TECH_ROWS = [
  [["AWS", "aws"], ["Microsoft Azure", "microsoft-azure"], ["Google Cloud", "google-cloud"], ["Kubernetes", "kubernetes"], ["Docker", "docker"], ["Terraform", "terraform"], ["Helm", "helm"], ["LangChain", "langchain"], ["LangGraph", "langgraph"], ["n8n", "n8n"], ["Elasticsearch", "elasticsearch"], ["Apache Spark", "apache-spark"]],
  [["Python", "python"], ["FastAPI", "fastapi"], ["Flask", "flask"], ["Django", "django"], ["Java", "java"], ["Spring Boot", "spring-boot"], ["React", "react"], ["Next.js", "next-js"], ["PostgreSQL", "postgresql"], ["MySQL", "mysql"], ["Redis", "redis"], ["Oracle", "oracle"], ["Firebase", "firebase"], ["Supabase", "supabase"], ["pytest", "pytest"]],
]

const FLOW = [
  { n: "Discovery", d: "Map the business challenge before solution design.", ic: <><circle cx="11" cy="11" r="6" /><path d="M16 16l5 5" /></> },
  { n: "Analysis", d: "Study operational data, constraints and workflows.", ic: <path d="M4 20v-7M10 20V5M16 20v-10M22 20H2" /> },
  { n: "Architecture", d: "Solution architecture aligned to enterprise standards.", ic: <><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></> },
  { n: "Development", d: "Agile delivery with operational feedback loops.", ic: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /> },
  { n: "Deployment", d: "Automated CI/CD into secure cloud environments.", ic: <><path d="M7 18a4 4 0 010-8 5 5 0 019.5-1A4.5 4.5 0 0117 18z" /><path d="M12 17v-5M9.5 14l2.5-2.5 2.5 2.5" /></> },
  { n: "Optimization", d: "Refine through live operational data and usage patterns.", ic: <><path d="M20 12a8 8 0 11-3-6.2" /><path d="M20 4v5h-5" /></> },
]

const CASES = [
  {
    cat: "BFSI · AML Compliance", t: "SwiftIQ Guard", d: "On-premise SWIFT message screening with a four-tier AI decision chain.", m: "200×", ml: "lower cost than enterprise AML tools", to: "/case-study/swiftiq-guard",
    svg: <svg viewBox="0 0 320 120" aria-hidden="true"><g fontFamily="Arial" fontSize="11" fontWeight="700"><rect x="10" y="8" width="290" height="22" rx="6" fill="#DBE7FB" /><rect x="10" y="38" width="240" height="22" rx="6" fill="#BFD3F7" /><rect x="10" y="68" width="190" height="22" rx="6" fill="#93B4EE" /><rect x="10" y="98" width="140" height="22" rx="6" fill="#005BA1" /><text x="18" y="23" fill="#0F172A">Tier 1 · Rules</text><text x="18" y="53" fill="#0F172A">Tier 2 · ML scoring</text><text x="18" y="83" fill="#0F172A">Tier 3 · Sanctions</text><text x="18" y="113" fill="#fff">Tier 4 · On-prem LLM</text></g></svg>,
  },
  {
    cat: "Industrial Automation · Quality", t: "Enterprise Test Automation", d: "Automated UI regression testing for PLC programming software.", m: "85%", ml: "less regression testing time", to: "/case-study/test-automation",
    svg: <svg viewBox="0 0 320 120" aria-hidden="true"><g fontFamily="Arial" fontSize="11" fontWeight="700" textAnchor="middle"><path d="M40 60H280" stroke="#BFD3F7" strokeWidth="3" strokeDasharray="5 6" /><g fill="#fff" stroke="#93B4EE" strokeWidth="2"><circle cx="40" cy="60" r="22" /><circle cx="100" cy="60" r="22" /><circle cx="160" cy="60" r="22" /><circle cx="220" cy="60" r="22" /></g><circle cx="280" cy="60" r="22" fill="#005BA1" /><text x="40" y="64" fill="#0F172A">Launch</text><text x="100" y="64" fill="#0F172A">Create</text><text x="160" y="64" fill="#0F172A">Run</text><text x="220" y="64" fill="#0F172A">Check</text><text x="280" y="64" fill="#fff">Report</text></g></svg>,
  },
  {
    cat: "Data & AI · Master Data", t: "AI Master Data Platform", d: "AI-powered cleansing, deduplication and enrichment of master data.", m: "80%", ml: "less manual cleaning effort", to: "/case-study/ai-mdm-platform",
    svg: <svg viewBox="0 0 320 120" aria-hidden="true"><g fontFamily="Arial" fontSize="11" fontWeight="700"><g fill="#fff" stroke="#BFD3F7" strokeWidth="1.5"><rect x="10" y="12" width="120" height="24" rx="8" /><rect x="10" y="48" width="120" height="24" rx="8" /><rect x="10" y="84" width="120" height="24" rx="8" /></g><path d="M130 24C180 24 170 60 200 60M130 60H200M130 96C180 96 170 60 200 60" fill="none" stroke="#93B4EE" strokeWidth="2" /><rect x="200" y="36" width="110" height="48" rx="12" fill="#005BA1" /><text x="255" y="58" textAnchor="middle" fill="#fff">Golden record</text><text x="255" y="73" textAnchor="middle" fill="#BFD3F7" fontSize="9.5">cleansed · enriched</text><text x="20" y="28" fill="#0F172A">Supplier name, City</text><text x="20" y="64" fill="#0F172A">SUPPLIER NAME</text><text x="20" y="100" fill="#0F172A">Supplier Name.</text></g></svg>,
  },
]

/* ---------- small hooks / pieces ---------- */

function useReveal(root) {
  useEffect(() => {
    const els = Array.from(root.current.querySelectorAll("[data-r]"))
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target) } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [root])
}

function HeroVideo() {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const c = navigator.connection || {}
    const lite = window.matchMedia("(max-width:959px)").matches || c.saveData || /(^|-)2g$/.test(c.effectiveType || "") || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (lite) return // phones / data-saver: poster only, never download the video
    const play = () => { const r = v.play(); if (r && r.catch) r.catch(() => {}) }
    v.src = `${A}/video/flairminds-banner-video-sharp.mp4`
    play()
    if (!("IntersectionObserver" in window)) return
    const io = new IntersectionObserver((es) => (es[0].isIntersecting ? play() : v.pause()), { threshold: 0.05 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return (
    <section className="banner" id="home" aria-labelledby="ban-h">
      <div className="bgv" aria-hidden="true" style={{ "--poster": `url(${A}/img/video-poster.jpg)` }}>
        <video ref={ref} poster={`${A}/img/video-poster.jpg`} disablePictureInPicture muted loop playsInline autoPlay preload="auto" tabIndex={-1} />
      </div>
      <h1 id="ban-h" className="vb-sr">FlairMinds: Engineering the Next Generation of Digital Transformation</h1>
    </section>
  )
}

function Industries() {
  const [on, setOn] = useState(0)
  const hoverOk = () => window.matchMedia("(hover:hover) and (min-width:961px)").matches
  return (
    <section id="industries" className="ind2" aria-labelledby="ind-h">
      <div className="container">
        <div className="sec-head" data-r>
          <p className="eyebrow">Industries</p>
          <h2 id="ind-h">Domain depth where complexity is highest.</h2>
          <p className="lead">Hover or tap a sector to see how we help.</p>
        </div>
        <div className="irow" data-r>
          {INDUSTRIES.map((x, i) => (
            <article key={x.t} className={"ix" + (on === i ? " on" : "")} tabIndex={0} style={{ "--t": x.c }}
              onMouseEnter={() => hoverOk() && setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}>
              <span className="ix-no">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="ix-title">{x.t}</h3>
              <div className="ix-body">
                <div className="ix-art"><img src={`${A}/img/${x.img}`} alt={x.alt} loading="lazy" /></div>
                <div className="ix-txt">
                  <p>{x.p}</p>
                  <ul>{x.l.map((s) => <li key={s}>{s}</li>)}</ul>
                  {x.rel.length > 0 && (
                    <div className="ix-rel"><small>Related work</small>
                      <div>{x.rel.map(([n, to]) => <Link key={n} className="ix-chip" to={to}>{n}</Link>)}</div>
                    </div>
                  )}
                  <Link className="link-arrow" to="/contact">Discuss a project in this sector <span aria-hidden="true">→</span></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Flow() {
  const [cur, setCur] = useState(0)
  const [started, setStarted] = useState(false)
  const box = useRef(null)
  const timer = useRef(null)
  const auto = () => { clearInterval(timer.current); timer.current = setInterval(() => setCur((c) => (c + 1) % FLOW.length), 3200) }
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { setStarted(true); io.disconnect() } }, { threshold: 0.4 })
    io.observe(box.current)
    return () => io.disconnect()
  }, [])
  useEffect(() => { if (started) auto(); return () => clearInterval(timer.current) }, [started])
  const go = (i) => { setCur(i); if (started) auto() }
  return (
    <div className="flow" ref={box} data-r>
      <div className="fl-track"><i style={{ width: `${(cur / (FLOW.length - 1)) * 100}%` }} /></div>
      <ol className="fl-steps">
        {FLOW.map(({ n, ic }, i) => (
          <li key={n} className={"fl-s" + (i === cur ? " on" : "") + (i < cur ? " done" : "")} tabIndex={0}
            onClick={() => go(i)} onMouseEnter={() => go(i)} onFocus={() => go(i)}>
            <span className="fl-ic"><Icon>{ic}</Icon></span>
            <span className="fl-n">{String(i + 1).padStart(2, "0")}</span>
            <b>{n}</b>
          </li>
        ))}
      </ol>
      <div className="fl-lw">
        <svg className="fl-loop" viewBox="0 0 1000 56" preserveAspectRatio="none" aria-hidden="true">
          <path d="M917 2 V30 Q917 50 897 50 H103 Q83 50 83 30 V10" fill="none" stroke="#93B4EE" strokeWidth="2" strokeDasharray="6 7" vectorEffect="non-scaling-stroke" />
          <path d="M76 16 L83 4 L90 16" fill="none" stroke="#93B4EE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="fl-chip">Operational feedback loop</span>
      </div>
      <p className="fl-cap" aria-live="polite"><b>{FLOW[cur].n}</b> · {FLOW[cur].d}</p>
    </div>
  )
}

const ClientTrack = ({ hidden }) => (
  <ul className="marq-track" aria-hidden={hidden || undefined}>
    {CLIENTS.map(([n, src]) => <li key={n}><img src={src} alt={hidden ? "" : n} height="52" /></li>)}
  </ul>
)

const TechTrack = ({ row, hidden }) => (
  <ul className="tmq-track" aria-hidden={hidden || undefined}>
    {row.map(([n, f]) => <li key={n} data-name={n}><img src={`${A}/img/${f}.svg`} alt={hidden ? "" : n} height="44" /></li>)}
  </ul>
)

/* ---------- page ---------- */

const Home = () => {
  const root = useRef(null)
  useReveal(root)
  return (
    <div className="fmhome" ref={root}>
      <BookingModal />
      <HeroVideo />

      <section className="logos" aria-label="Trusted by">
        <div className="container"><p className="logos-h">Trusted by businesses building what&apos;s next.</p></div>
        <div className="marq" tabIndex={0} aria-label="Client logos"><ClientTrack /><ClientTrack hidden /></div>
      </section>

      <div className="stats">
        <div className="container">
          <ul className="stats-in" aria-label="FlairMinds at a glance">
            {STATS.map(([b, s]) => <li className="stat" key={s}><b>{b}</b><span>{s}</span></li>)}
          </ul>
        </div>
      </div>

      <section id="about" aria-labelledby="about-h">
        <div className="container">
          <div className="sec-head" data-r>
            <p className="eyebrow">Why FlairMinds</p>
            <h2 id="about-h">One team from first workshop to production.</h2>
            <p className="lead">FlairMinds Software drives digital transformation through scalable, efficient and resilient IT solutions. We prioritise performance, reliability and a faster path to market, so what we build fits your operations.</p>
          </div>
          <div className="why">
            {WHY.map((w, i) => (
              <article className="card" data-r key={w.t} style={{ "--d": `${i * 0.06}s` }}>
                <div className={"ico" + (w.g ? " g" : "")}><Icon>{w.i}</Icon></div>
                <h3>{w.t}</h3><p>{w.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="alt" aria-labelledby="svc-h">
        <div className="container">
          <div className="sec-head" data-r>
            <p className="eyebrow">Services</p>
            <h2 id="svc-h">Technology Solutions Built Around Your Business</h2>
            <p className="lead">From custom software to intelligent automation, we engineer solutions that help businesses move forward.</p>
          </div>
          <div className="sv-grid">
            {SERVICES.map((s, i) => (
              <article className="sv" data-r key={s.t} style={{ "--d": `${(i % 3) * 0.05}s` }}>
                <div className="sv-h"><span className="sv-ico"><Icon>{s.i}</Icon></span><h3>{s.t}</h3></div>
                <ul>{s.l.map((x) => <li key={x}>{x}</li>)}</ul>
                <Link className="sv-link" to={s.to} aria-label={`Explore ${s.t}`}>Explore <span aria-hidden="true">→</span></Link>
              </article>
            ))}
            <article className="sv sv-gcc" data-r>
              <div className="gcc-l">
                <div className="sv-h">
                  <span className="sv-ico"><Icon><path d="M3 21h18M5 21V7l7-4 7 4v14" /><path d="M9 21v-5h6v5M9 10h.01M12 10h.01M15 10h.01M9 13h.01M12 13h.01M15 13h.01" /></Icon></span>
                  <h3>Global Capability Centres (GCC)</h3><span className="gcc-tag">New</span>
                </div>
                <p>Set up and scale your own offshore centre in India, with the team, technology and governance in place from day one.</p>
              </div>
              <ul><li>GCC strategy, setup and operations</li><li>Dedicated engineering, data and AI teams</li><li>Build-Operate-Transfer and enablement models</li></ul>
              <Link className="sv-link" to="/gcc-offering" aria-label="Explore Global Capability Centres">Explore GCC <span aria-hidden="true">→</span></Link>
            </article>
          </div>
        </div>
      </section>

      <Industries />

      <section id="case-studies" className="alt" aria-labelledby="cs-h">
        <div className="container">
          <div className="sec-head" data-r>
            <p className="eyebrow">Case studies</p>
            <h2 id="cs-h">Real Projects. Meaningful Impact.</h2>
          </div>
          <div className="cs-grid">
            {CASES.map((c, i) => (
              <article className="cs" data-r key={c.t} style={{ "--d": `${i * 0.07}s` }}>
                <div className="cs-vis">{c.svg}</div>
                <div className="cs-b">
                  <p className="cs-cat">{c.cat}</p><h3>{c.t}</h3><p className="cs-d">{c.d}</p>
                  <div className="cs-m"><b>{c.m}</b><span>{c.ml}</span></div>
                  <Link className="cs-link" to={c.to} aria-label={`View case study: ${c.t}`}>View case study <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
          <div className="cs-all"><Link className="btn btn-navy" to="/case-study">Explore All Case Studies <span aria-hidden="true">→</span></Link></div>
        </div>
      </section>

      <section id="technologies" className="dark" aria-labelledby="tech-h">
        <div className="container">
          <div className="sec-head" data-r>
            <p className="eyebrow">Technologies</p>
            <h2 id="tech-h">The stack behind the work.</h2>
            <p className="lead">Modern AI, cloud and delivery tooling, chosen for the problem rather than the trend.</p>
          </div>
          <div className="tmq" aria-label="Technologies we work with">
            {TECH_ROWS.map((row, i) => (
              <div key={i} className={"tmq-row" + (i ? " rev" : "")} tabIndex={0}><TechTrack row={row} /><TechTrack row={row} hidden /></div>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" aria-labelledby="ap-h">
        <div className="container">
          <div className="sec-head" data-r>
            <p className="eyebrow">Our approach</p>
            <h2 id="ap-h">From the problem to production, and beyond.</h2>
            <p className="lead">A problem-first process with operational feedback loops at every stage.</p>
          </div>
          <Flow />
        </div>
      </section>

      <section id="insights" className="alt" aria-labelledby="in-h">
        <div className="container">
          <div className="sec-head" data-r>
            <p className="eyebrow">Insights</p>
            <h2 id="in-h">Ideas, tools and demos from our engineers.</h2>
            <p className="lead">Follow our latest technical articles and try the AI tools we have built.</p>
          </div>
          <div className="ins-grid">
            <Link className="ins2 ia" data-r to="/blogs">
              <div className="ins-vis" aria-hidden="true"><div className="mk-art"><i className="mk-bar" /><i className="mk-l w1" /><i className="mk-l w2" /><i className="mk-l w3" /></div></div>
              <div className="ins-b"><small>Blog</small><h3>Technical articles &amp; industry insights</h3><p>Read the latest thinking from our engineers on AI, cloud and software delivery.</p><span className="link-arrow">Read the blog <span aria-hidden="true">→</span></span></div>
            </Link>
            <Link className="ins2 ib" data-r style={{ "--d": ".05s" }} to="/store">
              <div className="ins-vis" aria-hidden="true"><div className="mk-tools"><i /><i /><i /><i /><i /><i /></div><em className="ins-badge">20+ tools</em></div>
              <div className="ins-b"><small>Solutions</small><h3>20+ enterprise-ready AI tools</h3><p>Try demos and explore features of the solutions we have built.</p>
                <span className="link-arrow">Explore solutions <span aria-hidden="true">→</span></span></div>
            </Link>
            <a className="ins2 li" data-r style={{ "--d": ".1s" }} href="https://www.linkedin.com/company/flairmindssoftware/" target="_blank" rel="noopener noreferrer">
              <div className="ins-vis so-cover so-li" aria-hidden="true"><div className="so-logo"><svg viewBox="0 0 24 24" width="40" height="40"><rect width="24" height="24" rx="4.2" fill="#0A66C2" /><path fill="#fff" d="M5.1 9.3h2.9V19H5.1zM6.55 4.7a1.68 1.68 0 1 1 0 3.36 1.68 1.68 0 0 1 0-3.36zM9.8 9.3h2.78v1.33h.04c.39-.73 1.33-1.5 2.74-1.5 2.93 0 3.47 1.93 3.47 4.44V19h-2.9v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.59V19H9.8z" /></svg><b>LinkedIn</b></div></div>
              <div className="ins-b"><small>LinkedIn</small><h3>FlairMinds on LinkedIn</h3><p>Company updates, engineering insights and what our team is building.</p><span className="link-arrow">Follow on LinkedIn <span aria-hidden="true">→</span></span></div>
            </a>
            <a className="ins2 ig" data-r style={{ "--d": ".15s" }} href="https://www.instagram.com/flairmindstech" target="_blank" rel="noopener noreferrer">
              <div className="ins-vis so-cover so-ig" aria-hidden="true"><div className="so-logo"><svg viewBox="0 0 24 24" width="40" height="40"><defs><radialGradient id="fmIgG" cx="30%" cy="107%" r="150%"><stop offset="0" stopColor="#FED576" /><stop offset=".26" stopColor="#F47133" /><stop offset=".61" stopColor="#BC3081" /><stop offset="1" stopColor="#4C63D2" /></radialGradient></defs><rect width="24" height="24" rx="6.2" fill="url(#fmIgG)" /><rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#fff" strokeWidth="1.7" /><circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" strokeWidth="1.7" /><circle cx="16.1" cy="7.9" r="1.05" fill="#fff" /></svg><b>Instagram</b></div></div>
              <div className="ins-b"><small>Instagram</small><h3>FlairMinds on Instagram</h3><p>A look at life at FlairMinds, our team and our events.</p><span className="link-arrow">Follow on Instagram <span aria-hidden="true">→</span></span></div>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
