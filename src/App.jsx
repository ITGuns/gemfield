import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useSpring } from 'framer-motion';
import { ArrowRight, Star, Check, X } from 'lucide-react';
import './App.css';

// ==========================================
// BUSINESS DATA
// ==========================================
const ALL_SERVICES = [
  { id: '01', title: 'Standard Business Pages', desc: 'Core website architecture including Home, About, Contact, and dedicated Service pages built for conversion.' },
  { id: '02', title: 'Lead Capture Forms', desc: 'High-converting form structures designed to maximize lead volume and qualify prospects instantly.' },
  { id: '03', title: 'Review & Proof Sections', desc: 'Strategic placement of testimonials, case studies, and trust signals to build immediate credibility.' },
  { id: '04', title: 'Local SEO Structure', desc: 'Advanced on-page SEO and service-area architectures to dominate local search and map packs.' },
  { id: '05', title: 'Booking & Appointment Flow', desc: 'Frictionless scheduling integrations that turn website visitors straight into booked calendar appointments.' },
  { id: '06', title: 'CRM Lead Routing', desc: 'Automated data pipelines that push new leads directly into your CRM with zero manual entry.' },
  { id: '07', title: 'Review Capture Automation', desc: 'Automated post-service workflows that consistently generate 5-star Google reviews on autopilot.' },
  { id: '08', title: 'Analytics Dashboard', desc: 'Custom reporting dashboards tracking your most important KPIs, acquisition costs, and pipeline value.' },
  { id: '09', title: 'Fractional Manager Support', desc: 'Part-time expert growth management to oversee systems, optimize campaigns, and direct strategy.' },
  { id: '10', title: 'Dedicated Manager', desc: 'A full-time, embedded growth partner exclusively focused on scaling your operational revenue.' },
  { id: '11', title: 'Custom API Integrations', desc: 'Bespoke technical connections between legacy systems, modern SaaS, and custom data workflows.' }
];

const ROADMAP_STEPS = [
  { title: 'Discover & Diagnose', desc: 'We analyze your business, market, and data to uncover the highest leverage opportunities.' },
  { title: 'Strategize & Plan', desc: 'We design a custom growth strategy, roadmap, and system architecture tailored to you.' },
  { title: 'Build & Implement', desc: 'We build, integrate, and launch the systems and campaigns that drive results.' },
  { title: 'Optimize & Scale', desc: 'We test, measure, and optimize continuously to compound growth over time.' }
];

const PACKAGE_TIERS = [
  {
    id: 'foundation',
    name: 'Foundation Sprint',
    desc: 'Fix broken basics, weak tracking, and establish a clear roadmap.',
    popular: false,
    includes: ['Growth audit & gap assessment', 'Unified analytics setup', 'Critical website fixes', 'Local directory cleanup']
  },
  {
    id: 'growth',
    name: 'Growth System Buildout',
    desc: 'For businesses ready to generate and convert more leads across the journey.',
    popular: true,
    includes: ['Full website optimization', 'Lead capture overhaul', 'Advanced Local SEO', 'Automated review acquisition']
  },
  {
    id: 'revenue',
    name: 'Revenue Conversion',
    desc: 'Stop losing leads to slow follow-up or poor sales processes.',
    popular: false,
    includes: ['Full CRM installation', 'Speed-to-lead sequence', 'Proposal nudge automation', 'Pipeline dashboards']
  }
];

const SERVICE_PRICING = [
  {
    tier: 'Tier 1',
    price: 'Base / Included',
    title: 'Core Website Foundation',
    features: 'Standard Business Pages, Lead Capture Form, Review Proof Section'
  },
  {
    tier: 'Tier 2',
    price: '$97-$147/mo',
    title: 'Local Conversion Layer',
    features: 'All Tier 1 features + Local SEO Structure, Booking/Appointment Flow'
  },
  {
    tier: 'Tier 3',
    price: '$147-$197/mo',
    title: 'Automation & Reporting',
    features: 'All Tier 2 features + CRM/Lead Routing, Review Capture Automation, Analytics Dashboard'
  },
  {
    tier: 'Tier 4',
    price: '$497/mo',
    title: 'Managed Growth Support',
    features: 'All Tier 3 features + Part-Time Manager Support'
  },
  {
    tier: 'Tier 5',
    price: 'Custom',
    title: 'Dedicated Growth Infrastructure',
    features: 'All features + Dedicated Manager, Custom Integration/API'
  }
];

const DISCOVERY_GAPS = [
  'Weak website conversion',
  'Not enough qualified leads',
  'Slow follow-up',
  'Poor local visibility',
  'No tracking or reporting',
  'Manual admin bottlenecks'
];

const DISCOVERY_PACKAGES = [
  'Foundation Sprint',
  'Growth System Buildout',
  'Revenue Conversion',
  'Custom Plan'
];

const DISCOVERY_TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM'
];

// ==========================================
// COMPONENTS
// ==========================================
const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 15) + 5;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(onComplete, 800);
      }
      setProgress(current);
    }, 150);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div className="preloader" exit={{ y: "-100%", transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } }}>
      <div className="loader-counter" data-count={progress.toString().padStart(3, '0')} style={{ '--progress': `${progress}%` }}>
        {progress.toString().padStart(3, '0')}
      </div>
      <div className="loader-bar">
        <div className="loader-progress" style={{ '--progress': `${progress}%` }} />
      </div>
    </motion.div>
  );
};

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    const handleMouseOver = (e) => {
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('.magnetic-target')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div className={`custom-cursor ${isHovering ? 'hovering' : ''}`} animate={{ x: mousePosition.x, y: mousePosition.y }} transition={{ type: "tween", ease: "backOut", duration: 0.1 }} />
      <motion.div className={`cursor-follower ${isHovering ? 'hovering' : ''}`} animate={{ x: mousePosition.x, y: mousePosition.y }} transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }} />
    </>
  );
};

const MagneticButton = ({ children, className, onClick, style }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.3, y: middleY * 0.3 });
  };
  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.button ref={ref} className={`magnetic-target ${className || ''}`} onMouseMove={handleMouse} onMouseLeave={reset} onClick={onClick} style={style} animate={{ x: position.x, y: position.y }} transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}>
      {children}
    </motion.button>
  );
};

const SplitText = ({ text }) => (
  <span style={{ display: 'inline-block', overflow: 'hidden' }}>
    <motion.span initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.2 }} style={{ display: 'inline-block' }}>
      {text}
    </motion.span>
  </span>
);

const CSSGem = () => (
  <div className="css-3d-gem-container">
    <div className="css-3d-gem">
      <div className="gem-face top-front" />
      <div className="gem-face top-right" />
      <div className="gem-face top-back" />
      <div className="gem-face top-left" />
      <div className="gem-face bottom-front" />
      <div className="gem-face bottom-right" />
      <div className="gem-face bottom-back" />
      <div className="gem-face bottom-left" />
    </div>
  </div>
);

// ==========================================
// VIEWS
// ==========================================
const HomeView = ({ handleAuditClick }) => (
  <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
    <section className="hero">
      <CSSGem />
      <div className="hero-title-container">
        <h1 className="hero-title text-gradient"><SplitText text="SYSTEMS" /></h1>
      </div>
      <div className="hero-title-container">
        <h1 className="hero-title text-gradient-primary"><SplitText text="THAT DELIVER." /></h1>
      </div>
      <motion.p className="hero-subtitle" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8 }}>
        We build scalable, predictable growth engines powered by advanced data systems and AI automation.
      </motion.p>
      <MagneticButton className="magnetic-btn" onClick={handleAuditClick}>
        Book Audit <ArrowRight size={16} style={{ marginLeft: '8px' }} />
      </MagneticButton>
    </section>

    <div className="section-marquee">
      <motion.div className="marquee-content" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
        {[...Array(4)].map((_, i) => (
          <div key={i} className="marquee-item">
            <span>ACQUISITION</span> <Star size={40} />
            <span>CONVERSION</span> <Star size={40} />
            <span>OPERATIONS</span> <Star size={40} />
          </div>
        ))}
      </motion.div>
    </div>

    <section className="content-section" style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)' }}>
      <div className="section-header">
        <span className="section-sub">OUR PROCESS</span>
        <h2 className="section-title text-gradient">Predictable Framework</h2>
      </div>
      <div className="roadmap-list">
        {ROADMAP_STEPS.map((step, idx) => (
          <motion.div key={idx} className="roadmap-item" initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6, delay: idx * 0.1 }}>
            <div className="roadmap-num">0{idx + 1}</div>
            <div className="roadmap-content">
              <h3 className="text-gradient-primary">{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>

    <section className="content-section">
      <div className="section-header">
        <span className="section-sub">SYSTEM ARCHITECTURE</span>
        <h2 className="section-title text-gradient">Growth Tiers</h2>
      </div>
      <div className="packages-grid">
        {PACKAGE_TIERS.map((pkg, idx) => (
          <motion.div key={pkg.id} className={`package-card magnetic-target ${pkg.popular ? 'popular' : ''}`} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, delay: idx * 0.1 }}>
            <h3 className="package-title text-gradient-primary">{pkg.name}</h3>
            <p className="package-desc">{pkg.desc}</p>
            <ul className="package-includes">
              {pkg.includes.map((inc, i) => (
                <li key={i}><Check size={18} /> {inc}</li>
              ))}
            </ul>
            <MagneticButton className="magnetic-btn" style={{ position: 'relative', bottom: 'auto', right: 'auto', alignSelf: 'flex-start', width: 'auto', height: 'auto', padding: '1rem 2rem', borderRadius: '30px' }} onClick={handleAuditClick}>
              Select Tier
            </MagneticButton>
          </motion.div>
        ))}
      </div>
    </section>
  </motion.div>
);

const ServiceCard = ({ feature, index, mousePos }) => {
  const cardRef = useRef(null);
  
  // Track scroll progress relative to this specific card
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"]
  });

  // Scale down and fade as we scroll past it, creating a 3D depth effect
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <motion.div 
      ref={cardRef}
      className="awwwards-card service-sticky-card magnetic-target"
      initial={{ opacity: 0, y: 150 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      style={{ 
        '--mouse-x': mousePos.x, 
        '--mouse-y': mousePos.y,
        scale,
        opacity,
        top: '15vh',
        zIndex: index,
      }}
    >
      <div className="awwwards-card-content service-card-split">
        <div className="service-card-left">
          <span className="card-num huge-num">{feature.id}</span>
        </div>
        <div className="service-card-right">
          <h3 className="text-gradient-primary">{feature.title}</h3>
          <p>{feature.desc}</p>
        </div>
      </div>
    </motion.div>
  );
};

const ServicesView = ({ mousePos, handleAuditClick }) => {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacityBg = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <motion.div key="services" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} style={{ background: 'var(--bg)' }}>
      {/* Huge Services Hero */}
      <section className="hero" style={{ height: '70vh', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <motion.div style={{ y: yBg, opacity: opacityBg, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h1 className="hero-title text-gradient" style={{ fontSize: 'clamp(3.5rem, 12vw, 15rem)', marginLeft: 0 }}>
            <SplitText text="CAPABILITIES" />
          </h1>
          <motion.p 
            className="hero-subtitle" 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
            style={{ margin: '2rem auto 0', fontSize: 'clamp(1rem, 2vw, 1.5rem)' }}
          >
            A unified suite of growth systems engineered for scale.
          </motion.p>
        </motion.div>
      </section>

      <section className="content-section" style={{ paddingTop: 0 }}>
        <div className="services-stack-container">
          {ALL_SERVICES.map((feature, idx) => (
            <ServiceCard key={feature.id} feature={feature} index={idx} mousePos={mousePos} />
          ))}
        </div>
      </section>

      <section className="content-section services-pricing-section">
        <div className="section-header services-pricing-header">
          <span className="section-sub">SERVICE PRICING</span>
          <h2 className="section-title text-gradient">Website Feature Tiers</h2>
          <p>
            Start with the essentials, then add local visibility, booking, automation, reporting, and management support as the system matures.
          </p>
        </div>

        <div className="pricing-tier-grid">
          {SERVICE_PRICING.map((item, idx) => (
            <motion.div
              key={item.tier}
              className={`pricing-tier-card magnetic-target ${idx === 2 ? 'featured' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: idx * 0.08 }}
            >
              <div className="pricing-tier-topline">
                <span>{item.tier}</span>
                <strong>{item.price}</strong>
              </div>
              <h3>{item.title}</h3>
              <p>{item.features}</p>
              <button type="button" className="pricing-tier-cta magnetic-target" onClick={handleAuditClick}>
                Discuss Tier <ArrowRight size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

const BookingView = () => {
  const [discoveryStep, setDiscoveryStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [discoveryData, setDiscoveryData] = useState({
    businessName: '',
    contactName: '',
    email: '',
    phone: '',
    websiteUrl: '',
    industry: '',
    serviceArea: '',
    problems: [],
    package: '',
    tools: {
      website: '',
      crm: '',
      booking: '',
      analytics: ''
    },
    preferredDate: '',
    preferredTime: '',
    notes: ''
  });

  const updateField = (field, value) => {
    setDiscoveryData((current) => ({ ...current, [field]: value }));
  };

  const updateTool = (field, value) => {
    setDiscoveryData((current) => ({
      ...current,
      tools: { ...current.tools, [field]: value }
    }));
  };

  const toggleProblem = (problem) => {
    setDiscoveryData((current) => ({
      ...current,
      problems: current.problems.includes(problem)
        ? current.problems.filter((item) => item !== problem)
        : [...current.problems, problem]
    }));
  };

  const canGoNext = discoveryStep !== 1 || Boolean(discoveryData.businessName && discoveryData.contactName && discoveryData.email);
  const selectedPackage = discoveryData.package || 'Custom Plan';
  const selectedSchedule = discoveryData.preferredDate
    ? `${discoveryData.preferredDate}${discoveryData.preferredTime ? ` at ${discoveryData.preferredTime}` : ''}`
    : '-';

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const renderStep = () => {
    if (submitted) {
      return (
        <div className="discovery-complete">
          <span className="discovery-step-pill">Request received</span>
          <h2>Discovery Call Queued</h2>
          <p>
            Your discovery profile is ready for review. We will use these details to identify the highest-priority growth leaks before the call.
          </p>
          <button type="button" className="discovery-primary-btn magnetic-target" onClick={() => setSubmitted(false)}>
            Edit Details
          </button>
        </div>
      );
    }

    if (discoveryStep === 1) {
      return (
        <>
          <span className="discovery-step-pill">Step 1 of 4</span>
          <h2>Prospect Business Profile</h2>
          <p className="discovery-step-copy">Help call agents identify high-priority operational leaks.</p>

          <div className="discovery-field">
            <label htmlFor="businessName">Business Name *</label>
            <input
              id="businessName"
              type="text"
              value={discoveryData.businessName}
              onChange={(event) => updateField('businessName', event.target.value)}
              placeholder="e.g. Pro Plumbing Services"
              required
            />
          </div>

          <div className="discovery-field">
            <label htmlFor="contactName">Contact Person *</label>
            <input
              id="contactName"
              type="text"
              value={discoveryData.contactName}
              onChange={(event) => updateField('contactName', event.target.value)}
              placeholder="John Doe"
              required
            />
          </div>

          <div className="discovery-field-grid">
            <div className="discovery-field">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                type="email"
                value={discoveryData.email}
                onChange={(event) => updateField('email', event.target.value)}
                placeholder="john@proplumbing.com"
                required
              />
            </div>
            <div className="discovery-field">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                type="tel"
                value={discoveryData.phone}
                onChange={(event) => updateField('phone', event.target.value)}
                placeholder="(555) 019-2834"
              />
            </div>
          </div>

          <div className="discovery-field">
            <label htmlFor="websiteUrl">Website URL</label>
            <input
              id="websiteUrl"
              type="url"
              value={discoveryData.websiteUrl}
              onChange={(event) => updateField('websiteUrl', event.target.value)}
              placeholder="https://proplumbing.com"
            />
          </div>
        </>
      );
    }

    if (discoveryStep === 2) {
      return (
        <>
          <span className="discovery-step-pill">Step 2 of 4</span>
          <h2>Operational Gap Focus</h2>
          <p className="discovery-step-copy">Capture the business context and the problems creating revenue leakage.</p>

          <div className="discovery-field-grid">
            <div className="discovery-field">
              <label htmlFor="industry">Industry</label>
              <input
                id="industry"
                type="text"
                value={discoveryData.industry}
                onChange={(event) => updateField('industry', event.target.value)}
                placeholder="Home services, healthcare, legal..."
              />
            </div>
            <div className="discovery-field">
              <label htmlFor="serviceArea">Service Area</label>
              <input
                id="serviceArea"
                type="text"
                value={discoveryData.serviceArea}
                onChange={(event) => updateField('serviceArea', event.target.value)}
                placeholder="City, region, or market"
              />
            </div>
          </div>

          <fieldset className="discovery-fieldset">
            <legend>Gap Problems</legend>
            <div className="discovery-gap-grid">
              {DISCOVERY_GAPS.map((problem) => (
                <label key={problem} className={`discovery-gap-option ${discoveryData.problems.includes(problem) ? 'selected' : ''}`}>
                  <input
                    type="checkbox"
                    checked={discoveryData.problems.includes(problem)}
                    onChange={() => toggleProblem(problem)}
                  />
                  <span>{problem}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </>
      );
    }

    if (discoveryStep === 3) {
      return (
        <>
          <span className="discovery-step-pill">Step 3 of 4</span>
          <h2>Systems & Package Context</h2>
          <p className="discovery-step-copy">Map the current stack so implementation can be scoped accurately.</p>

          <div className="discovery-field">
            <label htmlFor="package">Starting Package</label>
            <select
              id="package"
              value={discoveryData.package}
              onChange={(event) => updateField('package', event.target.value)}
            >
              <option value="">Custom Plan</option>
              {DISCOVERY_PACKAGES.map((packageName) => (
                <option key={packageName} value={packageName}>{packageName}</option>
              ))}
            </select>
          </div>

          <div className="discovery-field-grid">
            <div className="discovery-field">
              <label htmlFor="websiteTool">Website Platform</label>
              <input
                id="websiteTool"
                type="text"
                value={discoveryData.tools.website}
                onChange={(event) => updateTool('website', event.target.value)}
                placeholder="WordPress, Webflow, Shopify..."
              />
            </div>
            <div className="discovery-field">
              <label htmlFor="crmTool">CRM System</label>
              <input
                id="crmTool"
                type="text"
                value={discoveryData.tools.crm}
                onChange={(event) => updateTool('crm', event.target.value)}
                placeholder="HubSpot, GoHighLevel..."
              />
            </div>
            <div className="discovery-field">
              <label htmlFor="bookingTool">Booking Tool</label>
              <input
                id="bookingTool"
                type="text"
                value={discoveryData.tools.booking}
                onChange={(event) => updateTool('booking', event.target.value)}
                placeholder="Calendly, Acuity, none..."
              />
            </div>
            <div className="discovery-field">
              <label htmlFor="analyticsTool">Analytics Platform</label>
              <input
                id="analyticsTool"
                type="text"
                value={discoveryData.tools.analytics}
                onChange={(event) => updateTool('analytics', event.target.value)}
                placeholder="GA4, Looker Studio, none..."
              />
            </div>
          </div>
        </>
      );
    }

    return (
      <>
        <span className="discovery-step-pill">Step 4 of 4</span>
        <h2>Schedule & Call Notes</h2>
        <p className="discovery-step-copy">Give the call agent timing preferences and any context worth knowing before outreach.</p>

        <div className="discovery-field-grid">
          <div className="discovery-field">
            <label htmlFor="preferredDate">Preferred Date</label>
            <input
              id="preferredDate"
              type="date"
              value={discoveryData.preferredDate}
              onChange={(event) => updateField('preferredDate', event.target.value)}
            />
          </div>
          <div className="discovery-field">
            <label htmlFor="preferredTime">Preferred Time Slot</label>
            <select
              id="preferredTime"
              value={discoveryData.preferredTime}
              onChange={(event) => updateField('preferredTime', event.target.value)}
            >
              <option value="">Select a time</option>
              {DISCOVERY_TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="discovery-field">
          <label htmlFor="notes">Additional Notes for Call Agent</label>
          <textarea
            id="notes"
            value={discoveryData.notes}
            onChange={(event) => updateField('notes', event.target.value)}
            placeholder="Mention priorities, blockers, integrations, or expectations..."
            rows={5}
          />
        </div>
      </>
    );
  };

  return (
    <motion.div
      key="booking"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.8 }}
      className="discovery-page"
    >
      <div className="discovery-hero">
        <span className="section-sub">DISCOVERY CALL</span>
        <h1 className="section-title text-gradient">Call Intake System</h1>
        <p>Capture the operating details needed to diagnose gaps, route the conversation, and plan the next growth move.</p>
      </div>

      <motion.div
        className="discovery-shell"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <form className="discovery-card" onSubmit={handleSubmit}>
          {renderStep()}

          {!submitted && (
            <div className="discovery-actions">
              {discoveryStep > 1 ? (
                <button
                  type="button"
                  className="discovery-secondary-btn magnetic-target"
                  onClick={() => setDiscoveryStep((step) => step - 1)}
                >
                  Previous
                </button>
              ) : (
                <span />
              )}

              {discoveryStep < 4 ? (
                <button
                  type="button"
                  className="discovery-primary-btn magnetic-target"
                  onClick={() => setDiscoveryStep((step) => step + 1)}
                  disabled={!canGoNext}
                >
                  Next Step <ArrowRight size={18} />
                </button>
              ) : (
                <button type="submit" className="discovery-primary-btn magnetic-target">
                  Queue Call <Check size={18} />
                </button>
              )}
            </div>
          )}
        </form>

        <aside className="discovery-summary">
          <h2>Discovery Summary</h2>
          <div className="summary-divider" />
          <div className="summary-row">
            <span>Business Name:</span>
            <strong>{discoveryData.businessName || '-'}</strong>
          </div>
          <div className="summary-row">
            <span>Contact Person:</span>
            <strong>{discoveryData.contactName || '-'}</strong>
          </div>
          <div className="summary-row">
            <span>Email:</span>
            <strong>{discoveryData.email || '-'}</strong>
          </div>
          <div className="summary-row">
            <span>Phone:</span>
            <strong>{discoveryData.phone || '-'}</strong>
          </div>
          <div className="summary-row">
            <span>Gap Problems:</span>
            <strong>{discoveryData.problems.length > 0 ? discoveryData.problems.join(', ') : 'None selected'}</strong>
          </div>
          <div className="summary-row">
            <span>Starting Package:</span>
            <strong>{selectedPackage}</strong>
          </div>
          <div className="summary-row">
            <span>Schedule:</span>
            <strong>{selectedSchedule}</strong>
          </div>
        </aside>
      </motion.div>
    </motion.div>
  );
};

// ==========================================
// MAIN APP COMPONENT
// ==========================================
function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [route, setRoute] = useState('/');
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  
  const yGrid = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const smoothYGrid = useSpring(yGrid, { stiffness: 50, damping: 20 });

  const [mousePos, setMousePos] = useState({ x: '50%', y: '50%' });
  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    setMousePos({ x: `${x}%`, y: `${y}%` });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  const handleAuditClick = () => {
    navigate('/booking');
  };
  
  const navigate = (path) => {
    setRoute(path);
    setMenuOpen(false);
  };

  return (
    <div className="app-wrapper" onMouseMove={handleMouseMove}>
      <CustomCursor />
      <div className="noise-overlay" />
      
      {/* Backgrounds */}
      <div className="interactive-bg" style={{ '--mouse-x': mousePos.x, '--mouse-y': mousePos.y }} />
      <motion.div className="grid-overlay" style={{ y: smoothYGrid }} />

      {/* Fullscreen Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            className="menu-overlay" 
            initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }} 
            animate={{ opacity: 1, clipPath: 'circle(150% at 100% 0)' }} 
            exit={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }} 
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} 
            style={{ position: 'fixed', inset: 0, background: 'var(--bg)', zIndex: 105, padding: '10rem 4rem', overflowY: 'auto' }}
          >
            <div className="menu-overlay-inner">
              {/* Left Side: Navigation Links */}
              <div className="menu-nav-links">
                <span className="menu-label">NAVIGATION</span>
                {[
                  { title: 'HOME', path: '/' },
                  { title: 'SERVICES', path: '/services' },
                  { title: 'DISCOVERY CALL', path: '/booking' },
                  { title: 'CONTACT', action: () => { setMenuOpen(false); handleAuditClick(); } }
                ].map((link, i) => (
                  <motion.div 
                    key={link.title}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5, delay: 0.2 + (i * 0.1) }}
                  >
                    <h2 
                      className="menu-link magnetic-target" 
                      onClick={() => link.path ? navigate(link.path) : link.action()} 
                      style={{ color: route === link.path ? 'var(--primary)' : '#fff' }}
                    >
                      {link.title}
                    </h2>
                  </motion.div>
                ))}
              </div>

              {/* Right Side: Contact Info */}
              <motion.div 
                className="menu-contact-info"
                initial={{ opacity: 0, y: 50 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div>
                  <span className="menu-label">CONTACT INFO</span>
                  <p className="menu-contact-text">hello@gemfield.com</p>
                  <p className="menu-contact-text">+1 (555) 123-4567</p>
                </div>
                
                <div>
                  <span className="menu-label">OFFICE</span>
                  <p className="menu-contact-subtext">
                    123 Growth Avenue,<br />Suite 400<br />New York, NY 10012
                  </p>
                </div>

                <div>
                  <span className="menu-label">SOCIALS</span>
                  <div className="menu-socials">
                    {['LinkedIn', 'Twitter', 'Instagram'].map(social => (
                      <span key={social} className="magnetic-target">{social}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            <MagneticButton 
              className="magnetic-btn" 
              onClick={() => setMenuOpen(false)} 
              style={{ position: 'absolute', top: '2rem', right: '4rem', bottom: 'auto', background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              CLOSE <X size={16} style={{ marginLeft: '8px' }} />
            </MagneticButton>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <Preloader key="preloader" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div key="app-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
            
            {/* Header */}
            <header className="site-header">
              <button className="logo-awwwards magnetic-target" onClick={() => navigate('/')}>
                GEMFIELD.
              </button>
              <button className="menu-toggle magnetic-target" onClick={() => setMenuOpen(true)}>
                MENU
              </button>
            </header>

            {/* View Routing */}
            <AnimatePresence mode="wait">
              {route === '/' && <HomeView key="home-route" handleAuditClick={handleAuditClick} />}
              {route === '/services' && <ServicesView key="services-route" mousePos={mousePos} handleAuditClick={handleAuditClick} />}
              {route === '/booking' && <BookingView key="booking-route" />}
            </AnimatePresence>

            {/* Global Footer Area */}
            <footer style={{ padding: '8rem 4rem', textAlign: 'center', position: 'relative', zIndex: 10, borderTop: '1px solid rgba(255,255,255,0.05)', background: '#000' }}>
              <h2 style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', marginBottom: '3rem' }} className="text-gradient">READY TO SCALE?</h2>
              <MagneticButton className="magnetic-btn" style={{ position: 'relative', right: 'auto', bottom: 'auto', margin: '0 auto' }} onClick={handleAuditClick}>
                START NOW
              </MagneticButton>
              <div style={{ marginTop: '6rem', color: 'var(--text-secondary)', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between' }}>
                <span>&copy; {new Date().getFullYear()} Gemfield Consulting.</span>
                <span>All rights reserved.</span>
              </div>
            </footer>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
