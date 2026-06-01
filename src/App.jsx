import { useState, useEffect } from 'react';
import { ArrowRight, Star, Check, X, Menu, ChevronDown, Home, Bot, GitMerge, Search, Users, Laptop, BarChart3, Target, Rocket, Settings, BarChart } from 'lucide-react';
import './App.css';

// ==========================================
// BUSINESS DATA
// ==========================================
const LOGOS = [
  { name: 'Mercury', slug: 'mercury' },
  { name: 'Northbeam', slug: 'northbeam' },
  { name: 'clearloop', slug: 'clearloop', icon: 'C' },
  { name: 'ElevateOS', slug: 'elevate', icon: 'E' },
  { name: 'Haus', slug: 'haus' },
  { name: 'Acme Corp', slug: 'acme' }
];

const SERVICES = [
  {
    icon: <Bot size={24} className="cyan-glow-icon" />,
    colorClass: 'cyan-circle',
    title: 'AI Automation',
    desc: 'Automate busywork, qualify leads, and scale operations with AI-powered systems.'
  },
  {
    icon: <GitMerge size={24} className="purple-glow-icon" />,
    colorClass: 'purple-circle',
    title: 'Sales Funnels',
    desc: 'High-converting funnels that turn traffic into pipeline and customers.'
  },
  {
    icon: <Search size={24} className="pink-glow-icon" />,
    colorClass: 'pink-circle',
    title: 'SEO / AEO / GEO',
    desc: 'Rank everywhere. Drive organic demand across search and AI platforms.'
  },
  {
    icon: <Users size={24} className="blue-glow-icon" />,
    colorClass: 'blue-circle',
    title: 'CRM & Systems',
    desc: 'Implement and optimize CRMs and systems that improve velocity and scale.'
  },
  {
    icon: <Laptop size={24} className="purple-glow-icon" />,
    colorClass: 'purple-circle',
    title: 'Websites',
    desc: 'Fast, high-converting websites built for performance and scale.'
  },
  {
    icon: <BarChart3 size={24} className="pink-glow-icon" />,
    colorClass: 'pink-circle',
    title: 'Operational Optimization',
    desc: 'Data-driven strategies that align marketing, sales, and operations.'
  }
];

const STATS = [
  { val: '$247M+', label: 'Revenue Generated' },
  { val: '3.8M+', label: 'Leads Generated' },
  { val: '8.7%', label: 'Average Conversion Lift' },
  { val: '42%', label: 'Avg. CAC Reduction' },
  { val: '91%', label: 'Client Retention Rate' }
];

const PROCESS_STEPS = [
  {
    num: 1,
    colorClass: 'cyan-num',
    icon: <Target size={24} className="cyan-glow-icon" />,
    title: 'Discover & Diagnose',
    desc: 'We analyze your business, market, and data to uncover the highest leverage opportunities.'
  },
  {
    num: 2,
    colorClass: 'purple-num',
    icon: <Rocket size={24} className="purple-glow-icon" />,
    title: 'Strategize & Plan',
    desc: 'We design a custom growth strategy, roadmap, and system architecture tailored to you.'
  },
  {
    num: 3,
    colorClass: 'pink-num',
    icon: <Settings size={24} className="pink-glow-icon" />,
    title: 'Build & Implement',
    desc: 'We build, integrate, and launch the systems and campaigns that drive results.'
  },
  {
    num: 4,
    colorClass: 'green-num',
    icon: <BarChart size={24} className="green-glow-icon" />,
    title: 'Optimize & Scale',
    desc: 'We test, measure, and optimize continuously to compound growth over time.'
  }
];

// Avatars for social proof
const AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80'
];

// Intake scheduler choices
const SCHEDULER_GAPS = [
  'Weak website conversion',
  'Not enough qualified leads',
  'Slow follow-up',
  'Poor local visibility',
  'No tracking or reporting',
  'Manual admin bottlenecks'
];

const SCHEDULER_PACKAGES = [
  'Foundation Sprint Package',
  'Growth System Overhaul',
  'Revenue Conversion & Automation',
  'Custom Enterprise Integration'
];

// Logo SVG component
const LogoSvg = () => (
  <svg viewBox="0 0 64 64" className="logo-diamond-svg" aria-hidden="true">
    <defs>
      <linearGradient id="logo-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00f0ff" />
        <stop offset="100%" stopColor="#0055ff" />
      </linearGradient>
      <linearGradient id="logo-pink" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff007f" />
        <stop offset="100%" stopColor="#7000ff" />
      </linearGradient>
    </defs>
    <path d="M32 4.5 59.5 32 32 59.5 4.5 32 32 4.5Z" fill="none" stroke="url(#logo-cyan)" strokeWidth="4" strokeLinejoin="round" />
    <path d="M31.8 53.5 10.5 32 22.2 20.3" fill="none" stroke="url(#logo-pink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M40.2 22.8 30.3 22.8 22.4 30.7 22.4 38.2 31.8 47.6 43.6 35.8 43.6 31.4 34.8 31.4" fill="none" stroke="url(#logo-cyan)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M32 30.7 37.8 36.5 32.2 42.1" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.72" />
  </svg>
);

// Diamond SVG component (Hero & CTA)
const GemSvg = ({ size = 400 }) => (
  <svg viewBox="0 0 400 400" className="hero-diamond-svg" width={size} height={size}>
    <defs>
      <radialGradient id="gem-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.62" />
        <stop offset="42%" stopColor="#ff007f" stopOpacity="0.26" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="facet-cyan" x1="15%" y1="10%" x2="85%" y2="100%">
        <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#006dff" stopOpacity="0.18" />
      </linearGradient>
      <linearGradient id="facet-pink" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff007f" stopOpacity="0.78" />
        <stop offset="100%" stopColor="#7b00ff" stopOpacity="0.2" />
      </linearGradient>
      <linearGradient id="facet-white" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.2" />
      </linearGradient>
      <linearGradient id="line-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00f0ff" />
        <stop offset="100%" stopColor="#0055ff" />
      </linearGradient>
      <linearGradient id="line-pink" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff007f" />
        <stop offset="100%" stopColor="#aa00ff" />
      </linearGradient>
    </defs>
    <circle cx="205" cy="224" r="176" fill="url(#gem-glow)" filter="blur(22px)" />
    <ellipse cx="205" cy="301" rx="88" ry="24" fill="#00f0ff" opacity="0.34" filter="blur(15px)" />
    <ellipse cx="246" cy="282" rx="82" ry="36" fill="#ff007f" opacity="0.28" filter="blur(18px)" />

    <polygon points="72,158 128,102 271,102 332,158 204,300" fill="rgba(3, 12, 28, 0.34)" stroke="url(#line-cyan)" strokeWidth="2" />
    <polygon points="72,158 128,102 156,158" fill="url(#facet-pink)" stroke="url(#line-pink)" strokeWidth="1.45" />
    <polygon points="128,102 186,102 156,158" fill="url(#facet-cyan)" stroke="url(#line-cyan)" strokeWidth="1.3" />
    <polygon points="186,102 225,102 204,158 156,158" fill="url(#facet-white)" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.15" />
    <polygon points="225,102 271,102 246,158 204,158" fill="url(#facet-cyan)" stroke="url(#line-cyan)" strokeWidth="1.3" />
    <polygon points="271,102 332,158 246,158" fill="url(#facet-pink)" stroke="url(#line-pink)" strokeWidth="1.45" />

    <polygon points="72,158 156,158 204,300" fill="rgba(255, 0, 127, 0.18)" stroke="url(#line-pink)" strokeWidth="1.35" />
    <polygon points="156,158 204,158 204,300" fill="rgba(255, 255, 255, 0.16)" stroke="#ffffff" strokeOpacity="0.58" strokeWidth="1.15" />
    <polygon points="204,158 246,158 204,300" fill="rgba(0, 240, 255, 0.24)" stroke="url(#line-cyan)" strokeWidth="1.35" />
    <polygon points="246,158 332,158 204,300" fill="rgba(0, 110, 255, 0.15)" stroke="url(#line-pink)" strokeWidth="1.35" />
    <polyline points="128,102 156,158 204,300 246,158 271,102" fill="none" stroke="rgba(255,255,255,0.54)" strokeWidth="1.1" />
    <polyline points="72,158 156,158 204,158 246,158 332,158" fill="none" stroke="rgba(0,240,255,0.68)" strokeWidth="1.1" />
  </svg>
);

// Intake Scheduler Modal Component
const DiscoveryModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    businessName: '',
    contactName: '',
    email: '',
    phone: '',
    websiteUrl: '',
    gaps: [],
    package: '',
    notes: ''
  });

  if (!isOpen) return null;

  const handleNext = () => setStep(s => s + 1);
  const handlePrev = () => setStep(s => s - 1);

  const handleToggleGap = (gap) => {
    setFormData(prev => ({
      ...prev,
      gaps: prev.gaps.includes(gap)
        ? prev.gaps.filter(g => g !== gap)
        : [...prev.gaps, gap]
    }));
  };

  const handleFieldChange = (field, val) => {
    setFormData(prev => ({ ...prev, [field]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const canGoNext = () => {
    if (step === 1) return formData.businessName && formData.contactName && formData.email;
    if (step === 2) return formData.gaps.length > 0;
    return true;
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content glassmorphism">
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {submitted ? (
          <div className="success-state">
            <div className="success-icon-wrap">
              <Check size={40} className="success-icon" />
            </div>
            <h2>Discovery Profile Queued</h2>
            <p>
              Your intake profile has been logged. Our specialists will analyze your website and current systems prior to outreach.
            </p>
            <div className="success-summary">
              <div><strong>Business Name:</strong> {formData.businessName}</div>
              <div><strong>Contact:</strong> {formData.contactName}</div>
              <div><strong>System Gaps:</strong> {formData.gaps.join(', ')}</div>
            </div>
            <button className="btn-cyan font-bold w-full mt-6 py-3 rounded-md" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="modal-header">
              <span className="step-badge">Step {step} of 3</span>
              <h2>Growth Intake System</h2>
              <p>Provide context to help our engineers identify leaks in your operations.</p>
            </div>

            {step === 1 && (
              <div className="step-pane">
                <div className="field-group">
                  <label htmlFor="modal-biz-name">Business Name *</label>
                  <input
                    id="modal-biz-name"
                    type="text"
                    required
                    placeholder="e.g. Acme Corp"
                    value={formData.businessName}
                    onChange={(e) => handleFieldChange('businessName', e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="modal-contact-name">Contact Person *</label>
                  <input
                    id="modal-contact-name"
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.contactName}
                    onChange={(e) => handleFieldChange('contactName', e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="modal-email">Email Address *</label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                  />
                </div>
                <div className="field-group-row">
                  <div className="field-group">
                    <label htmlFor="modal-phone">Phone Number</label>
                    <input
                      id="modal-phone"
                      type="tel"
                      placeholder="(555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="modal-web-url">Website URL</label>
                    <input
                      id="modal-web-url"
                      type="url"
                      placeholder="https://example.com"
                      value={formData.websiteUrl}
                      onChange={(e) => handleFieldChange('websiteUrl', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="step-pane">
                <label className="field-title-label">Select Current Operational Gaps *</label>
                <div className="gaps-selector-grid">
                  {SCHEDULER_GAPS.map(gap => (
                    <button
                      key={gap}
                      type="button"
                      className={`gap-selector-card ${formData.gaps.includes(gap) ? 'active' : ''}`}
                      onClick={() => handleToggleGap(gap)}
                    >
                      <span className="dot"></span>
                      <span>{gap}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="step-pane">
                <div className="field-group">
                  <label htmlFor="modal-package">Preferred Integration Tier</label>
                  <select
                    id="modal-package"
                    value={formData.package}
                    onChange={(e) => handleFieldChange('package', e.target.value)}
                  >
                    <option value="">Custom Plan / Undecided</option>
                    {SCHEDULER_PACKAGES.map(pkg => (
                      <option key={pkg} value={pkg}>{pkg}</option>
                    ))}
                  </select>
                </div>
                <div className="field-group">
                  <label htmlFor="modal-notes">Additional Context</label>
                  <textarea
                    id="modal-notes"
                    rows={4}
                    placeholder="Tell us about your team, tech stack, or major scaling blocks..."
                    value={formData.notes}
                    onChange={(e) => handleFieldChange('notes', e.target.value)}
                  />
                </div>
              </div>
            )}

            <div className="modal-actions mt-8">
              {step > 1 ? (
                <button type="button" className="btn-secondary" onClick={handlePrev}>
                  Back
                </button>
              ) : (
                <span />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  className="btn-cyan"
                  disabled={!canGoNext()}
                  onClick={handleNext}
                >
                  Continue <ArrowRight size={16} />
                </button>
              ) : (
                <button type="submit" className="btn-cyan" disabled={!canGoNext()}>
                  Book Strategy Call <Check size={16} />
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

// Custom Cursor Dot component
const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const handleHover = (e) => {
      const target = e.target.closest('button, a, .clickable-element, select, input, textarea');
      if (target) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseover', handleHover);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleHover);
    };
  }, []);

  return (
    <>
      <div
        className={`custom-cursor-dot ${hovered ? 'hover' : ''}`}
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      />
      <div
        className={`custom-cursor-circle ${hovered ? 'hover' : ''}`}
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      />
    </>
  );
};

// Main App component containing 100% precise replica of the original layout design
function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="gemfield-page">
      <CustomCursor />

      {/* Background radial glowing effects */}
      <div className="bg-glow bg-glow-blue" />
      <div className="bg-glow bg-glow-purple" />
      <div className="noise-overlay" />

      {/* 1. Header (Navbar) */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#" className="logo-group" onClick={() => setIsMobileMenuOpen(false)}>
            <LogoSvg />
            <div className="logo-text">
              <span className="logo-brand">GEMFIELD</span>
              <span className="logo-sub">CONSULTING</span>
            </div>
          </a>

          <div className="nav-links">
            <div className="nav-link-dropdown clickable-element">
              <span>Services</span>
              <ChevronDown size={14} />
            </div>
            <a href="#services" className="nav-link clickable-element">Industries</a>
            <a href="#case-studies" className="nav-link clickable-element">Case Studies</a>
            <a href="#about" className="nav-link clickable-element">About</a>
            <a href="#insights" className="nav-link clickable-element">Insights</a>
          </div>

          <div className="nav-cta-group">
            <button className="btn-cyan btn-nav clickable-element" onClick={() => setIsModalOpen(true)}>
              <span>Book Strategy Call</span>
              <ArrowRight size={16} />
            </button>
            <button className="btn-mobile-menu clickable-element" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="mobile-menu-pane glassmorphism">
            <a href="#services" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
            <a href="#services" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Industries</a>
            <a href="#case-studies" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Case Studies</a>
            <a href="#about" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>About</a>
            <a href="#insights" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Insights</a>
            <button className="btn-cyan w-full py-3 rounded-md mt-4" onClick={() => { setIsModalOpen(true); setIsMobileMenuOpen(false); }}>
              Book Strategy Call
            </button>
          </div>
        )}
      </nav>

      {/* 2. Hero Section */}
      <header className="hero-section">
        <div className="hero-container">
          {/* Hero Left Column */}
          <div className="hero-left">
            <div className="hero-tag-wrap">
              <span className="hero-tag-text">GROWTH. AUTOMATION. LEVERAGE.</span>
            </div>

            <h1 className="hero-heading">
              Strategy that scales.<br />
              <span className="text-gradient">Systems that deliver.</span>
            </h1>

            <p className="hero-copy">
              Gemfield Consulting helps ambitious companies build predictable growth engines with AI automation, high-converting funnels, modern systems, and a data-driven growth strategy.
            </p>

            <div className="hero-actions">
              <button className="btn-cyan btn-hero-primary clickable-element" onClick={() => setIsModalOpen(true)}>
                <span>Book Strategy Call</span>
                <ArrowRight size={18} />
              </button>
              <a href="#services" className="btn-outline btn-hero-secondary clickable-element">
                <span>Explore Services</span>
                <ArrowRight size={18} className="arrow-pink" />
              </a>
            </div>

            <div className="hero-social-proof">
              <div className="avatar-pile">
                {AVATARS.map((url, i) => (
                  <img key={i} src={url} alt={`User ${i + 1}`} className="avatar-circle" />
                ))}
              </div>
              <div className="proof-details">
                <div className="stars-row">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="star-icon" />
                  ))}
                </div>
                <p className="proof-text">
                  Trusted by operators and founders to drive real, measurable results.
                </p>
              </div>
            </div>
          </div>

          {/* Hero Right Column (Dashboard Widget & Crystal Gem) */}
          <div className="hero-right">
            <div className="dashboard-widget glassmorphism">
              {/* Sidebar with vertical navigation icons */}
              <div className="dash-sidebar">
                <div className="sidebar-logo">
                  <LogoSvg />
                </div>
                <div className="sidebar-icon active"><Home size={16} /></div>
                <div className="sidebar-icon"><BarChart3 size={15} /></div>
                <div className="sidebar-icon"><Users size={15} /></div>
                <div className="sidebar-icon"><Target size={15} /></div>
                <div className="sidebar-icon"><Settings size={15} /></div>
              </div>

              {/* Main dashboard container */}
              <div className="dash-main">
                <div className="dash-header">
                  <h3>Growth Overview</h3>
                  <div className="dash-select">
                    <span>This Month</span>
                    <ChevronDown size={14} />
                  </div>
                </div>

                <div className="dash-metrics-grid">
                  {/* Revenue Card */}
                  <div className="dash-metric-card">
                    <span className="metric-label">Revenue</span>
                    <div className="metric-val-wrap">
                      <span className="metric-val">$2.47M</span>
                      <span className="metric-change text-green">&#9650; 28.6%</span>
                    </div>
                    <span className="metric-comparison">vs last month</span>
                    <div className="metric-chart-container">
                      <svg viewBox="0 0 200 48" className="metric-chart">
                        <path d="M0 39 L22 33 L43 36 L62 25 L77 29 L96 14 L113 22 L132 9 L151 25 L171 13 L189 3 L200 0" fill="none" stroke="#00f0ff" strokeWidth="2.5" className="chart-glow-cyan" />
                      </svg>
                    </div>
                  </div>

                  {/* Leads Card */}
                  <div className="dash-metric-card">
                    <span className="metric-label">Leads Generated</span>
                    <div className="metric-val-wrap">
                      <span className="metric-val">3,842</span>
                      <span className="metric-change text-green">&#9650; 41.2%</span>
                    </div>
                    <span className="metric-comparison">vs last month</span>
                    <div className="metric-chart-container">
                      <svg viewBox="0 0 200 48" className="metric-chart">
                        <path d="M0 40 L21 38 L38 31 L55 34 L73 22 L91 27 L108 14 L127 24 L143 8 L164 19 L183 6 L200 0" fill="none" stroke="#b43cff" strokeWidth="2.5" className="chart-glow-pink" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="dash-row-grid mt-4">
                  {/* Conversion circular card */}
                  <div className="dash-mini-card">
                    <div className="mini-card-text">
                      <span className="mini-label">Conversion Rate</span>
                      <strong className="mini-val">8.71%</strong>
                      <span className="mini-change text-green">&#9650; 23.4%</span>
                    </div>
                    <div className="circular-chart-container">
                      <svg viewBox="0 0 36 36" className="circular-chart">
                        <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path className="circle circle-cyan" strokeDasharray="65, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      </svg>
                    </div>
                  </div>

                  {/* CAC circular card */}
                  <div className="dash-mini-card">
                    <div className="mini-card-text">
                      <span className="mini-label">CAC</span>
                      <strong className="mini-val">$42.18</strong>
                      <span className="mini-change text-purple">&#9660; 14.7%</span>
                    </div>
                    <div className="circular-chart-container">
                      <svg viewBox="0 0 36 36" className="circular-chart">
                        <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path className="circle circle-purple" strokeDasharray="45, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      </svg>
                    </div>
                  </div>

                  {/* Pipeline circular card */}
                  <div className="dash-mini-card">
                    <div className="mini-card-text">
                      <span className="mini-label">Pipeline Value</span>
                      <strong className="mini-val">$6.83M</strong>
                      <span className="mini-change text-green">&#9650; 31.8%</span>
                    </div>
                    <div className="circular-chart-container">
                      <svg viewBox="0 0 36 36" className="circular-chart">
                        <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path className="circle circle-pink" strokeDasharray="80, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Top Performing Channels */}
                <div className="dash-channels-block mt-4">
                  <h4>Top Performing Channels</h4>
                  <div className="channel-row">
                    <span className="channel-name">Organic Search</span>
                    <div className="channel-bar-container">
                      <div className="channel-bar bar-cyan" style={{ width: '42%' }} />
                    </div>
                    <span className="channel-percentage">42%</span>
                  </div>
                  <div className="channel-row">
                    <span className="channel-name">Paid Search</span>
                    <div className="channel-bar-container">
                      <div className="channel-bar bar-purple" style={{ width: '28%' }} />
                    </div>
                    <span className="channel-percentage">28%</span>
                  </div>
                  <div className="channel-row">
                    <span className="channel-name">Direct</span>
                    <div className="channel-bar-container">
                      <div className="channel-bar bar-pink" style={{ width: '18%' }} />
                    </div>
                    <span className="channel-percentage">18%</span>
                  </div>
                  <div className="channel-row">
                    <span className="channel-name">Referral</span>
                    <div className="channel-bar-container">
                      <div className="channel-bar bar-green" style={{ width: '12%' }} />
                    </div>
                    <span className="channel-percentage">12%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Glowing floating diamond graphic */}
            <div className="floating-gem-wrapper">
              <GemSvg size={220} />
            </div>
          </div>
        </div>
      </header>

      {/* 3. Trusted Logos bar */}
      <section className="logos-bar">
        <div className="logos-container">
          <div className="logos-sub">
            <strong>TRUSTED BY GROWING COMPANIES</strong>
            <span>FROM STARTUPS TO ENTERPRISES</span>
          </div>
          <div className="logos-grid">
            {LOGOS.map((logo, i) => (
              <div key={i} className={`logo-item logo-${logo.slug}`}>
                {logo.slug === 'northbeam' && (
                  <span className="northbeam-mark" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                )}
                {logo.slug === 'acme' && <span className="acme-mark" aria-hidden="true" />}
                {logo.icon && <span className="logo-icon">{logo.icon}</span>}
                <span className="logo-name">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. What We Do Section */}
      <section className="services-section-wrap" id="services">
        <div className="services-container">
          <div className="services-section-header">
            <span className="accent-pill">WHAT WE DO</span>
            <h2>End-to-end growth consulting built for today's operators</h2>
          </div>

          <div className="services-grid-list">
            {SERVICES.map((srv, i) => (
              <div key={i} className="srv-card glassmorphism clickable-element">
                <div className="srv-glow-underlay" />
                <div className={`srv-icon-container ${srv.colorClass}`}>
                  {srv.icon}
                </div>
                <h3>{srv.title}</h3>
                <p>{srv.desc}</p>
                <div className="srv-learn-more-link" onClick={() => setIsModalOpen(true)}>
                  <span>Learn more</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Real Numbers Stats Banner */}
      <section className="stats-banner-wrap">
        <div className="stats-banner glassmorphism">
          <div className="stats-left-intro">
            <h4>REAL NUMBERS.</h4>
            <h4>REAL IMPACT.</h4>
            <p>Results our clients achieve with the Gemfield approach.</p>
          </div>
          <div className="stats-right-data">
            {STATS.map((stat, i) => (
              <div key={i} className="stat-column">
                <strong className="stat-value">{stat.val}</strong>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Process Section */}
      <section className="process-section-wrap">
        <div className="process-container">
          <div className="process-section-header">
            <span className="accent-pill">OUR PROCESS</span>
            <h2>A proven framework for predictable growth</h2>
          </div>

          <div className="process-steps-row">
            {PROCESS_STEPS.map((step, i) => (
              <div key={i} className="step-card-box">
                {i > 0 && <div className="step-arrow-line">&rarr;</div>}
                <div className="step-card glassmorphism">
                  <div className="step-card-header">
                    <span className={`step-badge-circle ${step.colorClass}`}>{step.num}</span>
                    <div className="step-icon-wrap">{step.icon}</div>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Case Study Section */}
      <section className="case-study-section-wrap" id="case-studies">
        <div className="case-study-container">
          {/* Testimonial card */}
          <div className="testimonial-card glassmorphism">
            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=220&h=220&q=80"
              alt="Michael Carter"
              className="testimonial-portrait"
            />
            <div className="testimonial-copy">
              <span className="quote-mark">&ldquo;</span>
              <p className="testimonial-quote">
                Gemfield transformed our marketing and sales engine. Within 90 days, we saw a 3x increase in pipeline and our best quarter ever.
              </p>
              <div className="testimonial-author">
                <div className="author-details">
                  <strong className="author-name">Michael Carter</strong>
                  <span className="author-title">CEO, Northbeam</span>
                </div>
                <span className="author-brand-logo">Northbeam</span>
              </div>
            </div>
          </div>

          {/* Stats card */}
          <div className="case-study-stats-card glassmorphism">
            <div className="case-study-header">
              <span className="accent-pill">CASE STUDY</span>
              <h2>Northbeam: Scaling Pipeline with Smarter Systems</h2>
            </div>

            <div className="case-study-stats-grid">
              <div className="cs-stat-item">
                <strong className="cs-stat-val">312%</strong>
                <span className="cs-stat-label">Increase in Pipeline</span>
              </div>
              <div className="cs-stat-item">
                <strong className="cs-stat-val">2.4x</strong>
                <span className="cs-stat-label">More Qualified Leads</span>
              </div>
              <div className="cs-stat-item">
                <strong className="cs-stat-val">-41%</strong>
                <span className="cs-stat-label">CAC Reduction</span>
              </div>
              <div className="cs-stat-item">
                <strong className="cs-stat-val">9 Weeks</strong>
                <span className="cs-stat-label">To Full Implementation</span>
              </div>
            </div>

            <div className="case-study-action mt-6">
              <div className="cs-link clickable-element" onClick={() => setIsModalOpen(true)}>
                <span>View case study</span>
                <ArrowRight size={16} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Ready to scale CTA Box */}
      <section className="cta-banner-section">
        <div className="cta-banner glassmorphism">
          <div className="cta-gem-illust">
            <GemSvg size={140} />
          </div>
          <div className="cta-content-middle">
            <h2>Ready to scale with clarity and confidence?</h2>
            <p>Book a free strategy call and get a custom growth roadmap for your business.</p>
          </div>
          <div className="cta-button-right">
            <button className="btn-cyan btn-cta clickable-element" onClick={() => setIsModalOpen(true)}>
              <span>Book Strategy Call</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 9. Footer */}
      <footer className="footer-wrap" id="about">
        <div className="footer-top">
          <div className="footer-column footer-brand-column">
            <a href="#" className="logo-group">
              <LogoSvg />
              <div className="logo-text">
                <span className="logo-brand">GEMFIELD</span>
                <span className="logo-sub">CONSULTING</span>
              </div>
            </a>
            <p className="footer-bio">
              We help ambitious companies build systems, strategies, and engines for sustainable, scalable growth.
            </p>
            <div className="footer-socials">
              {['LinkedIn', 'Twitter', 'YouTube', 'Instagram'].map(social => (
                <a key={social} href="#" className="social-link clickable-element">{social}</a>
              ))}
            </div>
            <p className="footer-copyright mt-6">
              &copy; {new Date().getFullYear()} Gemfield Consulting. All rights reserved.
            </p>
          </div>

          <div className="footer-column">
            <h4>Services</h4>
            <ul>
              {['AI Automation', 'Sales Funnels', 'SEO/AEO/GEO', 'CRM & Systems', 'Websites', 'Operational Optimization', 'Growth Strategy'].map(item => (
                <li key={item}><a href="#services" className="clickable-element">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              {['About Us', 'Case Studies', 'Industries', 'Insights', 'Careers'].map(item => (
                <li key={item}><a href="#about" className="clickable-element">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h4>Resources</h4>
            <ul>
              {['Blog', 'Guides', 'Templates', 'Webinars', 'Tools'].map(item => (
                <li key={item}><a href="#insights" className="clickable-element">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-column footer-cta-column">
            <h4>Let's Build What's Next</h4>
            <p>Book a strategy call to discuss your goals and unlock your next stage of growth.</p>
            <div className="footer-underline-cta clickable-element" onClick={() => setIsModalOpen(true)}>
              <span>Book Strategy Call</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </footer>

      {/* Discovery intake modal */}
      <DiscoveryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

export default App;
