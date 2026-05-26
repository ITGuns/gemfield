import { useState, useEffect } from 'react';
import { 
  Search, 
  ChevronRight, 
  Calendar, 
  Clock, 
  ArrowRight, 
  Check, 
  MapPin, 
  AlertCircle, 
  Database, 
  TrendingUp, 
  UserCheck, 
  Cpu, 
  Zap, 
  Settings, 
  ShieldCheck, 
  Layers, 
  Send, 
  LineChart,
  Eye,
  MessageSquare,
  PhoneCall
} from 'lucide-react';
import './App.css';
import heroImage from './assets/gemfield-hero.png';
import infrastructureImage from './assets/gemfield-infrastructure.png';
import productVisibilityImage from './assets/product-visibility.png';
import productOperationsImage from './assets/product-operations.png';

// ===================== DATA CONTEXTS =====================

const PRODUCT_FAMILIES = [
  { id: 'all', name: 'All Families' },
  { id: 'foundation', name: 'Foundation & Measurement' },
  { id: 'website', name: 'Website, Funnel & Conversion' },
  { id: 'visibility', name: 'Visibility Engine' },
  { id: 'trust', name: 'Trust & Reputation' },
  { id: 'leads', name: 'Lead Gen & Marketing' },
  { id: 'ops', name: 'Revenue Operations' }
];

const PRODUCT_SYSTEMS = [
  {
    id: 1,
    familyId: 'foundation',
    name: 'Growth Audit & Gap Closure Roadmap',
    job: 'Find the highest-value gaps and sequence implementation.',
    outcome: 'Clear plan tied to action.'
  },
  {
    id: 2,
    familyId: 'foundation',
    name: 'Analytics, Tracking & Reporting',
    job: 'Make performance measurable.',
    outcome: 'Proof of results.'
  },
  {
    id: 3,
    familyId: 'website',
    name: 'Website Growth System',
    job: 'Turn the site into a conversion asset.',
    outcome: 'More calls, forms, bookings.'
  },
  {
    id: 4,
    familyId: 'website',
    name: 'Conversion Optimization System',
    job: 'Fix drop-offs between visitor interest and lead or booked opportunity.',
    outcome: 'Higher visitor-to-lead conversion.'
  },
  {
    id: 5,
    familyId: 'visibility',
    name: 'Local SEO & Maps System',
    job: 'Improve local and map visibility.',
    outcome: 'More local discovery.'
  },
  {
    id: 6,
    familyId: 'visibility',
    name: 'AI SEO / AEO / GEO System',
    job: 'Improve AI visibility, citations, and recommendations.',
    outcome: 'More AI-assisted discovery.'
  },
  {
    id: 7,
    familyId: 'visibility',
    name: 'SEO & Web Presence System',
    job: 'Improve organic visibility across search and directories.',
    outcome: 'Better web footprint.'
  },
  {
    id: 8,
    familyId: 'trust',
    name: 'Review & Reputation System',
    job: 'Build trust and review momentum.',
    outcome: 'Higher credibility.'
  },
  {
    id: 9,
    familyId: 'visibility',
    name: 'Content & Authority System',
    job: 'Create helpful, searchable, citation-ready proof.',
    outcome: 'More topical authority.'
  },
  {
    id: 10,
    familyId: 'trust',
    name: 'Brand, Offer & Positioning System',
    job: 'Make the business easier to understand and choose.',
    outcome: 'Stronger conversion.'
  },
  {
    id: 11,
    familyId: 'leads',
    name: 'Lead Generation System',
    job: 'Create and capture qualified opportunities.',
    outcome: 'More qualified leads.'
  },
  {
    id: 12,
    familyId: 'leads',
    name: 'Marketing Campaign System',
    job: 'Run repeatable campaigns instead of random promotion.',
    outcome: 'Consistent demand creation.'
  },
  {
    id: 13,
    familyId: 'leads',
    name: 'Paid Ads & Retargeting System',
    job: 'Generate faster lead flow when appropriate.',
    outcome: 'Measurable paid acquisition.'
  },
  {
    id: 14,
    familyId: 'website',
    name: 'Sales Funnel System',
    job: 'Move leads from interest to booked work or purchase.',
    outcome: 'Higher close rate.'
  },
  {
    id: 15,
    familyId: 'ops',
    name: 'CRM & Follow-Up Automation',
    job: 'Stop lead leakage after first contact.',
    outcome: 'Fewer missed opportunities.'
  },
  {
    id: 16,
    familyId: 'ops',
    name: 'Retention, Referral & Reactivation',
    job: 'Generate more value from existing and past customers.',
    outcome: 'Repeat and referral revenue.'
  },
  {
    id: 17,
    familyId: 'ops',
    name: 'Operations, SOPs & Staff Enablement',
    job: 'Make the system usable inside the business.',
    outcome: 'Better execution.'
  }
];

const PACKAGE_TIERS = [
  {
    id: 'foundation-sprint',
    name: 'Foundation & Fix Sprint',
    bestFor: 'Broken basics, weak tracking, weak website/GBP, inconsistent listings, or no clear roadmap.',
    includes: [
      'Growth audit & gap assessment',
      'Unified analytics & tracking setup',
      'Critical website speed & UX fixes',
      'Google Business Profile cleanup',
      'Standard review collection workflow',
      'Local directory citation cleanup',
      'Custom first 30-day roadmap'
    ]
  },
  {
    id: 'growth-system',
    name: 'Growth System Buildout',
    bestFor: 'Businesses ready to generate and convert more leads across the full customer journey.',
    popular: true,
    includes: [
      'Full website growth optimization',
      'Lead capture conversion overhaul',
      'Advanced Local SEO & Map listing',
      'Automated review acquisition system',
      'Niche lead generation funnels',
      'Automated follow-up campaigns',
      'CRM lead routing integration',
      'Monthly opportunity reporting'
    ]
  },
  {
    id: 'visibility-search',
    name: 'Visibility + AI Search Advantage',
    bestFor: 'Competitive categories where search, maps, AI answers, reviews, and third-party authority matter.',
    includes: [
      'Topical SEO & directory alignment',
      'AI search readiness (AEO/GEO/LLM)',
      'Citation-ready content footprint',
      'Local service area SEO booster',
      'Review acceleration workflow',
      'Third-party authority placement',
      'Real-time AI citation reporting'
    ]
  },
  {
    id: 'revenue-conversion',
    name: 'Revenue Conversion System',
    bestFor: 'Businesses getting leads but losing them through slow follow-up, weak funnel steps, or poor sales processes.',
    includes: [
      'Full CRM installation & setup',
      'Automated missed-call recovery',
      'Speed-to-lead follow-up sequence',
      'Proposal & quote nudge automation',
      'Proven sales follow-up scripts',
      'Appointment show-rate boosters',
      'Pipeline performance dashboards',
      'Staff playbook & execution SOPs'
    ]
  },
  {
    id: 'scale-optimize',
    name: 'Scale & Optimize Retainer',
    bestFor: 'Clients with the foundation who need continuous campaign, content, SEO, AI visibility, conversion, and retention optimization.',
    includes: [
      'Ongoing monthly growth audits',
      'Ad campaign management & oversight',
      'Continuous content & authority building',
      'LLM citation share-of-voice tracking',
      'Review & trust portfolio growth',
      'A/B conversion rate testing',
      'Database customer reactivation Sprints',
      'Direct partner strategy access'
    ]
  }
];

const FEATURE_TIERS = [
  { tier: 'Tier 1', addon: 'Base / Included', features: 'Standard Business Pages, Lead Capture Form, Review Proof Section' },
  { tier: 'Tier 2', addon: '$97-$147/mo', features: 'All Tier 1 features + Local SEO Structure, Booking/Appointment Flow' },
  { tier: 'Tier 3', addon: '$147-$197/mo', features: 'All Tier 2 features + CRM/Lead Routing, Review Capture Automation, Analytics Dashboard' },
  { tier: 'Tier 4', addon: '$497/mo', features: 'All Tier 3 features + Part-Time Manager Support' },
  { tier: 'Tier 5', addon: 'Custom', features: 'All features + Dedicated Manager, Custom Integration/API' }
];

const FEATURE_CATALOG = [
  {
    id: 1,
    name: 'Standard Business Pages (5)',
    tier: 'Tier 1+',
    complexity: 'Low',
    addon: 'N/A (base)',
    purpose: 'The foundational pages that establish your business online presence.'
  },
  {
    id: 2,
    name: 'Lead Capture Form',
    tier: 'Tier 1+',
    complexity: 'Low-Medium',
    addon: 'Included',
    purpose: 'Captures visitor contact details to convert traffic into actionable leads.'
  },
  {
    id: 3,
    name: 'Review Proof Section',
    tier: 'Tier 1+',
    complexity: 'Low-Medium',
    addon: 'Included',
    purpose: 'Builds social proof and trust by displaying real customer reviews prominently on the site.'
  },
  {
    id: 4,
    name: 'Local SEO Structure',
    tier: 'Tier 2+',
    complexity: 'Medium',
    addon: '$97/mo add-on for Tier 1',
    purpose: 'Ensures the website is discoverable on local search results and maps for the target service area.'
  },
  {
    id: 5,
    name: 'Booking / Appointment Flow',
    tier: 'Tier 2+',
    complexity: 'Medium-High',
    addon: '$147/mo add-on',
    purpose: 'Allows clients to self-schedule appointments online, reducing administrative burden and missed opportunities.'
  },
  {
    id: 6,
    name: 'CRM / Lead Routing',
    tier: 'Tier 3+',
    complexity: 'High',
    addon: '$197/mo add-on',
    purpose: 'Organizes incoming leads into a structured pipeline and routes them to the right team member for timely follow-up.'
  },
  {
    id: 7,
    name: 'Review Capture Automation',
    tier: 'Tier 3+',
    complexity: 'High',
    addon: '$147/mo add-on',
    purpose: 'Systematically requests and collects reviews from satisfied clients post-service to grow online reputation.'
  },
  {
    id: 8,
    name: 'Analytics / Reporting Dashboard',
    tier: 'Tier 3+',
    complexity: 'High',
    addon: '$197/mo add-on',
    purpose: 'Provides a centralized view of website performance, lead volume, and conversion metrics for data-driven decisions.'
  },
  {
    id: 9,
    name: 'Part-Time Manager Support',
    tier: 'Tier 4+',
    complexity: 'High',
    addon: '$497/mo add-on',
    purpose: 'Provides dedicated part-time digital management to handle ongoing website updates, campaign monitoring, and team coordination.'
  },
  {
    id: 10,
    name: 'Dedicated Manager',
    tier: 'Tier 5',
    complexity: 'Very High',
    addon: 'Custom',
    purpose: 'Full-time strategic account management for businesses requiring deep, hands-on digital oversight and custom solutions.'
  },
  {
    id: 11,
    name: 'Custom Integration / API',
    tier: 'Tier 5',
    complexity: 'Very High',
    addon: 'Custom',
    purpose: 'Connects the website with external business systems through custom-built API integrations.'
  }
];

const ROADMAP_STEPS = [
  {
    title: 'Days 1-30: Stabilize and measure',
    desc: 'Access audit, baseline assessments, analytics deployment, critical website repairs, GBP & business listing cleanup, basic review workflow activation, CRM/follow-up quick wins, and AI crawler visibility verification.'
  },
  {
    title: 'Days 31-60: Build visibility and trust',
    desc: 'Service area and localized landing page expansion, local citation cleanup, search indexing optimizations, trust portfolio & reviews acceleration, topical authority blueprint, and competitor gap resolution.'
  },
  {
    title: 'Days 61-90: Generate and convert leads',
    desc: 'High-conversion campaign landing pages, CRM automated follow-up sequences, quote nudges, professional sales scripts, targeted local media campaigns, live AI visibility reporting, and full unified dashboards.'
  },
  {
    title: 'Ongoing: Optimize and scale',
    desc: 'Deep monthly analytical reports, conversion rate optimization sprints, prompt citation monitoring on ChatGPT & Copilot, continuous authority footprint expansion, and customer referral & reactivation campaigns.'
  }
];

const HOME_SERVICES = [
  {
    title: 'Acquisition Architecture',
    icon: Eye,
    desc: 'Search, maps, AI answer visibility, and demand channels structured into one measurable acquisition layer.',
    badge: 'Qualified demand flow',
    bullets: ['Local SEO systems', 'AI citation readiness', 'Search footprint control']
  },
  {
    title: 'Conversion Systems',
    icon: Send,
    desc: 'Website, funnel, and booking paths designed to convert attention into calls, forms, and tracked opportunities.',
    badge: 'Cleaner buyer path',
    bullets: ['Conversion pages', 'Booking flow setup', 'Lead capture optimization']
  },
  {
    title: 'Trust Infrastructure',
    icon: ShieldCheck,
    featured: true,
    desc: 'Review, proof, and authority assets that make the business easier to evaluate and choose in competitive markets.',
    badge: 'Credibility at every step',
    bullets: ['Review acquisition', 'Proof architecture', 'Authority footprint']
  },
  {
    title: 'Revenue Operations',
    icon: Settings,
    desc: 'CRM routing, speed-to-lead, reporting, and reactivation workflows that reduce leakage after first contact.',
    badge: 'Less revenue leakage',
    bullets: ['CRM routing', 'Missed-call recovery', 'Pipeline reporting']
  }
];

const TRUST_CHECKPOINTS = [
  'Measurement-first buildout with clear attribution',
  'Faster lead response through CRM and routing automation',
  'Search, review, and website proof aligned as one system'
];

const SUCCESS_STORIES = [
  {
    title: 'Scaling Qualified Local Demand',
    desc: 'Search visibility, proof sections, and booking paths aligned into a single acquisition layer.',
    image: infrastructureImage
  },
  {
    title: 'Operational Revenue Control',
    desc: 'Follow-up workflows, dashboard reporting, and missed-opportunity recovery in one managed system.',
    image: heroImage
  }
];

const PRODUCT_IMAGE_FEATURES = [
  {
    title: 'Visibility Command Center',
    eyebrow: 'Search + Maps + AI Visibility',
    desc: 'Unifies discovery signals, local search movement, AI citation readiness, and conversion paths into one operating view.',
    image: productVisibilityImage
  },
  {
    title: 'Revenue Operations Layer',
    eyebrow: 'CRM + Follow-Up + Reporting',
    desc: 'Connects lead routing, booking, automation, missed-call recovery, and reporting so opportunities do not disappear after first contact.',
    image: productOperationsImage
  }
];

const TIER_META = [
  { code: 'T01', stage: 'Foundation', level: 35 },
  { code: 'T02', stage: 'Buildout', level: 58 },
  { code: 'T03', stage: 'Visibility', level: 72 },
  { code: 'T04', stage: 'Conversion', level: 86 },
  { code: 'T05', stage: 'Scale', level: 100 }
];

const BOOKING_SLOTS = ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'];

const BOOKING_DAYS = ['01', '02', '03', '04', '05', '08', '09', '10', '11', '12', '15', '16', '17', '18', '19', '22', '23', '24', '25', '26'];

const getInitialRoute = () => {
  const view = new URLSearchParams(window.location.search).get('view');
  if (view === 'products') return '/products';
  if (view === 'pricing') return '/pricing';
  if (view === 'discovery') return '/discovery';
  if (view === 'booking') return '/booking';
  return '/';
};

const REPORTING_METRICS = {
  visibility: [
    { label: 'Search Impressions', value: '428K', icon: Eye },
    { label: 'Local Map Views', value: '14.2K', icon: MapPin },
    { label: 'GBP Direct Actions', value: '1.8K', icon: Zap },
    { label: 'Web Citations Count', value: '180+', icon: Database }
  ],
  trust: [
    { label: 'New Reviews Generated', value: '87', icon: ShieldCheck },
    { label: 'Average Rating Status', value: '4.92', icon: TrendingUp },
    { label: 'Review Recency Span', value: '<2 days', icon: Clock },
    { label: 'Response Rate Score', value: '100%', icon: MessageSquare }
  ],
  capture: [
    { label: 'Phone Call Volume', value: '624', icon: UserCheck },
    { label: 'Form Submissions', value: '298', icon: Send },
    { label: 'Self-Booked Meetings', value: '142', icon: Calendar },
    { label: 'Chat Assistant Leads', value: '84', icon: Cpu }
  ],
  followup: [
    { label: 'Avg Speed-to-Lead', value: '<45s', icon: Zap },
    { label: 'Missed Call Recovery', value: '38%', icon: AlertCircle },
    { label: 'Inbound Contact Rate', value: '92%', icon: UserCheck },
    { label: 'Quote Reminders Sent', value: '480', icon: MessageSquare }
  ],
  conversion: [
    { label: 'Lead-to-Appt Rate', value: '74%', icon: TrendingUp },
    { label: 'Appt Show Rate Score', value: '96%', icon: UserCheck },
    { label: 'Avg Quote Close Rate', value: '42%', icon: ShieldCheck },
    { label: 'Cost Per Booked Job', value: '$34.50', icon: Settings }
  ],
  retention: [
    { label: 'Repeat Customer Rate', value: '28%', icon: LineChart },
    { label: 'Direct Referral Count', value: '42', icon: UserCheck },
    { label: 'Reactivation Response', value: '18.4%', icon: Zap },
    { label: 'Seasonal Booking Lift', value: '22%', icon: TrendingUp }
  ],
  ai_visibility: [
    { label: 'AI Mentions Volume', value: '1.2K', icon: Cpu },
    { label: 'ChatGPT Citations', value: '312', icon: Zap },
    { label: 'Copilot Citation SOV', value: '44%', icon: TrendingUp },
    { label: 'Answer Citation URLs', value: '82', icon: Database }
  ]
};

function App() {
  const [route, setRoute] = useState(getInitialRoute);
  const [selectedFamily, setSelectedFamily] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMetricGroup, setSelectedMetricGroup] = useState('visibility');
  const [expandedFeature, setExpandedFeature] = useState(null);

  // prefilled package selection
  const [prefilledPackage, setPrefilledPackage] = useState(null);

  // Discovery Flow State
  const [discoveryStep, setDiscoveryStep] = useState(1);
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
      analytics: '',
      ads: ''
    },
    preferredDate: '',
    preferredTime: '',
    notes: ''
  });

  // Booking Page State
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    packageInterest: '',
    preferredDate: '',
    preferredTime: '',
    timezone: 'UTC-5 (EST)',
    callType: 'Discovery Call',
    message: ''
  });

  const [bookingConfirmed, setBookingConfirmed] = useState(null);
  const [discoveryStatus, setDiscoveryStatus] = useState(null);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [route]);

  const handleRoute = (path) => {
    setRoute(path);
  };

  const handleDiscoveryPackageSelect = (pkgName) => {
    setDiscoveryData(prev => ({ ...prev, package: pkgName }));
    setBookingData(prev => ({ ...prev, packageInterest: pkgName }));
    setPrefilledPackage(pkgName);
    setRoute('/discovery');
    setDiscoveryStep(1);
  };

  // Filter Product Systems
  const filteredSystems = PRODUCT_SYSTEMS.filter(sys => {
    const matchesFamily = selectedFamily === 'all' || sys.familyId === selectedFamily;
    const matchesSearch = sys.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          sys.job.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFamily && matchesSearch;
  });

  const toggleProblem = (prob) => {
    setDiscoveryData(prev => {
      const alreadyHas = prev.problems.includes(prob);
      const nextProblems = alreadyHas 
        ? prev.problems.filter(p => p !== prob) 
        : [...prev.problems, prob];
      return { ...prev, problems: nextProblems };
    });
  };

  const handleDiscoverySubmit = (mode) => {
    if (!discoveryData.businessName || !discoveryData.contactName || !discoveryData.email) {
      alert("Please complete the required details: Business Name, Contact Person, and Email.");
      return;
    }
    setDiscoveryStatus(mode === 'queue' ? 'Added to Call Agent Queue' : 'Proceeding to Booking');
    if (mode === 'booking') {
      // Transfer to booking
      setBookingData(prev => ({
        ...prev,
        name: discoveryData.contactName,
        email: discoveryData.email,
        phone: discoveryData.phone,
        company: discoveryData.businessName,
        website: discoveryData.websiteUrl,
        packageInterest: discoveryData.package || prefilledPackage || '',
        preferredDate: discoveryData.preferredDate,
        preferredTime: discoveryData.preferredTime
      }));
      setRoute('/booking');
    } else {
      setRoute('/thank-you');
    }
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingData.name || !bookingData.email || !bookingData.company) {
      alert("Please enter Name, Email and Company Name to book the slot.");
      return;
    }
    setBookingConfirmed({ ...bookingData });
    setRoute('/thank-you');
  };

  return (
    <div className="app-container">
      {/* ==================== HEADER ==================== */}
      <header className="site-header">
        <div className="nav-shell">
          <button className="logo" onClick={() => handleRoute('/')} aria-label="Go to homepage">
            <Layers className="logo-green" size={24} />
            <span>Gemfield<span className="logo-green"> Consulting</span></span>
          </button>
          <nav className="nav-links" aria-label="Primary navigation">
            <button className={`nav-link ${route === '/' ? 'active' : ''}`} onClick={() => handleRoute('/')}>Home</button>
            <button className={`nav-link ${route === '/products' ? 'active' : ''}`} onClick={() => handleRoute('/products')}>Products</button>
            <button className={`nav-link ${route === '/pricing' ? 'active' : ''}`} onClick={() => handleRoute('/pricing')}>Pricing</button>
            <button className={`nav-link ${route === '/discovery' ? 'active' : ''}`} onClick={() => handleRoute('/discovery')}>Discovery</button>
          </nav>
          <button className="cta-button" onClick={() => { setPrefilledPackage(''); handleRoute('/booking'); }}>
            <PhoneCall size={16} />
            <span>Book Call</span>
          </button>
        </div>
      </header>

      {/* ==================== PATHWAY RENDERING ==================== */}

      {/* 1. LANDING PAGE ROUTE */}
      {route === '/' && (
        <div className="fade-in">
          {/* HERO */}
          <section className="hero-section image-hero" style={{ '--hero-image': `url(${infrastructureImage})` }}>
            <div className="hero-content">
              <div className="hero-subtitle">Gemfield Growth Infrastructure</div>
              <h1 className="hero-title">
                Powering Your Growth Infrastructure with Precision.
              </h1>
              <p className="hero-description">
                Gemfield builds the systems behind modern service-business growth: visibility, credibility, lead capture, follow-up automation, conversion, and reporting that shows what is actually working.
              </p>
              <div className="hero-ctas">
                <button className="btn-primary" onClick={() => handleRoute('/booking')}>Start Growth Audit</button>
                <button className="btn-secondary" onClick={() => handleRoute('/products')}>Explore Systems</button>
              </div>
            </div>
          </section>

          {/* SERVICE CARDS */}
          <section className="section-wrapper service-showcase">
            <div className="section-hdr service-hdr">
              <span className="section-label">Technical Specializations</span>
              <h2 className="section-title">Systems engineered for discovery, conversion, and revenue control.</h2>
              <p className="section-subtitle">From first search to booked revenue, Gemfield packages the operational layers that make service businesses easier to find, trust, choose, and measure.</p>
            </div>
            <div className="service-grid">
              {HOME_SERVICES.map(service => {
                const ServiceIcon = service.icon;
                return (
                  <article key={service.title} className={`service-card glass-panel ${service.featured ? 'featured' : ''}`}>
                    <div className="service-icon">
                      <ServiceIcon size={24} />
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.desc}</p>
                    <div className="service-badge"><Check size={15} /> {service.badge}</div>
                    <ul className="service-list">
                      {service.bullets.map(item => <li key={item}>{item}</li>)}
                    </ul>
                    <button className="service-link" onClick={() => handleDiscoveryPackageSelect('Custom Plan')}>
                      Request review <ArrowRight size={15} />
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="section-wrapper infrastructure-section">
            <div className="infrastructure-media">
              <img src={heroImage} alt="Gemfield team reviewing growth performance dashboards" />
            </div>
            <div className="infrastructure-copy">
              <span className="section-label">Trusted Operating Layer</span>
              <h2 className="section-title">Why operators trust Gemfield.</h2>
              <p className="section-subtitle">We connect the visible front end of growth with the operational back end: tracking, workflows, proof, and follow-up. The result is a cleaner growth system with fewer blind spots.</p>
              <ul className="trust-checklist">
                {TRUST_CHECKPOINTS.map(item => (
                  <li key={item}><Check size={16} /> {item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="section-wrapper success-section">
            <div className="section-hdr service-hdr">
              <span className="section-label">Success Stories</span>
              <h2 className="section-title">Modern infrastructure for practical growth problems.</h2>
            </div>
            <div className="success-grid">
              {SUCCESS_STORIES.map(story => (
                <article key={story.title} className="success-card" style={{ '--success-image': `url(${story.image})` }}>
                  <div className="success-card-content">
                    <h3>{story.title}</h3>
                    <p>{story.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section className="section-wrapper" style={{ borderTop: '1px solid var(--border-color)' }}>
            <div className="section-hdr">
              <span className="section-label">Our Philosophy</span>
              <h2 className="section-title">How Gemfield Works</h2>
              <p className="section-subtitle">Diagnosis is step one. The real product is gap closure: fix the foundation, build the system, track the result, and optimize the next bottleneck.</p>
            </div>
            <div className="workflow-grid">
              <div className="workflow-card glass-panel">
                <div className="workflow-num">01</div>
                <h3>Audit the Growth System</h3>
                <p>We deeply map out and check every current customer touchpoint and track conversions.</p>
              </div>
              <div className="workflow-card glass-panel">
                <div className="workflow-num">02</div>
                <h3>Find High-Value Gaps</h3>
                <p>Locate the biggest holes where prospects leak out of your acquisition pipeline.</p>
              </div>
              <div className="workflow-card glass-panel">
                <div className="workflow-num">03</div>
                <h3>Build Infrastructure</h3>
                <p>Deploy AI chatbots, booking engines, reputational automation, and Local SEO systems.</p>
              </div>
              <div className="workflow-card glass-panel">
                <div className="workflow-num">04</div>
                <h3>Track Real Results</h3>
                <p>Implement dashboard reporting to observe visibility, bookings, and response speed.</p>
              </div>
              <div className="workflow-card glass-panel">
                <div className="workflow-num">05</div>
                <h3>Optimize Next Bottleneck</h3>
                <p>Once foundation is fixed, we shift focus to continuous lead flow scaling retainers.</p>
              </div>
            </div>
          </section>

          {/* DELIVER ROADMAP TIMELINE */}
          <section className="section-wrapper">
            <div className="section-hdr">
              <span className="section-label">Execution Strategy</span>
              <h2 className="section-title">Our Delivery Roadmap</h2>
              <p className="section-subtitle">A highly calibrated, structured approach to onboarding and scaling your operations.</p>
            </div>
            <div className="roadmap-timeline">
              {ROADMAP_STEPS.map((step, idx) => (
                <div key={idx} className="roadmap-node">
                  <div className="roadmap-dot"></div>
                  <div className="roadmap-content glass-panel">
                    <div className="roadmap-title">{step.title}</div>
                    <p className="roadmap-desc">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* 2. PRODUCTS / SYSTEMS SECTION */}
      {route === '/products' && (
        <div className="section-wrapper fade-in">
          <div className="section-hdr">
            <span className="section-label">Our Capabilities</span>
            <h2 className="section-title">Growth Products & Systems</h2>
            <p className="section-subtitle">We build and improve the systems that help your business get found, look credible, capture leads, follow up fast, and maximize conversion.</p>
          </div>

          {/* Search Filter Bar */}
          <div className="search-filter-bar">
            <div className="search-input-wrap">
              <Search size={18} />
              <input 
                type="text" 
                placeholder="Search product systems (e.g. SEO, CRM, review...)" 
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Families tabs */}
          <div className="families-tabs">
            {PRODUCT_FAMILIES.map(fam => (
              <button 
                key={fam.id} 
                className={`family-tab ${selectedFamily === fam.id ? 'active' : ''}`}
                onClick={() => setSelectedFamily(fam.id)}
              >
                {fam.name}
              </button>
            ))}
          </div>

          <div className="product-image-grid">
            {PRODUCT_IMAGE_FEATURES.map(feature => (
              <article key={feature.title} className="product-image-card" style={{ '--product-image': `url(${feature.image})` }}>
                <div className="product-image-content">
                  <span>{feature.eyebrow}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="product-tier-ladder glass-panel">
            <div>
              <span className="section-label">Tier Mapping</span>
              <h3>Choose the implementation depth before choosing the module.</h3>
              <p>Each product can run as a repair sprint, full buildout, visibility expansion, conversion layer, or scale retainer.</p>
            </div>
            <div className="tier-ladder-grid">
              {PACKAGE_TIERS.map((pkg, idx) => {
                const meta = TIER_META[idx];
                return (
                  <button key={pkg.id} className={`tier-ladder-card ${pkg.popular ? 'popular' : ''}`} onClick={() => handleDiscoveryPackageSelect(pkg.name)}>
                    <span>{meta.code}</span>
                    <strong>{meta.stage}</strong>
                    <small>{pkg.name}</small>
                    <i style={{ '--tier-level': `${meta.level}%` }} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Systems Grid */}
          <div className="systems-grid">
            {filteredSystems.map(sys => {
              // icon/badge color mapping
              let styleClass = 'tag-foundation';
              if (sys.familyId === 'website') styleClass = 'tag-website';
              if (sys.familyId === 'visibility') styleClass = 'tag-visibility';
              if (sys.familyId === 'trust') styleClass = 'tag-trust';
              if (sys.familyId === 'leads') styleClass = 'tag-leads';
              if (sys.familyId === 'ops') styleClass = 'tag-ops';

              const parentFamilyName = PRODUCT_FAMILIES.find(f => f.id === sys.familyId)?.name || 'Product System';

              return (
                <div key={sys.id} className="system-card glass-panel fade-in">
                  <div className="system-card-top">
                    <span className={`system-tag ${styleClass}`}>{parentFamilyName}</span>
                    <h3>{sys.name}</h3>
                    <p className="system-job"><strong>Problem/Job:</strong> {sys.job}</p>
                  </div>
                  <div>
                    <div className="system-outcome">
                      <strong>Outcome:</strong> {sys.outcome}
                    </div>
                    <div className="system-card-cta" onClick={() => handleDiscoveryPackageSelect('Custom Plan')}>
                      Select for discovery <ChevronRight size={14} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. TIERS / PACKAGES SECTION */}
      {route === '/pricing' && (
        <div className="fade-in">
          {/* PACKAGE TIERS */}
          <section className="section-wrapper">
            <div className="section-hdr">
              <span className="section-label">Investment Tiers</span>
              <h2 className="section-title">Package Tiers</h2>
              <p className="section-subtitle">Select the growth sprint that matches your business priority and operational bottleneck.</p>
            </div>
            <div className="packages-grid tier-highlight-grid">
              {PACKAGE_TIERS.map((pkg, idx) => {
                const meta = TIER_META[idx];
                return (
                <div key={pkg.id} className={`package-card glass-panel ${pkg.popular ? 'popular' : ''}`}>
                  {pkg.popular && <div className="popular-badge">Recommended Starting Plan</div>}
                  <div className="tier-code-row">
                    <span>{meta.code}</span>
                    <strong>{meta.stage}</strong>
                  </div>
                  <div className="tier-meter" style={{ '--tier-level': `${meta.level}%` }}><span /></div>
                  <div className="package-hdr">
                    <span className="package-badge">Growth Tier</span>
                    <h3 className="package-name">{pkg.name}</h3>
                    <p className="package-desc"><strong>Best for:</strong> {pkg.bestFor}</p>
                  </div>
                  <ul className="package-includes">
                    {pkg.includes.map((inc, i) => (
                      <li key={i}>{inc}</li>
                    ))}
                  </ul>
                  <button className="package-cta" onClick={() => handleDiscoveryPackageSelect(pkg.name)}>
                    Select &amp; Qualify
                  </button>
                </div>
                );
              })}
            </div>
          </section>

          {/* WEBSITE FEATURE TIERS */}
          <section className="section-wrapper">
            <div className="section-hdr">
              <span className="section-label">Website Feature System</span>
              <h2 className="section-title">Website Feature Tiers</h2>
              <p className="section-subtitle">We build feature integration modules based on your monthly terms or standard base requirements.</p>
            </div>
            <div className="table-wrapper">
              <table className="tiers-table">
                <thead>
                  <tr>
                    <th>Tier Class</th>
                    <th>Add-On / Range Price</th>
                    <th>Module Capabilities Included</th>
                  </tr>
                </thead>
                <tbody>
                  {FEATURE_TIERS.map((ft, idx) => (
                    <tr key={idx}>
                      <td className="tier-highlight">{ft.tier}</td>
                      <td>{ft.addon}</td>
                      <td>{ft.features}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Expandable feature catalog */}
            <div className="section-hdr" style={{ margin: '4rem auto 2rem' }}>
              <h3 className="section-title" style={{ fontSize: '1.75rem' }}>Feature Catalog</h3>
              <p className="section-subtitle">Standard complexity, add-on cost status, and product job details for each module.</p>
            </div>
            <div className="feature-catalog-grid">
              {FEATURE_CATALOG.map(feat => {
                const isExpanded = expandedFeature === feat.id;
                return (
                  <div 
                    key={feat.id} 
                    className="feature-catalog-card glass-panel"
                    onClick={() => setExpandedFeature(isExpanded ? null : feat.id)}
                  >
                    <div className="catalog-hdr">
                      <h4 className="catalog-title">{feat.name}</h4>
                      <div className="catalog-meta">
                        <span className="meta-pill meta-tier">{feat.tier}</span>
                        <span className="meta-pill meta-complexity">{feat.complexity}</span>
                      </div>
                    </div>
                    <div className="catalog-body">
                      <p>{feat.purpose}</p>
                      {isExpanded && (
                        <div className="catalog-add-on fade-in" style={{ marginTop: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.5rem' }}>
                          <strong>Add-On Cost Status:</strong> {feat.addon}
                        </div>
                      )}
                    </div>
                    <div style={{ textAlign: 'right', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                      {isExpanded ? 'Collapse' : 'Details'}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* REPORTING / PROOF SECTION */}
          <section className="section-wrapper">
            <div className="section-hdr">
              <span className="section-label">Measurable Outcomes</span>
              <h2 className="section-title">Analytics &amp; Reporting Performance</h2>
              <p className="section-subtitle">The specific categories, checkpoints, and benchmark metrics Gemfield tracks for operations.</p>
            </div>
            <div className="metrics-tabs">
              {Object.keys(REPORTING_METRICS).map(group => (
                <button 
                  key={group}
                  className={`metrics-tab ${selectedMetricGroup === group ? 'active' : ''}`}
                  onClick={() => setSelectedMetricGroup(group)}
                >
                  {group.replace('_', ' ').toUpperCase()}
                </button>
              ))}
            </div>
            <div className="metrics-showcase">
              {REPORTING_METRICS[selectedMetricGroup].map((met, idx) => {
                const MetricIcon = met.icon;
                return (
                  <div key={idx} className="metric-card glass-panel fade-in">
                    <div className="metric-icon"><MetricIcon size={22} strokeWidth={1.9} /></div>
                    <div className="mock-val">{met.value}</div>
                    <div className="metric-label">{met.label}</div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* 4. DISCOVERY CALL FLOW */}
      {route === '/discovery' && (
        <div className="section-wrapper fade-in">
          <div className="discovery-container">
            {/* Steps form panel */}
            <div className="discovery-flow-box glass-panel">
              <div className="discovery-hdr">
                <span className="step-indicator">Step {discoveryStep} of 4</span>
                <h2 className="step-title">
                  {discoveryStep === 1 && "Prospect Business Profile"}
                  {discoveryStep === 2 && "Primary Pipeline Gaps"}
                  {discoveryStep === 3 && "Tools & Package Alignment"}
                  {discoveryStep === 4 && "Select Discovery Slot"}
                </h2>
                <p className="section-subtitle">Help call agents identify high-priority operational leaks.</p>
              </div>

              {/* Step 1: Business Profile */}
              {discoveryStep === 1 && (
                <div className="fade-in">
                  <div className="form-group">
                    <label className="form-label">Business Name *</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="e.g. Pro Plumbing Services"
                      value={discoveryData.businessName}
                      onChange={(e) => setDiscoveryData({...discoveryData, businessName: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Contact Person *</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="John Doe"
                      value={discoveryData.contactName}
                      onChange={(e) => setDiscoveryData({...discoveryData, contactName: e.target.value})}
                    />
                  </div>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input 
                        type="email" 
                        className="form-control" 
                        placeholder="john@proplumbing.com"
                        value={discoveryData.email}
                        onChange={(e) => setDiscoveryData({...discoveryData, email: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="(555) 019-2834"
                        value={discoveryData.phone}
                        onChange={(e) => setDiscoveryData({...discoveryData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Website URL</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="https://proplumbing.com"
                      value={discoveryData.websiteUrl}
                      onChange={(e) => setDiscoveryData({...discoveryData, websiteUrl: e.target.value})}
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Gaps & Problems */}
              {discoveryStep === 2 && (
                <div className="fade-in">
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">Business Type / Industry</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="e.g. HVAC, Dental Clinic, Legal"
                        value={discoveryData.industry}
                        onChange={(e) => setDiscoveryData({...discoveryData, industry: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Service Area (locations)</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="e.g. Chicago Metro"
                        value={discoveryData.serviceArea}
                        onChange={(e) => setDiscoveryData({...discoveryData, serviceArea: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Current Biggest Problems (Select Gaps)</label>
                    <div className="problems-select-grid">
                      {[
                        'Not enough leads',
                        'Weak website conversion',
                        'Poor local visibility',
                        'Weak reviews/reputation',
                        'Slow follow-up',
                        'No tracking/reporting',
                        'Need AI/search visibility',
                        'Need custom integration/API'
                      ].map(prob => {
                        const isSelected = discoveryData.problems.includes(prob);
                        return (
                          <div 
                            key={prob}
                            className={`problem-opt ${isSelected ? 'selected' : ''}`}
                            onClick={() => toggleProblem(prob)}
                          >
                            {prob}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Package & Tools */}
              {discoveryStep === 3 && (
                <div className="fade-in">
                  <div className="form-group">
                    <label className="form-label">Interested Growth Package</label>
                    <select 
                      className="form-control" 
                      style={{ background: 'var(--bg-surface)' }}
                      value={discoveryData.package}
                      onChange={(e) => setDiscoveryData({...discoveryData, package: e.target.value})}
                    >
                      <option value="">-- Choose Package --</option>
                      {PACKAGE_TIERS.map(p => (
                        <option key={p.id} value={p.name}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Current Systems / Software Tools Used</label>
                    <div className="form-grid-2" style={{ gap: '0.75rem' }}>
                      <input 
                        type="text" 
                        placeholder="Website CMS (e.g. WordPress, Wix)" 
                        className="form-control"
                        value={discoveryData.tools.website}
                        onChange={(e) => setDiscoveryData({
                          ...discoveryData, 
                          tools: { ...discoveryData.tools, website: e.target.value }
                        })}
                      />
                      <input 
                        type="text" 
                        placeholder="CRM System (e.g. HubSpot)" 
                        className="form-control"
                        value={discoveryData.tools.crm}
                        onChange={(e) => setDiscoveryData({
                          ...discoveryData, 
                          tools: { ...discoveryData.tools, crm: e.target.value }
                        })}
                      />
                      <input 
                        type="text" 
                        placeholder="Booking Calendar Tool" 
                        className="form-control"
                        value={discoveryData.tools.booking}
                        onChange={(e) => setDiscoveryData({
                          ...discoveryData, 
                          tools: { ...discoveryData.tools, booking: e.target.value }
                        })}
                      />
                      <input 
                        type="text" 
                        placeholder="Analytics Platforms" 
                        className="form-control"
                        value={discoveryData.tools.analytics}
                        onChange={(e) => setDiscoveryData({
                          ...discoveryData, 
                          tools: { ...discoveryData.tools, analytics: e.target.value }
                        })}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Booking & Notes */}
              {discoveryStep === 4 && (
                <div className="fade-in">
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">Preferred Date</label>
                      <input 
                        type="date" 
                        className="form-control"
                        value={discoveryData.preferredDate}
                        onChange={(e) => setDiscoveryData({...discoveryData, preferredDate: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                    <label className="form-label">Preferred Time Slot</label>
                      <input 
                        type="time" 
                        className="form-control"
                        value={discoveryData.preferredTime}
                        onChange={(e) => setDiscoveryData({...discoveryData, preferredTime: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Additional notes for Call Agent</label>
                    <textarea 
                      className="form-control" 
                      rows={3} 
                      placeholder="Specify call agent hints or custom expectations..."
                      value={discoveryData.notes}
                      onChange={(e) => setDiscoveryData({...discoveryData, notes: e.target.value})}
                    />
                  </div>
                </div>
              )}

              <div className="flow-navigation">
                {discoveryStep > 1 ? (
                  <button className="btn-secondary" onClick={() => setDiscoveryStep(discoveryStep - 1)}>
                    Previous Step
                  </button>
                ) : <div />}

                {discoveryStep < 4 ? (
                  <button className="btn-primary" onClick={() => setDiscoveryStep(discoveryStep + 1)}>
                    Next Step <ArrowRight size={14} style={{ marginLeft: '4px' }} />
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button className="btn-secondary" onClick={() => handleDiscoverySubmit('queue')}>
                      Send to Queue
                    </button>
                    <button className="btn-primary" onClick={() => handleDiscoverySubmit('booking')}>
                      Continue to Booking
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Live summary side card */}
            <div className="discovery-summary-box glass-panel">
              <h3 className="summary-title">Discovery Summary</h3>
              <div className="summary-detail">
                <div className="summary-row">
                  <span className="summary-lbl">Business Name:</span>
                  <span className="summary-val">{discoveryData.businessName || '-'}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-lbl">Contact Person:</span>
                  <span className="summary-val">{discoveryData.contactName || '-'}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-lbl">Email:</span>
                  <span className="summary-val">{discoveryData.email || '-'}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-lbl">Phone:</span>
                  <span className="summary-val">{discoveryData.phone || '-'}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-lbl">Gap Problems:</span>
                  <span className="summary-val" style={{ textAlign: 'right', maxWidth: '180px' }}>
                    {discoveryData.problems.length > 0 ? discoveryData.problems.join(', ') : 'None selected'}
                  </span>
                </div>
                <div className="summary-row">
                  <span className="summary-lbl">Starting Package:</span>
                  <span className="summary-val">{discoveryData.package || prefilledPackage || 'Custom Plan'}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-lbl">Schedule:</span>
                  <span className="summary-val">
                    {discoveryData.preferredDate ? `${discoveryData.preferredDate} @ ${discoveryData.preferredTime || 'slot'}` : '-'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. BOOKING PAGE */}
      {route === '/booking' && (
        <div className="booking-page fade-in">
          <section className="booking-hero">
            <div className="booking-copy">
              <div className="system-status"><span /> SYSTEM_ACTIVE: DISCOVERY_READY</div>
              <h1>Scale Your <span>Infrastructure</span> with Precision.</h1>
              <p>Schedule a technical discovery call with Gemfield. We audit the growth stack, identify bottlenecks, and map a high-performance implementation roadmap for your service business.</p>

              <div className="booking-testimonial">
                <div className="testimonial-stars">*****</div>
                <p>"Gemfield did not just improve the website. They gave us a measurable operating system for leads, reviews, follow-up, and booked opportunities."</p>
                <div className="testimonial-author">
                  <div>MC</div>
                  <span><strong>Marcus Chen</strong><small>Owner, Nexis Systems</small></span>
                </div>
              </div>
            </div>

            <form className="booking-terminal" onSubmit={handleBookingSubmit}>
              <div className="terminal-header">
                <div><Calendar size={17} /> COMMAND_INTERFACE: SCHEDULE_MODULE</div>
                <span><i /> <i /> <i /></span>
              </div>

              <div className="terminal-body">
                <div className="terminal-calendar">
                  <div className="terminal-title-row">
                    <strong>JUNE_2026</strong>
                    <span><button type="button">&lt;</button><button type="button">&gt;</button></span>
                  </div>
                  <div className="calendar-weekdays">
                    {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => <span key={day}>{day}</span>)}
                  </div>
                  <div className="calendar-grid">
                    {BOOKING_DAYS.map(day => (
                      <button
                        type="button"
                        key={day}
                        className={bookingData.preferredDate === `2026-06-${day}` || (!bookingData.preferredDate && day === '10') ? 'selected' : ''}
                        onClick={() => setBookingData({ ...bookingData, preferredDate: `2026-06-${day}` })}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="terminal-slots">
                  <strong>AVAILABLE_SLOTS (GMT-5)</strong>
                  {BOOKING_SLOTS.map(slot => (
                    <button
                      type="button"
                      key={slot}
                      className={bookingData.preferredTime === slot || (!bookingData.preferredTime && slot === '10:30 AM') ? 'selected' : ''}
                      onClick={() => setBookingData({ ...bookingData, preferredTime: slot })}
                    >
                      &gt;&gt; {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="terminal-fields">
                <input required placeholder="Full name" value={bookingData.name} onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })} />
                <input required type="email" placeholder="Email address" value={bookingData.email} onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })} />
                <input required placeholder="Company name" value={bookingData.company} onChange={(e) => setBookingData({ ...bookingData, company: e.target.value })} />
                <select value={bookingData.packageInterest} onChange={(e) => setBookingData({ ...bookingData, packageInterest: e.target.value })}>
                  <option value="">Select growth tier</option>
                  {PACKAGE_TIERS.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                </select>
              </div>

              <div className="terminal-footer-row">
                <div>
                  <span>SELECTED_PARAMETERS:</span>
                  <strong>{bookingData.preferredDate || '2026-06-10'} // {bookingData.preferredTime || '10:30 AM'}</strong>
                </div>
                <button type="submit">INITIALIZE_CALL_SEQUENCE</button>
              </div>

              <div className="terminal-meta">
                <span>Uptime: <strong>99.98%</strong></span>
                <span>Avg_Latency: <strong>42ms</strong></span>
                <span>ENCRYPTED_ENDPOINT_V2.1</span>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* 6. THANK YOU / CONFIRMATION STATE */}
      {route === '/thank-you' && (
        <div className="section-wrapper fade-in">
          <div className="thank-you-card glass-panel">
            <Check className="success-icon" size={48} />
            <h2>Thank You!</h2>
            
            {bookingConfirmed ? (
              <div>
                <p>Your discovery session slot is pre-booked and sent to our strategic team. We will send a calendar invitation soon.</p>
                <div className="discovery-summary-box" style={{ background: 'var(--bg-surface-elevated)', textAlign: 'left', marginTop: '1.5rem' }}>
                  <h4 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Confirmed Details:</h4>
                  <p><strong>Contact Name:</strong> {bookingConfirmed.name}</p>
                  <p><strong>Company:</strong> {bookingConfirmed.company}</p>
                  <p><strong>Email Address:</strong> {bookingConfirmed.email}</p>
                  <p><strong>Interest Tier:</strong> {bookingConfirmed.packageInterest || 'Custom Plan'}</p>
                  <p><strong>Scheduled Slot:</strong> {bookingConfirmed.preferredDate || 'TBD'} at {bookingConfirmed.preferredTime || 'TBD'} ({bookingConfirmed.timezone})</p>
                  <p><strong>Consultation Focus:</strong> {bookingConfirmed.callType}</p>
                </div>
              </div>
            ) : (
              <div>
                <p>Prospect has been logged into the system pipeline queue.</p>
                <div className="discovery-summary-box" style={{ background: 'var(--bg-surface-elevated)', textAlign: 'left', marginTop: '1.5rem' }}>
                  <h4 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Discovery Record:</h4>
                  <p><strong>Business Name:</strong> {discoveryData.businessName}</p>
                  <p><strong>Agent status:</strong> {discoveryStatus}</p>
                  <p><strong>Package Choice:</strong> {discoveryData.package || 'Custom plan'}</p>
                  <p><strong>Identified Gaps:</strong> {discoveryData.problems.join(', ')}</p>
                </div>
              </div>
            )}

            <button className="btn-primary" style={{ marginTop: '2rem' }} onClick={() => {
              setBookingConfirmed(null);
              setDiscoveryData({
                businessName: '',
                contactName: '',
                email: '',
                phone: '',
                websiteUrl: '',
                industry: '',
                serviceArea: '',
                problems: [],
                package: '',
                tools: { website: '', crm: '', booking: '', analytics: '', ads: '' },
                preferredDate: '',
                preferredTime: '',
                notes: ''
              });
              setBookingData({
                name: '',
                email: '',
                phone: '',
                company: '',
                website: '',
                packageInterest: '',
                preferredDate: '',
                preferredTime: '',
                timezone: 'UTC-5 (EST)',
                callType: 'Discovery Call',
                message: ''
              });
              handleRoute('/');
            }}>
              Return to Homepage
            </button>
          </div>
        </div>
      )}

      {/* ==================== FOOTER ==================== */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="logo">
            <Layers className="logo-green" size={20} />
            <span>Gemfield<span className="logo-green"> Consulting</span></span>
          </div>
          <ul className="footer-links">
            <li className="footer-link" onClick={() => handleRoute('/')} style={{ cursor: 'pointer' }}>Home</li>
            <li className="footer-link" onClick={() => handleRoute('/products')} style={{ cursor: 'pointer' }}>Products</li>
            <li className="footer-link" onClick={() => handleRoute('/pricing')} style={{ cursor: 'pointer' }}>Pricing</li>
            <li className="footer-link" onClick={() => handleRoute('/discovery')} style={{ cursor: 'pointer' }}>Discovery</li>
          </ul>
        </div>
        <div className="footer-copy">
          &copy; {new Date().getFullYear()} Gemfield Consulting. Done-for-you digital growth infrastructure systems for service-based companies. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
