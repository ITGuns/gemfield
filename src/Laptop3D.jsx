import { useEffect, useRef } from 'react';

/* ── Gemfield Site Mockup (rendered inside the screen) ── */
const SiteMockup = () => (
  <div className="mock-site">
    {/* Nav */}
    <div className="mock-nav">
      <div className="mock-logo">
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none">
          <polygon points="12,1 23,7 23,17 12,23 1,17 1,7" stroke="#0066ff" strokeWidth="1.5" />
          <polygon points="12,6 18,9.5 18,14.5 12,18 6,14.5 6,9.5" fill="#0066ff" opacity="0.4" />
          <circle cx="12" cy="12" r="1.5" fill="#00aaff" />
        </svg>
        <span>GEMFIELD</span>
      </div>
      <div className="mock-nav-links">
        <span>Services</span><span>Pricing</span><span>About</span>
      </div>
      <div className="mock-btn">Book a Call</div>
    </div>

    {/* Hero */}
    <div className="mock-hero">
      <div className="mock-badge">● Growth · Automation · Leverage</div>
      <div className="mock-h1">Strategy that<br /><span>scales.</span></div>
      <div className="mock-p">AI automation, high-converting funnels,<br />and data-driven systems.</div>
      <div className="mock-actions">
        <div className="mock-cta-btn">Book Strategy Call →</div>
        <div className="mock-outline-btn">Explore Services</div>
      </div>

      {/* Floating stats */}
      <div className="mock-stats">
        <div className="mock-stat"><span>$247M+</span><small>Revenue</small></div>
        <div className="mock-stat"><span>3.8M+</span><small>Leads</small></div>
        <div className="mock-stat"><span>91%</span><small>Retention</small></div>
      </div>
    </div>

    {/* Ticker */}
    <div className="mock-ticker">
      AI Automation · Sales Funnels · SEO · CRM · Websites · Growth Strategy · AI Automation · Sales Funnels ·
    </div>

    {/* Services preview */}
    <div className="mock-services">
      {['AI Automation', 'Sales Funnels', 'SEO / AEO', 'CRM & Systems', 'Websites', 'Growth Strategy'].map((s, i) => (
        <div key={i} className="mock-srv-card">
          <div className="mock-srv-ico">◈</div>
          <div className="mock-srv-t">{s}</div>
        </div>
      ))}
    </div>
  </div>
);

/* ── Main Laptop Component ── */
const ENTRY_SCREEN_ANGLE = 36;
const CLOSED_SCREEN_ANGLE = 104;
const ENTRY_ROT_X = -7;
const ENTRY_ROT_Y = -12;
const DESKTOP_LAPTOP_SCALE = 1.36;

export default function Laptop3D() {
  const sceneRef = useRef(null);
  const wrapRef = useRef(null);
  const screenRef = useRef(null);

  // Animation state
  const state = useRef({
    scrollY: 0,
    mouseX: 0,
    mouseY: 0,
    rotX: ENTRY_ROT_X,
    rotY: ENTRY_ROT_Y,
    screenAngle: ENTRY_SCREEN_ANGLE,
    liftY: 0,
    opacity: 1,
  });

  useEffect(() => {
    const s = state.current;

    const onScroll = () => { s.scrollY = window.scrollY; };
    const onMouse = (e) => {
      s.mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      s.mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouse, { passive: true });

    let raf;
    const lerp = (a, b, t) => a + (b - a) * t;

    const animate = () => {
      raf = requestAnimationFrame(animate);

      // Close the lid over the first part of the scroll.
      const scrollProgress = Math.min(s.scrollY / 520, 1);

      // Fade once the lid has closed so content sections stay clear.
      const fadeProgress = Math.max(0, Math.min((s.scrollY - 520) / 260, 1));
      const targetOpacity = s.scrollY > 840 ? 0 : 1 - fadeProgress;

      const tRotX = ENTRY_ROT_X + scrollProgress * 5 + s.mouseY * 3;
      const tRotY = ENTRY_ROT_Y + scrollProgress * 4 + s.mouseX * 5;
      const tScale = window.innerWidth >= 1025 ? DESKTOP_LAPTOP_SCALE : 1;

      const tScreen = ENTRY_SCREEN_ANGLE + scrollProgress * (CLOSED_SCREEN_ANGLE - ENTRY_SCREEN_ANGLE);
      const tLiftY = scrollProgress * -24;

      s.rotX = lerp(s.rotX, tRotX, 0.06);
      s.rotY = lerp(s.rotY, tRotY, 0.06);
      s.screenAngle = lerp(s.screenAngle, tScreen, 0.09);
      s.liftY = lerp(s.liftY, tLiftY, 0.06);
      s.opacity = s.scrollY > 840 ? 0 : lerp(s.opacity, targetOpacity, 0.18);

      if (sceneRef.current) {
        sceneRef.current.style.opacity = s.opacity;
        sceneRef.current.style.visibility = s.opacity < 0.01 ? 'hidden' : 'visible';
      }
      if (wrapRef.current) {
        wrapRef.current.style.transform = `
          rotateX(${s.rotX}deg)
          rotateY(${s.rotY}deg)
          translateY(${s.liftY}px)
          scale3d(${tScale}, ${tScale}, ${tScale})
        `;
      }
      if (screenRef.current) {
        screenRef.current.style.transform = `rotateX(${s.screenAngle}deg)`;
      }
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return (
    <div className="lt-scene" ref={sceneRef}>
      {/* Reflection glow under laptop */}
      <div className="lt-shadow" />

      <div className="lt-pivot" ref={wrapRef}>

        {/* ── Screen lid (rotates from hinge at bottom) ── */}
        <div className="lt-lid-wrap" ref={screenRef}>
          <div className="lt-lid">
            {/* Apple-style logo on back of lid */}
            <div className="lt-lid-back">
              <div className="lt-back-logo">
                <svg viewBox="0 0 48 48" width="32" height="32" fill="none">
                  <polygon points="24,2 46,14 46,34 24,46 2,34 2,14" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                  <polygon points="24,10 37,17 37,31 24,38 11,31 11,17" fill="rgba(255,255,255,0.06)" />
                  <polygon points="24,16 32,21 32,27 24,30 16,27 16,21" fill="rgba(255,255,255,0.12)" />
                </svg>
              </div>
            </div>

            {/* Screen face */}
            <div className="lt-screen-face">
              <div className="lt-bezel">
                <div className="lt-cam-dot" />
                <div className="lt-screen-inner">
                  <SiteMockup />
                  {/* Screen glow overlay */}
                  <div className="lt-screen-glow" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Base / keyboard ── */}
        <div className="lt-base">
          {/* Top face (keyboard) */}
          <div className="lt-top-face">
            <div className="lt-keyboard">
              {/* Key rows */}
              {[14, 13, 12, 10].map((count, row) => (
                <div key={row} className="lt-key-row">
                  {Array.from({ length: count }).map((_, k) => (
                    <div key={k} className="lt-key" />
                  ))}
                </div>
              ))}
              <div className="lt-spacebar" />
            </div>
            <div className="lt-trackpad" />
          </div>

          {/* Bottom face */}
          <div className="lt-bottom-face" />
          {/* Front edge */}
          <div className="lt-front-edge" />
          {/* Left edge */}
          <div className="lt-left-edge" />
          {/* Right edge */}
          <div className="lt-right-edge" />
        </div>

      </div>
    </div>
  );
}
