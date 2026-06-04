import { useState, useEffect, useRef, useCallback } from 'react';
import ThreeScene from './ThreeBackground';
import Laptop3D from './Laptop3D';
import './App.css';

/* ── DATA ── */
const SERVICES = [
  {
    n:'01', title:'AI Automation', icon:'◈',
    tag:'Artificial Intelligence',
    desc:'Deploy autonomous AI pipelines that handle lead qualification, follow-up sequences, and operational workflows — without adding headcount.',
    features:['AI lead scoring & routing','Automated email/SMS sequences','GPT-powered chatbots & intake bots','CRM auto-population & tagging','Workflow triggers & smart escalations','Reporting dashboards & alerts'],
  },
  {
    n:'02', title:'Sales Funnels', icon:'◉',
    tag:'Revenue Engineering',
    desc:'End-to-end conversion ecosystems engineered on behavioral psychology and data — from first click to closed deal.',
    features:['High-converting landing page design','Multi-step VSL & webinar funnels','Upsell / downsell / order bump flows','A/B split testing & CRO audits','Retargeting funnel architecture','Funnel analytics & attribution'],
  },
  {
    n:'03', title:'SEO / AEO / GEO', icon:'◎',
    tag:'Visibility Intelligence',
    desc:'Capture demand across every channel — Google, AI-generated answers, and geo-local markets — with a unified organic strategy.',
    features:['Technical SEO audits & fixes','Content strategy & keyword mapping','AI Engine Optimization (AEO/SGE)','Google Business Profile optimization','Local citation building & GEO','Monthly rank tracking & reporting'],
  },
  {
    n:'04', title:'CRM & Systems', icon:'⬡',
    tag:'Operational Architecture',
    desc:'Implement CRMs and operational systems that your team actually uses — accelerating deal velocity and eliminating revenue leakage.',
    features:['GoHighLevel / HubSpot setup','Pipeline design & deal-stage mapping','Lead source tracking & tagging','Automated follow-up sequences','Sales team onboarding & SOPs','System integrations & Zapier flows'],
  },
  {
    n:'05', title:'Websites', icon:'◆',
    tag:'Digital Infrastructure',
    desc:'Performance-first websites engineered to convert — built on modern frameworks, optimized for Core Web Vitals and search rankings.',
    features:['Custom design & development','Mobile-first responsive builds','Page speed & Core Web Vitals (90+)','On-page SEO baked in','CRO-optimized layout & copy','Analytics, heatmaps & goal tracking'],
  },
  {
    n:'06', title:'Growth Strategy', icon:'◇',
    tag:'Revenue Operations',
    desc:'A data-driven growth framework that aligns your marketing, sales, and operations into a single compounding engine.',
    features:['Full-funnel revenue audit','ICP & positioning refinement','Channel strategy & budget allocation','KPI dashboards & reporting cadence','Quarterly OKR planning sessions','Direct access to senior strategists'],
  },
];

const STATS = [
  { val:'$247M+', label:'Revenue Generated' },
  { val:'3.8M+',  label:'Leads Delivered' },
  { val:'8.7%',   label:'Avg. Conv. Lift' },
  { val:'91%',    label:'Retention Rate' },
];

const PROCESS = [
  { n:'01', title:'Discover',   desc:'Deep audit of your business, market, and data.' },
  { n:'02', title:'Strategize', desc:'Custom roadmap and system architecture for your model.' },
  { n:'03', title:'Build',      desc:'Ship the systems and campaigns that drive results.' },
  { n:'04', title:'Scale',      desc:'Continuous optimisation compounding over time.' },
];

const SERVICE_SYSTEM = [
  {
    title: 'Diagnose the bottleneck',
    copy: 'We audit your website, funnel, CRM, automation, attribution, and search visibility to find where revenue is leaking.',
  },
  {
    title: 'Build the growth system',
    copy: 'Gemfield connects the pages, forms, sales pipelines, AI workflows, follow-ups, dashboards, and content engine into one operating flow.',
  },
  {
    title: 'Optimize every handoff',
    copy: 'After launch, we watch conversion points, lead quality, response time, and pipeline movement so the system keeps compounding.',
  },
];

const ABOUT_PILLARS = [
  {
    title: 'Strategy first',
    copy: 'Every build starts with positioning, offer clarity, channel priorities, and a measurable revenue roadmap.',
  },
  {
    title: 'Systems over one-off tasks',
    copy: 'We do not just deliver isolated pages or automations. We build the operating system that makes your team faster.',
  },
  {
    title: 'Operator-grade execution',
    copy: 'The work is designed for founders and teams that need practical implementation, clean reporting, and fewer moving parts.',
  },
];

const DELIVERY_LAYERS = [
  { label:'Strategy', value:'ICP, offer, funnel map, KPI plan' },
  { label:'Build', value:'Websites, CRM, automations, dashboards' },
  { label:'Visibility', value:'SEO, AEO, GEO, content systems' },
  { label:'Conversion', value:'Funnels, CRO, lead routing, follow-up' },
];

const INCLUDED = [
  'Growth audit and opportunity map',
  'Implementation roadmap with priorities',
  'CRM and automation architecture',
  'Conversion-focused website or funnel recommendations',
  'Reporting dashboard and KPI cadence',
  'Launch support and optimization guidance',
];

const SOP_TIERS = [
  { tier:'Tier 1', range:'Base', features:'Business pages, lead capture, review proof' },
  { tier:'Tier 2', range:'$97-$147/mo', features:'Local SEO structure and booking flow' },
  { tier:'Tier 3', range:'$147-$197/mo', features:'CRM routing, reviews, analytics dashboard' },
  { tier:'Tier 4', range:'$497/mo', features:'Part-time manager support' },
  { tier:'Tier 5', range:'Custom', features:'Dedicated manager and custom API work' },
];

const SOP_FEATURES = [
  { name:'Standard pages', detail:'Home, About, Services, Contact, FAQ/Testimonials with SEO titles and link QA.' },
  { name:'Lead capture', detail:'Validated forms, alerts, CRM handoff, autoresponder, urgency and service tagging.' },
  { name:'Review proof', detail:'Approved reviews, proof blocks, static fallback, and schema-ready trust sections.' },
  { name:'Local SEO', detail:'Verified NAP, service areas, location pages, metadata, schema, and map embeds.' },
  { name:'Booking flow', detail:'Scheduler embed, durations, buffers, confirmations, reminders, and mobile QA.' },
  { name:'CRM routing', detail:'Field mapping, stages, tags, notifications, pipeline rules, and test submissions.' },
  { name:'Review automation', detail:'Post-service email/SMS requests, feedback path, review funnel, weekly reporting.' },
  { name:'Analytics dashboard', detail:'GA4/GTM events, Search Console, CRM reporting, and Looker Studio views.' },
  { name:'Manager support', detail:'Weekly check-ins, content updates, lead follow-up oversight, and reporting.' },
  { name:'Dedicated manager', detail:'90-day roadmap, operating cadence, stakeholder map, governance, and reports.' },
  { name:'Custom API', detail:'Architecture review, data-flow mapping, security approval, and testing plan.' },
];

const PRICING = [
  {
    name: 'Foundation Sprint',
    price: '$2,500',
    period: 'one-time',
    tag: 'Best for: Early-stage or validating businesses',
    color: '#0066ff',
    desc: 'Get your foundation right. We audit, fix, and build the core systems you need to start generating consistent revenue.',
    features: [
      'Full website & funnel audit',
      '1 landing page or funnel build',
      'Basic SEO setup & on-page fixes',
      'CRM setup (GoHighLevel or HubSpot)',
      'Lead capture & email automation',
      '30-day post-launch support',
    ],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Growth System',
    price: '$4,500',
    period: 'one-time',
    tag: 'Best for: Growing businesses ($500K–$5M revenue)',
    color: '#0088ff',
    desc: 'A complete growth infrastructure build — funnels, automation, SEO, and CRM working together as one machine.',
    features: [
      'Everything in Foundation',
      'Full sales funnel (3–5 steps)',
      'AI lead qualification bot',
      'SEO strategy + 4 content pieces',
      'Multi-channel automation sequences',
      'Analytics & attribution dashboard',
      '60-day post-launch support',
    ],
    cta: 'Most Popular',
    highlight: true,
  },
  {
    name: 'Revenue Conversion',
    price: '$7,500',
    period: 'one-time',
    tag: 'Best for: Scaling businesses ($1M–$20M revenue)',
    color: '#5500ff',
    desc: 'Our flagship build. Complete revenue system overhaul — from positioning to pipeline to post-sale automation.',
    features: [
      'Everything in Growth System',
      'Full website redesign & development',
      'Advanced AI automation workflows',
      'SEO + AEO + GEO strategy',
      'Revenue operations (RevOps) design',
      'Paid traffic funnel architecture',
      'Quarterly strategy session included',
      '90-day post-launch support',
    ],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Enterprise Partner',
    price: 'Custom',
    period: 'retainer',
    tag: 'Best for: Enterprise or high-growth companies',
    color: '#7700ff',
    desc: 'Ongoing strategic partnership with Gemfield as your embedded growth team — strategy, execution, and optimization every month.',
    features: [
      'Dedicated senior strategist',
      'Monthly execution sprints',
      'Unlimited strategy calls',
      'AI system management & updates',
      'Priority builds & implementations',
      'Board-level reporting & insights',
      'Full RevOps ownership',
    ],
    cta: 'Book a Call',
    highlight: false,
  },
];

const GAPS = ['Weak website conversion','Not enough leads','Slow follow-up','Poor local visibility','No attribution','Manual bottlenecks'];
const PKGS = ['Foundation Sprint','Growth System Overhaul','Revenue Conversion & Automation','Custom Enterprise'];

/* ── LOGO ── */
const Logo = ({ size=32 }) => (
  <svg viewBox="0 0 48 48" width={size} height={size} fill="none">
    <defs><linearGradient id="lgg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#0066ff"/><stop offset="100%" stopColor="#7700ff"/></linearGradient></defs>
    <polygon points="24,2 46,14 46,34 24,46 2,34 2,14" stroke="url(#lgg)" strokeWidth="2"/>
    <polygon points="24,12 37,19 37,29 24,36 11,29 11,19" fill="url(#lgg)" opacity="0.2"/>
    <polygon points="24,18 31,22 31,26 24,30 17,26 17,22" fill="url(#lgg)" opacity="0.7"/>
    <circle cx="24" cy="24" r="2" fill="#00aaff"/>
  </svg>
);

/* ── MAGNETIC BUTTON ── */
const MagBtn = ({ children, className, onClick, disabled }) => {
  const r = useRef(null);
  const mv = e => { if(!r.current) return; const rect=r.current.getBoundingClientRect(); r.current.style.transform=`translate(${(e.clientX-rect.left-rect.width/2)*.3}px,${(e.clientY-rect.top-rect.height/2)*.3}px)`; };
  const ml = () => { if(r.current) r.current.style.transform='translate(0,0)'; };
  return <button ref={r} className={className} onClick={onClick} disabled={disabled} onMouseMove={mv} onMouseLeave={ml}>{children}</button>;
};

/* ── TILT CARD ── */
const TiltCard = ({ children, className, onClick, strength=16 }) => {
  const r = useRef(null);
  const mv = useCallback(e => {
    if(!r.current) return;
    const rect = r.current.getBoundingClientRect();
    const rx = ((e.clientY-rect.top)/rect.height - 0.5) * strength;
    const ry = -((e.clientX-rect.left)/rect.width - 0.5) * strength;
    r.current.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.03,1.03,1.03)`;
  },[strength]);
  const ml = useCallback(()=>{ if(r.current) r.current.style.transform='perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)'; },[]);
  return <div ref={r} className={className} onMouseMove={mv} onMouseLeave={ml} onClick={onClick} style={{transition:'transform .3s cubic-bezier(.2,.8,.2,1)',transformStyle:'preserve-3d'}}>{children}</div>;
};

/* ── 3D SERVICE CAROUSEL ── */
const ServiceCarousel3D = ({ services, onOpen }) => {
  const [active,setActive] = useState(0);
  const [drag,setDrag] = useState(0);
  const [paused,setPaused] = useState(false);
  const startX = useRef(null);
  const step = 360 / services.length;
  const current = services[active];

  const go = useCallback(delta=>{
    setActive(i=>(i + delta + services.length) % services.length);
  },[services.length]);

  useEffect(()=>{
    if(paused) return undefined;
    const id = setInterval(()=>go(1), 4200);
    return ()=>clearInterval(id);
  },[go,paused]);

  const beginDrag = e => {
    if(e.target.closest?.('.svc-3d-controls')) return;
    startX.current = e.clientX;
    setPaused(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const moveDrag = e => {
    if(startX.current === null) return;
    setDrag(e.clientX - startX.current);
  };
  const endDrag = () => {
    if(startX.current !== null && Math.abs(drag) > 44) go(drag < 0 ? 1 : -1);
    startX.current = null;
    setDrag(0);
    setPaused(false);
  };
  const onKeys = e => {
    if(e.key === 'ArrowRight'){ e.preventDefault(); go(1); }
    if(e.key === 'ArrowLeft'){ e.preventDefault(); go(-1); }
  };
  const stopControlDrag = e => {
    e.stopPropagation();
  };
  const controlGo = (e, delta) => {
    e.preventDefault();
    e.stopPropagation();
    go(delta);
  };

  return (
    <div className="svc-3d-showcase" data-r>
      <div
        className="svc-3d-stage"
        tabIndex={0}
        aria-label="Interactive 3D services carousel"
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onPointerEnter={()=>setPaused(true)}
        onFocus={()=>setPaused(true)}
        onBlur={()=>setPaused(false)}
        onKeyDown={onKeys}
      >
        <div className="svc-stage-grid"/>
        <div className="svc-core">
          <span>{String(active + 1).padStart(2,'0')}</span>
          <b>{current.title}</b>
        </div>
        <div className="svc-3d-ring">
          {services.map((s,i)=>{
            const angle = i * step + (-active * step) + drag / 7;
            return (
              <button
                type="button"
                key={s.title}
                className={`svc-orbit-card${i===active?' on':''}`}
                style={{
                  '--card-angle': `${angle}deg`,
                  '--face-angle': `${-angle}deg`,
                  '--pulse': `${i * .12}s`,
                }}
                onClick={()=>setActive(i)}
              >
                <span className="svc-orbit-n">{s.n}</span>
                <span className="svc-orbit-tag">{s.tag}</span>
                <span className="svc-orbit-icon">{s.icon}</span>
                <strong>{s.title}</strong>
                <em>{s.desc}</em>
                <span className="svc-mini-feats">
                  {s.features.slice(0,3).map(f=><i key={f}>{f}</i>)}
                </span>
              </button>
            );
          })}
        </div>
        <div className="svc-3d-controls">
          <button type="button" aria-label="Previous service" onPointerDown={stopControlDrag} onPointerUp={stopControlDrag} onClick={e=>controlGo(e,-1)} data-h>&lt;</button>
          <button type="button" aria-label="Next service" onPointerDown={stopControlDrag} onPointerUp={stopControlDrag} onClick={e=>controlGo(e,1)} data-h>&gt;</button>
        </div>
      </div>

      <div className="svc-live-panel">
        <span className="s-tag">Interactive Service Layer</span>
        <h3>{current.title}</h3>
        <p>{current.desc}</p>
        <div className="svc-active-meta">
          <div><span>System</span><b>{current.tag}</b></div>
          <div><span>Motion</span><b>3D orbit</b></div>
        </div>
        <ul className="svc-feature-cloud">
          {current.features.map((f,i)=>(
            <li key={f} style={{'--float-delay': `${i * .08}s`}}><span>{String(i + 1).padStart(2,'0')}</span>{f}</li>
          ))}
        </ul>
        <div className="svc-live-actions">
          <MagBtn className="btn-p" onClick={onOpen}>Build This System →</MagBtn>
          <div className="svc-live-hint">Live stack view</div>
        </div>
      </div>
    </div>
  );
};

/* ── CURSOR ── */
const Cursor = () => {
  const dot=useRef(null), ring=useRef(null);
  const pos=useRef({x:-200,y:-200}), lag=useRef({x:-200,y:-200}), hov=useRef(false);
  useEffect(()=>{
    const onM=e=>{pos.current={x:e.clientX,y:e.clientY}};
    const onO=e=>{hov.current=!!e.target.closest('button,a,[data-h]')};
    window.addEventListener('mousemove',onM);
    window.addEventListener('mouseover',onO);
    let raf;
    const tick=()=>{
      lag.current.x+=(pos.current.x-lag.current.x)*.09;
      lag.current.y+=(pos.current.y-lag.current.y)*.09;
      if(dot.current) dot.current.style.transform=`translate(${pos.current.x}px,${pos.current.y}px)`;
      if(ring.current){ ring.current.style.transform=`translate(${lag.current.x}px,${lag.current.y}px)`; ring.current.className=`cur-ring${hov.current?' big':''}`; }
      raf=requestAnimationFrame(tick);
    };
    tick();
    return()=>{window.removeEventListener('mousemove',onM);window.removeEventListener('mouseover',onO);cancelAnimationFrame(raf);};
  },[]);
  return <><div ref={dot} className="cur-dot"/><div ref={ring} className="cur-ring"/></>;
};

/* ── SCROLL REVEAL ── */
const useReveal = () => {
  useEffect(()=>{
    const els=document.querySelectorAll('[data-r]');
    const io=new IntersectionObserver(en=>en.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target);}}),{threshold:0.08});
    els.forEach(el=>io.observe(el));
    return()=>io.disconnect();
  },[]);
};

/* ── MODAL ── */
const Modal = ({ open, onClose }) => {
  const [step,setStep]=useState(1);
  const [done,setDone]=useState(false);
  const [form,setForm]=useState({biz:'',name:'',email:'',phone:'',url:'',gaps:[],pkg:'',notes:''});
  if(!open) return null;
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const tog=g=>set('gaps',form.gaps.includes(g)?form.gaps.filter(x=>x!==g):[...form.gaps,g]);
  const ok=step===1?form.biz&&form.name&&form.email:step===2?form.gaps.length>0:true;
  if(done) return(
    <div className="modal-bg" onClick={onClose}>
      <div className="modal-box" onClick={e=>e.stopPropagation()}>
        <div className="m-success">
          <div className="m-check">✓</div>
          <h2>Profile Queued</h2>
          <p>Our specialists will reach out within 24 hours.</p>
          <div className="m-meta"><span><b>Business:</b> {form.biz}</span><span><b>Gaps:</b> {form.gaps.join(', ')}</span></div>
          <MagBtn className="btn-p full mt-5" onClick={onClose}>Close →</MagBtn>
        </div>
      </div>
    </div>
  );
  return(
    <div className="modal-bg" onClick={onClose}>
      <div className="modal-box" onClick={e=>e.stopPropagation()}>
        <button className="m-close" onClick={onClose}>✕</button>
        <div className="m-tag">Step {step} / 3</div>
        <h2 className="m-title">Growth Intake</h2>
        <p className="m-sub">Help us understand your operations.</p>
        <div className="m-prog">{[1,2,3].map(s=><div key={s} className={`m-dot${step>=s?' on':''}`}/>)}</div>
        {step===1&&<div className="m-fields">
          <div className="fld"><label>Business *</label><input value={form.biz} onChange={e=>set('biz',e.target.value)} placeholder="Acme Corp"/></div>
          <div className="fld"><label>Your Name *</label><input value={form.name} onChange={e=>set('name',e.target.value)} placeholder="John Doe"/></div>
          <div className="fld"><label>Email *</label><input type="email" value={form.email} onChange={e=>set('email',e.target.value)} placeholder="john@acme.com"/></div>
          <div className="fld-row">
            <div className="fld"><label>Phone</label><input type="tel" value={form.phone} onChange={e=>set('phone',e.target.value)} placeholder="(555)..."/></div>
            <div className="fld"><label>Website</label><input type="url" value={form.url} onChange={e=>set('url',e.target.value)} placeholder="https://..."/></div>
          </div>
        </div>}
        {step===2&&<div className="m-fields">
          <label className="lbl-lg">Select operational gaps *</label>
          <div className="gaps-g">{GAPS.map(g=><button key={g} type="button" className={`gchip${form.gaps.includes(g)?' on':''}`} onClick={()=>tog(g)}><span className="gd"/>{g}</button>)}</div>
        </div>}
        {step===3&&<div className="m-fields">
          <div className="fld"><label>Package</label><select value={form.pkg} onChange={e=>set('pkg',e.target.value)}><option value="">Undecided / Custom</option>{PKGS.map(p=><option key={p}>{p}</option>)}</select></div>
          <div className="fld"><label>Additional Context</label><textarea rows={4} value={form.notes} onChange={e=>set('notes',e.target.value)} placeholder="Describe your team, stack, or blockers..."/></div>
        </div>}
        <div className="m-acts">
          {step>1?<MagBtn className="btn-g" onClick={()=>setStep(s=>s-1)}>← Back</MagBtn>:<span/>}
          {step<3?<MagBtn className="btn-p" disabled={!ok} onClick={()=>setStep(s=>s+1)}>Continue →</MagBtn>
            :<MagBtn className="btn-p" disabled={!ok} onClick={()=>setDone(true)}>Book Strategy Call ✓</MagBtn>}
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════
   MAIN APP
══════════════════════════════════════ */
export default function App() {
  const [modal,setModal]=useState(false);
  const [menu,setMenu]=useState(false);
  const [solid,setSolid]=useState(false);
  useReveal();

  useEffect(()=>{
    const fn=()=>setSolid(window.scrollY>60);
    window.addEventListener('scroll',fn);
    return()=>window.removeEventListener('scroll',fn);
  },[]);

  const open=()=>setModal(true);

  return(
    <div className="site">
      <ThreeScene/>
      <Cursor/>
      <Modal open={modal} onClose={()=>setModal(false)}/>

      {/* ── NAV ── */}
      <nav className={`nav${solid?' solid':''}`}>
        <a href="#" className="nav-logo" data-h>
          <Logo/><div className="nav-nm">GEMFIELD<em>CONSULTING</em></div>
        </a>
        <div className="nav-lks">
          {['Services','Pricing','Process','About','Insights'].map(n=>(
            <a key={n} href={`#${n.toLowerCase()}`} className="nl" data-h>{n}</a>
          ))}
        </div>
        <div className="nav-r">
          <MagBtn className="btn-p btn-sm" onClick={open}>Book a Call</MagBtn>
          <button className="hbg" onClick={()=>setMenu(!menu)} aria-label="menu">
            <span className={menu?'x':''}/><span className={menu?'x':''}/>
          </button>
        </div>
        {menu&&<div className="mob-mn">
          {['Services','Process','About','Insights'].map(n=>(
            <a key={n} href={`#${n.toLowerCase()}`} className="mm-l" onClick={()=>setMenu(false)}>{n}</a>
          ))}
          <MagBtn className="btn-p full" onClick={()=>{open();setMenu(false);}}>Book a Call</MagBtn>
        </div>}
      </nav>

      {/* ══════════════════════════════
          HERO — Full Viewport
      ══════════════════════════════ */}
      <section className="hero" id="hero">
        <div className="hero-inner">
          <div className="hero-l">
            <div className="h-badge" data-r>
              <span className="h-dot"/>Growth · Automation · Leverage
            </div>
            <h1 className="h1" data-r>
              Strategy<br/>
              that <span className="glow-txt">scales.</span>
            </h1>
            <p className="h-p" data-r>
              Gemfield Consulting engineers predictable growth — AI automation,
              high-converting funnels, and data-driven systems that compound over time.
            </p>
            <div className="h-acts" data-r>
              <MagBtn className="btn-p btn-lg" onClick={open}>Book Strategy Call →</MagBtn>
              <a href="#services" className="btn-g btn-lg" data-h>Explore Services</a>
            </div>
            <div className="h-proof" data-r>
              <div className="av-row">
                {[1,5,9,12].map(i=><img key={i} src={`https://i.pravatar.cc/36?img=${i}`} alt="" className="av"/>)}
              </div>
              <div className="p-txt"><div className="stars">★★★★★</div><span>Trusted by 120+ founders</span></div>
            </div>
          </div>

          {/* Right: 3D Laptop */}
          <div className="hero-r">
            <Laptop3D />
          </div>
        </div>

        <div className="scroll-ind">
          <div className="sc-line"/><span>Scroll to explore</span>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div className="ticker">
        <div className="tk-track">
          {[...Array(2)].flatMap(()=>['AI Automation','Sales Funnels','SEO · AEO · GEO','CRM Systems','Websites','Growth Strategy']).map((t,i)=>(
            <span key={i} className="tk-item">{t} <em>·</em></span>
          ))}
        </div>
      </div>

      {/* ── SERVICES ── */}
      <section className="section" id="services">
        <div className="container">
          <div className="s-head" data-r>
            <span className="s-tag">What We Do</span>
            <h2 className="s-h2">End-to-end growth<br/>consulting for operators</h2>
            <p className="s-sub wide">Gemfield helps growth-stage teams replace scattered tools, slow follow-up, weak conversion paths, and unclear reporting with one connected revenue system.</p>
          </div>
          <ServiceCarousel3D services={SERVICES} onOpen={open}/>
          <div className="srv-g">
            {SERVICES.map((s,i)=>(
              <TiltCard key={i} className="srv-card" onClick={open}>
                <div className="sc-top">
                  <div className="sc-n">{s.n}</div>
                  <div className="sc-tag">{s.tag}</div>
                </div>
                <div className="sc-ico">{s.icon}</div>
                <h3 className="sc-t">{s.title}</h3>
                <p className="sc-d">{s.desc}</p>
                <ul className="sc-feats">
                  {s.features.map((f,j)=>(
                    <li key={j}><span className="feat-dot">◈</span>{f}</li>
                  ))}
                </ul>
                <div className="sc-cta" onClick={open}>Get Started <span>→</span></div>
                <div className="sc-shine"/>
              </TiltCard>
            ))}
          </div>
          <div className="service-system" data-r>
            <div className="svc-intro">
              <span className="s-tag">Service System</span>
              <h3>From messy growth stack to one clear operating system.</h3>
              <p>We combine strategy, implementation, and optimization so your marketing creates demand, your sales process captures it, and your team can see what is working.</p>
            </div>
            <div className="svc-steps">
              {SERVICE_SYSTEM.map((item,i)=>(
                <div className="svc-step" key={item.title}>
                  <span>{String(i + 1).padStart(2,'0')}</span>
                  <h4>{item.title}</h4>
                  <p>{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="delivery-strip" data-r>
            {DELIVERY_LAYERS.map(item=>(
              <div className="delivery-item" key={item.label}>
                <span>{item.label}</span>
                <p>{item.value}</p>
              </div>
            ))}
          </div>
          <div className="sop-matrix" data-r>
            <div className="sop-head">
              <div>
                <span className="s-tag">From SOP curated.docx</span>
                <h3>Website feature integration matrix</h3>
              </div>
              <p>The SOP defines 11 implementation lanes across five tiers, from foundational pages to custom API integrations. We use it to keep each website, funnel, CRM handoff, automation, and report accountable.</p>
            </div>
            <div className="sop-tiers">
              {SOP_TIERS.map(item=>(
                <div className="sop-tier" key={item.tier}>
                  <b>{item.tier}</b>
                  <span>{item.range}</span>
                  <p>{item.features}</p>
                </div>
              ))}
            </div>
            <div className="sop-features">
              {SOP_FEATURES.map(item=>(
                <div className="sop-feature" key={item.name}>
                  <b>{item.name}</b>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="section" id="about">
        <div className="container">
          <div className="s-head" data-r>
            <span className="s-tag">What Is Gemfield?</span>
            <h2 className="s-h2">A growth systems partner<br/>for teams ready to scale</h2>
            <p className="s-sub wide">Gemfield Consulting is a strategy and implementation partner for companies that want cleaner acquisition, faster sales follow-up, stronger search visibility, and automated operations without adding unnecessary complexity.</p>
          </div>
          <div className="about-grid" data-r>
            <div className="about-copy">
              <h3>We engineer the connective tissue between marketing, sales, and operations.</h3>
              <p>Most companies do not have a single growth problem. They have disconnected pages, unclear offers, manual follow-up, weak attribution, and tools that never became a system.</p>
              <p>Gemfield designs and builds the system around the business model: who you sell to, how leads enter, how they convert, how the team follows up, and how leadership sees performance.</p>
            </div>
            <div className="about-pillars">
              {ABOUT_PILLARS.map(item=>(
                <div className="about-pillar" key={item.title}>
                  <h4>{item.title}</h4>
                  <p>{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="stats-g">
            {STATS.map((s,i)=>(
              <TiltCard key={i} className="stat-card" strength={8}>
                <div className="st-val">{s.val}</div>
                <div className="st-l">{s.label}</div>
                <div className="st-glow"/>
              </TiltCard>
            ))}
          </div>
          <div className="about-proof" data-r>
            <div>
              <span>Built for</span>
              <p>Founders, consultants, agencies, local service brands, B2B teams, and operators with revenue goals but messy execution.</p>
            </div>
            <div>
              <span>What changes</span>
              <p>Clearer offers, faster follow-up, better tracking, stronger conversion paths, and less manual work for the team.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="section" id="process">
        <div className="container">
          <div className="s-head" data-r>
            <span className="s-tag">Our Process</span>
            <h2 className="s-h2">A proven framework<br/>for predictable growth</h2>
            <p className="s-sub wide">Each engagement moves from clarity to implementation to compounding improvement, so the work does not stop at a pretty launch.</p>
          </div>
          <div className="proc-g">
            {PROCESS.map((p,i)=>(
              <TiltCard key={i} className="proc-card" strength={10}>
                <span className="pc-n">{p.n}</span>
                <h3 className="pc-t">{p.title}</h3>
                <p className="pc-d">{p.desc}</p>
                {i<PROCESS.length-1&&<div className="pc-arr">→</div>}
              </TiltCard>
            ))}
          </div>
          <div className="process-note" data-r>
            <div><b>Week 1:</b> Audit, data review, offer and funnel diagnosis.</div>
            <div><b>Build:</b> Pages, forms, CRM routing, booking, SEO structure, and automation paths.</div>
            <div><b>QA:</b> Mobile links, metadata, event tracking, reminders, test leads, and handoff rules.</div>
            <div><b>Ongoing:</b> Review capture, dashboards, weekly reports, optimization, and SOP updates.</div>
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="section" id="pricing">
        <div className="container">
          <div className="s-head" data-r>
            <span className="s-tag">Pricing</span>
            <h2 className="s-h2">Transparent packages.<br/>No hidden fees.</h2>
            <p className="s-sub">Pick the package that fits your stage. Not sure? Book a call — we'll tell you exactly what you need.</p>
          </div>
          <div className="price-g">
            {PRICING.map((p,i)=>(
              <TiltCard key={i} className={`price-card${p.highlight?' highlight':''}`} strength={10}>
                {p.highlight&&<div className="price-badge">Most Popular</div>}
                <div className="price-glow" style={{background:p.color}}/>
                <div className="pr-tag">{p.tag}</div>
                <div className="pr-name">{p.name}</div>
                <div className="pr-price">
                  <span className="pr-amt">{p.price}</span>
                  <span className="pr-period">/{p.period}</span>
                </div>
                <p className="pr-desc">{p.desc}</p>
                <div className="pr-divider"/>
                <ul className="pr-feats">
                  {p.features.map((f,j)=>(
                    <li key={j}><span className="pr-check" style={{color:p.color}}>✓</span>{f}</li>
                  ))}
                </ul>
                <MagBtn
                  className={`pr-cta${p.highlight?' btn-p':' btn-g'}`}
                  onClick={open}
                >{p.cta} →</MagBtn>
              </TiltCard>
            ))}
          </div>
          <div className="price-note" data-r>
            All packages include a free 30-minute discovery call · No contracts · Cancel or pause anytime
          </div>
          <div className="included-grid" data-r>
            <div className="included-head">
              <span className="s-tag">Included</span>
              <h3>Every package is built around clarity, implementation, and measurable next steps.</h3>
            </div>
            <ul>
              {INCLUDED.map(item=><li key={item}><span>+</span>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section cta-sec" id="insights">
        <div className="container">
          <TiltCard className="cta-card" strength={6}>
            <div className="cta-glow1"/><div className="cta-glow2"/>
            <Logo size={52}/>
            <h2 className="cta-h2">Ready to build your<br/><span className="glow-txt">growth engine?</span></h2>
            <p className="cta-p">We only partner with companies we can genuinely move the needle for. Let's find out if that's you.</p>
            <MagBtn className="btn-p btn-xl" onClick={open}>Book a Free Strategy Call →</MagBtn>
            <div className="cta-note">No cost. No commitment. Pure clarity.</div>
          </TiltCard>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="container ft-inner">
          <div className="ft-brand"><Logo size={28}/><div><div className="ft-nm">GEMFIELD CONSULTING</div><div className="ft-tg">Growth. Automation. Leverage.</div></div></div>
          <div className="ft-lks">{['Services','Process','About','Insights'].map(n=><a key={n} href={`#${n.toLowerCase()}`} className="fl" data-h>{n}</a>)}</div>
          <div className="ft-r"><MagBtn className="btn-p btn-sm" onClick={open}>Book a Call</MagBtn><div className="ft-cp">© 2025 Gemfield Consulting</div></div>
        </div>
      </footer>
    </div>
  );
}
