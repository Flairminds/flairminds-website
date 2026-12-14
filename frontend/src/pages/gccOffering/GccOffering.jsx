import { useEffect, useRef, useState } from "react";
import Seo from "../../components/seo/Seo";
import HeroRobot from "./HeroRobot";
import omShared from "../../assets/gcc/om-shared-services.svg?raw";
import omGbs from "../../assets/gcc/om-gbs.svg?raw";
import omCoe from "../../assets/gcc/om-coe.svg?raw";
import omSbp from "../../assets/gcc/om-sbp.svg?raw";
import tBranding from "../../assets/gcc/talent-branding.svg?raw";
import tRecruitment from "../../assets/gcc/talent-recruitment.svg?raw";
import tCompensation from "../../assets/gcc/talent-compensation.svg?raw";
import tLearning from "../../assets/gcc/talent-learning.svg?raw";
import tEngagement from "../../assets/gcc/talent-engagement.svg?raw";
import tEvp from "../../assets/gcc/talent-evp.svg?raw";
import imgSc from "../../assets/gcc/industry-supply-chain.jpg";
import imgHc from "../../assets/gcc/industry-healthcare.jpg";
import imgBf from "../../assets/gcc/industry-bfsi.jpg";
import mdStrategic from "../../assets/gcc/model-strategic-consulting.jpg";
import mdBot from "../../assets/gcc/model-bot.jpg";
import mdCaptive from "../../assets/gcc/model-virtual-captive.jpg";
import mdManaged from "../../assets/gcc/model-managed-services.jpg";
import { sendGccEmail, initEmailJS } from "../../services/emailService";
import s from "./GccOffering.module.css";

const Svg = ({ children }) => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const WHY = [
  ["Strategic Advisory", "Shape the GCC vision and operating model, aligned to enterprise-wide goals.", <Svg key="i1"><path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" /></Svg>],
  ["Location & Talent Intelligence", "Location assessments, talent availability and workforce benchmarking.", <Svg key="i2"><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></Svg>],
  ["Digital & Innovation Consulting", "AI, cloud and automation to build a future-ready GCC.", <Svg key="i3"><rect x="7" y="7" width="10" height="10" rx="2" /><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" /></Svg>],
];

const FUNCTIONS = [
  { t: "IT & Engineering", d: "Technology development, product engineering, and IT operations.", c: ["Python", "Java", "React", "Azure", "AWS", "Kubernetes"], o: ["Product & application engineering", "Cloud migration & modernisation", "DevOps & CI/CD automation", "IT infrastructure & service operations", "Quality engineering & test automation"], r: "Systems Architect · Cloud Architect · Web Developer · Quality Executive", wide: true },
  { t: "Finance & Accounting", d: "Financial planning, reporting, accounting, and shared services.", c: ["ERP platforms", "Power BI", "RPA", "Document AI"], o: ["Accounts payable & receivable", "General ledger & period close", "Financial planning & budgeting", "Reporting & statutory compliance", "Intelligent invoice processing"], r: "Finance Analyst · Accounting Lead · FP&A Analyst" },
  { t: "Human Resources", d: "HR operations, talent management, and people services.", c: ["HRMS platforms", "Workflow automation", "HR chatbots", "Power BI"], o: ["HR operations & helpdesk", "Payroll & benefits administration", "Onboarding & talent management", "Learning & development", "People analytics"], r: "HR Operations Lead · Payroll Specialist · People Analyst" },
  { t: "Data Analytics & Business Intelligence", d: "Data engineering, advanced analytics, and business intelligence.", c: ["Spark", "Azure ML", "PyTorch", "Power BI"], o: ["Data engineering & pipelines", "Advanced analytics & machine learning", "Predictive analysis", "Dashboards & business intelligence", "NLP and computer vision solutions"], r: "Data Scientist · Data Analyst · Data Engineer" },
  { t: "Customer Support & Experience", d: "Customer service, technical support, and experience management.", c: ["CRM platforms", "Conversational AI", "NLP", "Service desk"], o: ["Omnichannel customer service", "Technical support (L1 to L3)", "Experience management", "AI chatbots & voice assistants", "Knowledge management"], r: "Support Lead · Technical Support Engineer · CX Analyst" },
  { t: "Research & Development", d: "Product innovation, research, and technology development.", c: ["Python", "PyTorch", "Transformers", "Cloud GPUs"], o: ["Product innovation & prototyping", "Applied AI research", "Proof-of-concept labs", "Technology evaluation", "Product development acceleration"], r: "Research Engineer · Applied Scientist · Innovation Lead" },
  { t: "Recruitment & Talent Solutions", d: "Strategic talent acquisition, workforce planning, and recruitment services.", c: ["ATS platforms", "AI resume matching", "Assessment tools", "Hiring analytics"], o: ["Strategic talent acquisition", "Workforce planning", "Sourcing & screening", "Onboarding & ramp-up", "Employer branding"], r: "Talent Acquisition Partner · Recruiter · Workforce Planner" },
];

const INDUSTRIES = {
  sc: { label: "Supply Chain", ia: "#2563EB", it: "#EEF4FF", intro: "Planning, execution and visibility capabilities a GCC can run for supply chain organisations.", items: ["Demand Planning", "Production Planning", "Inventory Planning", "AI Copilot", "Scenario Simulation", "Transport Planning", "Carrier Allocation", "WhatsApp Integration", "Live Shipment Tracking", "Exception Management", "ERP Integration", "Real-Time Data Sync", "Risk Detection", "Service Level Management", "Analytics Dashboard"] },
  hc: { label: "Healthcare", ia: "#059669", it: "#E8F8F1", intro: "Clinical, revenue-cycle and operational capabilities for providers and payers.", items: ["Clinical Decision Support", "EHR & Lab Integration", "Clinical Documentation", "Medical Coding", "Pharmacy Records", "Patient Registration", "Eligibility Verification", "Claims Validation", "Denial Prediction", "Payer Adjudication", "Revenue Cycle Management", "Fraud Detection", "Patient Flow", "Bed & Resource Planning", "Early Risk Detection"] },
  bf: { label: "BFSI", ia: "#4F46E5", it: "#EEF0FF", intro: "Capital markets, risk and customer capabilities for banks, insurers and financial institutions.", items: ["Investment Banking", "Capital Markets", "Asset Management", "Wealth Management", "Portfolio Management", "Trade Lifecycle Management", "Securities Processing", "Treasury Management", "Risk Management", "Regulatory Compliance", "Financial Reporting", "Performance Attribution", "Customer Analytics", "Payments", "Liquidity Management", "Investment Risk Analysis"] },
};

const IND_IMG = {
  sc: { src: imgSc, alt: "Containers and trucks at a logistics yard" },
  hc: { src: imgHc, alt: "Healthcare professionals at work" },
  bf: { src: imgBf, alt: "Banking and financial services" },
};
const MODEL_BG = [
  { src: mdStrategic, pos: "center 30%" },
  { src: mdBot, pos: "center" },
  { src: mdCaptive, pos: "center 35%" },
  { src: mdManaged, pos: "center" },
];

const MODELS = [
  { t: "Strategic Consulting", tag: "Define the vision. Build the roadmap. Establish the foundation.", d: "End-to-end strategic advisory to help organizations evaluate, design and plan their GCC journey with clarity and confidence.", i: ["GCC Strategy & Roadmap Development", "Operating Model & Governance Design", "Location Assessment & Talent Benchmarking", "Digital Transformation & Innovation Consulting"] },
  { t: "Build-Operate-Transfer (BOT)", tag: "Launch with confidence. Scale with expertise. Transition with control.", d: "A comprehensive GCC establishment model where FlairMinds manages the setup and operations, enabling organizations to build a fully functional centre and transition it to an in-house operating model when ready.", i: ["Capital-Efficient Setup Options", "End-to-End Operational Establishment", "Talent Acquisition & Workforce Development", "Operational Management & Scalable Frameworks", "Structured Transition to Client Ownership"] },
  { t: "Virtual Captive", tag: "Your dedicated team. Your operational control. Our execution expertise.", d: "A flexible model that enables organizations to build dedicated offshore teams under their direct supervision, while FlairMinds manages essential operational and administrative requirements.", i: ["Transparent Cost-Plus Commercial Model", "Dedicated Teams Under Client Control", "HR, Payroll & Administrative Management", "Flexible Workforce Scaling", "Operational Support & Governance"] },
  { t: "Managed Services", tag: "Optimize operations. Accelerate innovation. Scale seamlessly.", d: "Reliable, scalable management of IT and business operations, combining domain expertise, technology and continuous improvement to deliver operational excellence.", i: ["IT Infrastructure & Operations Management", "Application Management & Support", "Security Operations & Monitoring (SOC)", "AI-Enabled Monitoring & Automation", "Continuous Service Improvement", "24/7 Operational Support"] },
];

const TALENT = [
  ["Attract", "Branding Strategy", "An employer brand and Employee Value Proposition that position the GCC as a destination for engineering and domain talent.", "#2563EB", "#EAF1FF", tBranding],
  ["Hire", "Recruitment Strategy", "Role-mapped hiring plans, sourcing channels and a forecasted resource ramp-up aligned to the services moving into the GCC.", "#4F46E5", "#ECEEFF", tRecruitment],
  ["Reward", "Compensation & Benefits", "Market-benchmarked pay structures and benefits, designed with statutory law applicability in mind.", "#059669", "#E3F9EF", tCompensation],
  ["Grow", "Learning & Development", "Onboarding, skill roadmaps and continuous upskilling across technology and domain.", "#2563EB", "#EAF1FF", tLearning],
  ["Retain", "Employee Engagement & Retention", "Engagement programmes, career paths, recognition and an alumni network that keep talent growing with the GCC.", "#4F46E5", "#ECEEFF", tEngagement],
  ["Core", "Employee Value Proposition", "The common thread: what the GCC offers people, expressed consistently across brand, hiring, rewards, learning and engagement.", "#059669", "#E3F9EF", tEvp],
];

const PORTFOLIO = [
  ["Current-state service catalogue", "Inventory of the GCC's services, applications and products.", "Service inventory"],
  ["Service maturity assessment", "Operational and capability maturity, scored per service.", "Maturity scorecard"],
  ["Benchmarking", "Comparison with industry peers and leading GCCs.", "Peer benchmark report"],
  ["Gap analysis", "Gaps in skills, processes, technology and governance.", "Prioritised gap register"],
  ["Opportunity assessment", "Services to transition to, or expand within, the GCC.", "Transition shortlist"],
  ["Future-state service portfolio", "Recommended services and capabilities for the GCC.", "Target service portfolio"],
  ["Transformation roadmap", "Prioritised initiatives with timelines and expected benefits.", "Phased roadmap"],
];

const OPERATING = [
  ["SS", "Shared Services Model", "Standardised, high-volume processes consolidated in one centre that serves multiple business units, for efficiency and consistency.", omShared],
  ["GBS", "Global Business Services (GBS) Model", "Integrated end-to-end functions under common governance, process ownership and technology across geographies.", omGbs],
  ["CoE", "Centre of Excellence (CoE) Model", "Deep expertise in a domain such as AI, data or cloud, setting standards and reusable assets for the enterprise.", omCoe],
  ["SBP", "Strategic Business Partner Model", "A GCC embedded in business strategy, co-owning outcomes and innovation rather than only executing tasks.", omSbp],
];

const FAQS = [
  ["What is a Global Capability Centre (GCC)?", "A Global Capability Centre is an offshore or captive centre set up by an enterprise to run technology, data, engineering and business functions for its global operations, usually owned by the parent organisation."],
  ["Which GCC enablement models does FlairMinds offer?", "Strategic Consulting, Build-Operate-Transfer (BOT), Virtual Captive and Managed Services, so you can choose the level of investment and operational control that fits your business priorities."],
  ["What does FlairMinds offer for GCCs?", "FlairMinds enables multinational organizations to establish and scale GCCs in India through four enablement models: Strategic Consulting, Build-Operate-Transfer (BOT), Virtual Captive and Managed Services, backed by functional, technology and industry capabilities."],
  ["Which operating models do you cover?", "We assess and design Shared Services, Global Business Services (GBS), Centre of Excellence (CoE) and Strategic Business Partner models, then recommend the one that fits your goals."],
  ["Which industries does the GCC offering cover?", "Industry-specific offerings cover supply chain, healthcare and BFSI, each with its own capability map."],
];

const scrollTo = (id) => (e) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const Head = ({ kicker, title, children, id }) => (
  <div className={s.head}>
    <span className={s.kicker}>{kicker}</span>
    <h2 id={id}>{title}</h2>
    {children && <p>{children}</p>}
  </div>
);

const ModelsSlider = () => {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const n = MODELS.length;
  const go = (i) => setCur((i + n) % n);
  const user = (i) => { go(i); setPaused(true); };

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setInterval(() => setCur((c) => (c + 1) % n), 7000);
    return () => clearInterval(id);
  }, [paused, n]);

  return (
    <div onKeyDown={(e) => { if (e.key === "ArrowRight") user(cur + 1); if (e.key === "ArrowLeft") user(cur - 1); }}>
      <div className={s.mtabs} role="tablist" aria-label="GCC enablement models">
        {MODELS.map((m, i) => (
          <button key={m.t} role="tab" aria-selected={i === cur} className={`${s.mt} ${i === cur ? s.mtOn : ""}`} onClick={() => user(i)}>
            <b>{String(i + 1).padStart(2, "0")}</b><span>{m.t}</span>
          </button>
        ))}
      </div>
      <div className={s.mview}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) user(cur + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}>
        <div className={s.mtrack} style={{ transform: `translateX(-${cur * 100}%)` }}>
          {MODELS.map((m, i) => (
            <div className={s.ms} key={m.t} aria-hidden={i !== cur} style={{ "--bg": `url(${MODEL_BG[i].src})`, "--bp": MODEL_BG[i].pos }}>
              <div className={s.msl}>
                <span className={s.msNo}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{m.t}</h3>
                <p className={s.msTag}>{m.tag}</p>
                <p className={s.msD}>{m.d}</p>
              </div>
              <div className={s.msr}>
                <h4>What&apos;s included</h4>
                <ul>{m.i.map((x, k) => <li key={x}><span>{String(k + 1).padStart(2, "0")}</span>{x}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={s.mctl}>
        <button className={s.mar} aria-label="Previous model" onClick={() => user(cur - 1)}>←</button>
        <div className={s.dots}>{MODELS.map((m, i) => <i key={m.t} className={i === cur ? s.dOn : ""} onClick={() => user(i)} />)}</div>
        <button className={s.mar} aria-label="Next model" onClick={() => user(cur + 1)}>→</button>
      </div>
    </div>
  );
};

const GccOffering = () => {
  const [tab, setTab] = useState("sc");
  const [note, setNote] = useState({ text: "Opens your email app with the details filled in, addressed to sales@flairminds.com.", err: false, ok: false });
  const [sending, setSending] = useState(false);
  const ind = INDUSTRIES[tab];

  useEffect(() => { initEmailJS(); }, []);

  // Give every capability card the same closed height; an opened card grows on its own.
  const bentoRef = useRef(null);
  useEffect(() => {
    const el = bentoRef.current;
    if (!el) return undefined;
    const measure = () => {
      el.style.removeProperty("--bt-h");
      const closed = [...el.children].filter((c) => !c.querySelector("details[open]"));
      const h = Math.max(0, ...closed.map((c) => c.offsetHeight));
      if (h) el.style.setProperty("--bt-h", `${h}px`);
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    if (!d.get("name") || !/^\S+@\S+\.\S+$/.test(d.get("email") || "")) {
      setNote({ text: "Please add your name and a valid work email.", err: true, ok: false });
      return;
    }
    setSending(true);
    const res = await sendGccEmail({
      name: d.get("name"),
      email: d.get("email"),
      company: d.get("company"),
      industry: d.get("industry"),
      message: d.get("msg"),
    });
    setSending(false);
    if (res.success) {
      form.reset();
      setNote({ text: res.message, err: false, ok: true });
    } else {
      setNote({ text: res.message, err: true, ok: false });
    }
  };

  return (
    <div className={s.gcc}>
      <Seo
        title="GCC Enablement for Multinational Organizations | FlairMinds"
        description="FlairMinds enables multinational organizations to establish and scale world-class Global Capability Centers (GCCs) in India through strategic consulting, digital innovation and deep talent expertise."
        path="/gcc-offering"
      />

      <section className={s.hero}>
        <div className={`${s.wrap} ${s.heroGrid}`}>
          <div>
            <p className={s.eyebrow}><i />Build. Innovate. Scale.</p>
            <h1>GCC Enablement for Multinational Organizations <span className={s.accent}>Ready to Scale</span></h1>
            <p className={s.sub}>FlairMinds enables multinational organizations to establish and scale world-class Global Capability Centers (GCCs) in India. By bringing together strategic consulting, digital innovation and deep talent expertise, we help businesses build future-ready GCCs that drive operational excellence, business transformation and sustainable growth.</p>
            <div className={s.ctas}>
              <a href="#gcc-contact" onClick={scrollTo("gcc-contact")} className={`${s.btn} ${s.btnPrimary}`}>Talk to our GCC team</a>
              <a href="#gcc-capabilities" onClick={scrollTo("gcc-capabilities")} className={`${s.btn} ${s.btnGhost}`}>Explore capabilities</a>
            </div>
            <div className={s.stats}>
              {[["7", "Functional capabilities"], ["4", "Enablement models"], ["3", "Industry offerings"], ["3", "Advisory strengths"]].map(([n, l]) => (
                <div className={s.stat} key={l}><b>{n}</b><span>{l}</span></div>
              ))}
            </div>
          </div>
          <div className={s.vis}><HeroRobot /></div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="gcc-why">
        <div className={s.wrap}>
          <Head kicker="1 · Why FlairMinds" title="Why choose FlairMinds for your GCC strategy?" id="gcc-why">We combine strategic consulting expertise, local market intelligence and proven execution capabilities to de-risk your GCC expansion, accelerate market entry and maximise long-term business value in India.</Head>
          <div className={s.card3}>
            {WHY.map(([t, d, i], k) => (
              <article className={s.wcard} key={t}><span className={s.ic}>{i}</span><span className={s.no}>{`0${k + 1}`}</span><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.alt}`} id="gcc-capabilities" aria-labelledby="gcc-cap">
        <div className={s.wrap}>
          <Head kicker="2 · GCC capabilities" title="GCC capabilities, by function and by industry." id="gcc-cap">We help organizations establish and scale Centers of Excellence (CoEs) across critical business functions, creating integrated capabilities that support enterprise-wide growth and transformation.</Head>
          <div className={s.layers}>
            <a className={s.ly} href="#gcc-functions" onClick={scrollTo("gcc-functions")}><b>A</b><span><strong>Functions &amp; technology</strong>Seven functions, their offerings and tools</span></a>
            <i className={s.arrow}>→</i>
            <a className={s.ly} href="#gcc-industries" onClick={scrollTo("gcc-industries")}><b>B</b><span><strong>Industry capabilities</strong>Offerings for three industries</span></a>
          </div>
        </div>
      </section>

      <section className={s.section} id="gcc-functions" aria-labelledby="gcc-fn">
        <div className={s.wrap}>
          <Head kicker="GCC capabilities · A · Functions & technology" title="Seven functions your GCC can run, powered by technology." id="gcc-fn">Centers of Excellence across critical business functions. Open any card for its offerings and roles.</Head>
          <div className={s.bento} ref={bentoRef}>
            {FUNCTIONS.map((f, i) => (
              <article className={`${s.bt} ${f.wide ? s.btWide : ""}`} key={f.t}>
                <div className={s.btTop}><span className={s.btIc}>{i + 1}</span><span className={s.btN}>{`0${i + 1}`}</span></div>
                <h3>{f.t}</h3><p>{f.d}</p>
                <div className={s.chips}>{f.c.map((c) => <i key={c}>{c}</i>)}</div>
                <details className={s.more}>
                  <summary>Offerings &amp; roles</summary>
                  <ul>{f.o.map((o) => <li key={o}>{o}</li>)}</ul>
                  <p className={s.roles}><b>Roles</b>{f.r}</p>
                </details>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.alt}`} id="gcc-industries" aria-labelledby="gcc-ind">
        <div className={s.wrap}>
          <div className={s.indHead}>
            <div className={s.indLeft}>
              <Head kicker="GCC capabilities · B · Industries" title="Industry capabilities and offerings." id="gcc-ind">Pick an industry to see the domain capabilities your GCC can own.</Head>
              <div className={s.tabs} role="tablist">
                {Object.entries(INDUSTRIES).map(([k, v]) => (
                  <button key={k} role="tab" aria-selected={tab === k} className={`${s.tab} ${tab === k ? s.tabOn : ""}`} onClick={() => setTab(k)}>{v.label}</button>
                ))}
              </div>
            </div>
            <div className={s.indArt}>
              {Object.entries(IND_IMG).map(([k, im]) => (
                <div key={k} className={`${s.indVis} ${tab === k ? s.indOn : ""}`} aria-hidden={tab !== k}><img src={im.src} alt={im.alt} loading="lazy" /></div>
              ))}
            </div>
          </div>
          <div style={{ "--ia": ind.ia, "--it": ind.it }}>
            <p className={s.intro}><b>{ind.label}</b> — {ind.intro}</p>
            <div className={s.tiles}>{ind.items.map((x) => <div className={s.tile} key={x}><i>✦</i>{x}</div>)}</div>
          </div>
        </div>
      </section>

      <section className={s.section} id="gcc-models" aria-labelledby="gcc-m">
        <div className={s.wrap}>
          <Head kicker="3 · GCC enablement models" title="Our GCC enablement models." id="gcc-m">Flexible engagement models designed around your business priorities, investment strategy and desired level of operational control. Whether you are exploring your first GCC or expanding an established operation, FlairMinds provides the expertise and execution support to help you scale with confidence.</Head>
          <ModelsSlider />
        </div>
      </section>

      <section className={`${s.section} ${s.alt}`} id="gcc-talent" aria-labelledby="gcc-t">
        <div className={s.wrap}>
          <Head kicker="4 · GCC talent strategy" title="Attract, grow and keep the people who run your GCC." id="gcc-t">Five connected levers, held together by one Employee Value Proposition, turn a new centre into a talent destination.</Head>
          <div className={s.tgrid}>
            {TALENT.map(([tag, t, d, a, bg, ic]) => (
              <article className={s.tcard} key={t} style={{ "--a": a, "--t": bg }}>
                <div className={s.timg} dangerouslySetInnerHTML={{ __html: ic }} />
                <div className={s.tbody}><span className={s.ttag}>{tag}</span><h3>{t}</h3><p>{d}</p></div>
              </article>
            ))}
          </div>
          <p className={s.tflow}>Brand <i>→</i> Recruit <i>→</i> Reward <i>→</i> Grow <i>→</i> Engage &amp; retain</p>
        </div>
      </section>

      <section className={s.section} id="gcc-portfolio" aria-labelledby="gcc-p">
        <div className={s.wrap}>
          <Head kicker="5 · Service portfolio analysis" title="From today's service catalogue to a prioritised roadmap." id="gcc-p">A seven-step analysis that shows what your GCC runs today, where it should go, and in what order.</Head>
          <div className={s.spgrid}>
            {PORTFOLIO.map(([t, d, o], i) => (
              <article className={`${s.sp} ${i < 4 ? s.sp3 : s.sp4}`} key={t}>
                <span className={s.spN}>{i + 1}</span>
                <div><h3>{t}</h3><p>{d}</p><em>Output · {o}</em></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.dark}`} id="gcc-operating" aria-labelledby="gcc-o">
        <div className={s.wrap}>
          <Head kicker="6 · Operating model" title="Choose the model that fits your GCC's ambition." id="gcc-o">We compare the options against your goals, then define who owns what.</Head>
          <div className={s.flow}>
            <span>Assess as-is model</span><span className={s.arrow}>→</span><span>Compare models</span><span className={s.arrow}>→</span><span>Define responsibilities</span><span className={s.arrow}>→</span><span>Recommend</span>
          </div>
          <div className={s.omGrid}>
            {OPERATING.map(([k, t, d, ill]) => <div className={s.om} key={k}><div className={s.omIll} role="img" aria-label={t} dangerouslySetInnerHTML={{ __html: ill }} /><b>{t}</b><span>{d}</span></div>)}
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.faqSec}`} id="gcc-faq"aria-labelledby="gcc-f">
        <div className={s.wrap}>
          <Head kicker="Questions" title="GCC services: frequently asked questions." id="gcc-f" />
          <div className={s.faqList}>
            {FAQS.map(([q, a]) => <details className={s.faq} key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <section className={s.contact} id="gcc-contact" aria-labelledby="gcc-c">
        <div className={`${s.wrap} ${s.cgrid}`}>
          <div>
            <h2 id="gcc-c">Ready to Build Your GCC in India?</h2>
            <p>Partner with FlairMinds to turn your GCC vision into a scalable, innovation-led business capability.</p>
            <p className={s.closer}>Let&apos;s Build Your Next Global Growth Engine.</p>
            <ol className={s.engage}>
              {[["Discovery & assessment", "Understand your services, talent needs and current operating model."], ["Analysis & comparison", "Compare options for portfolio, operating model and talent."], ["Recommendation report", "A clear, prioritised plan you can take to your leadership."]].map(([t, d], i) => (
                <li key={t}><b>{i + 1}</b><span><strong>{t}</strong>{d}</span></li>
              ))}
            </ol>
          </div>
          <form className={s.form} onSubmit={submit} noValidate>
            <h3>Start a conversation</h3>
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Work email<input name="email" type="email" autoComplete="email" required /></label>
            <label>Company<input name="company" autoComplete="organization" /></label>
            <label>Industry<select name="industry"><option>Supply Chain</option><option>Healthcare</option><option>BFSI</option><option>Other</option></select></label>
            <label>What would you like to achieve?<textarea name="msg" rows="3" /></label>
            <button className={`${s.btn} ${s.btnPrimary}`} type="submit" disabled={sending}>{sending ? "Sending…" : "Send enquiry"}</button>
            <p className={`${s.note} ${note.ok ? s.noteOk : ""}`} role="status" style={note.err ? { color: "#B91C1C" } : undefined}>{note.text}</p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default GccOffering;
