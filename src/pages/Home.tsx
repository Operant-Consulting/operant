import { useState, useEffect, useRef } from 'react';
import { Terminal, Layout, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const [liveTime, setLiveTime] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const heroRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => { setIsMounted(true); }, []);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      setLiveTime(`${pad(now.getMonth() + 1)}.${pad(now.getDate())}.${now.getFullYear()} // ${pad(now.getHours())}:${pad(now.getMinutes())} UTC`);
    };
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setShowCursor(true);
    const timeout = setTimeout(() => setShowCursor(false), 4000);
    return () => clearTimeout(timeout);
  }, []);

  const modules = [
    {
      icon: <Terminal className="w-8 h-8 mb-6 text-theme-accent" />,
      number: 'MODULE 001',
      titleBreak: <>AI Workshops,<br />Audits & Builds</>,
      desc: "End-to-end AI system design. From initial capability audits and team workshops through to production-grade custom builds. We identify what's signal and eliminate what's noise.",
      tags: ['LLM Integration', 'RAG Systems', 'Automation', 'Training'],
      link: '/ai-services',
    },
    {
      icon: <Layout className="w-8 h-8 mb-6 text-theme-accent" />,
      number: 'MODULE 002',
      titleBreak: <>Web Design<br />& Engineering</>,
      desc: "High-fidelity web systems. Performance-first architecture, clean interfaces, and infrastructure that scales. No templates. No bloat. Engineered from first principles.",
      tags: ['React / Next.js', 'Design Systems', 'Performance', 'CMS'],
      link: null,
    },
    {
      icon: <BarChart3 className="w-8 h-8 mb-6 text-theme-accent" />,
      number: 'MODULE 003',
      titleBreak: <>Analytics<br />Infrastructure</>,
      desc: "Data pipelines that surface truth. Instrumentation, dashboards, and reporting systems that transform raw telemetry into operational intelligence.",
      tags: ['ETL Pipelines', 'Dashboards', 'Event Tracking', 'BI'],
      link: null,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative flex flex-col justify-center min-h-screen overflow-hidden max-w-[1200px] mx-auto px-6 pt-[80px]">
        <div className="signal-hero-grid" />

        <div className={`relative z-10 transition-all duration-1000 transform ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} max-w-4xl`}>
          <div className="signal-hero-meta">
            <span>{liveTime}</span>
            <span>SYSTEMS CONSULTANCY</span>
            <span>STATUS: <span className="text-theme-accent">[OPERATIONAL]</span></span>
          </div>

          <h1 ref={heroRef} className="font-[Syne,sans-serif] text-[clamp(2.8rem,6vw,5.5rem)] font-extrabold uppercase tracking-[-0.03em] leading-[1] mb-9 max-w-[900px] text-balance">
            FROM NOISE<br />
            TO <em className="not-italic text-theme-accent" style={{ textShadow: '0 0 40px rgba(180, 255, 0, 0.15)' }}>SIGNAL</em>
            <span className="text-theme-muted">.</span>
            {showCursor && <span className="signal-cursor" />}
          </h1>

          <p className="text-[clamp(0.92rem,1.1vw,1.05rem)] text-theme-muted max-w-[520px] leading-[1.75] mb-12">
            We architect clarity from complexity. AI systems, web infrastructure, and analytics pipelines — designed, built, and verified.
          </p>

          <div className="flex flex-wrap gap-6">
            <a href="#contact" className="signal-btn signal-btn--primary">
              [ INITIATE CONTACT ]
              <span>→</span>
            </a>
            <a href="#modules" className="signal-btn">
              [ VIEW MODULES ]
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="signal-section">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="signal-section-header">
            <h2 className="font-[Syne,sans-serif] text-[clamp(2rem,3.8vw,3.2rem)] font-bold uppercase tracking-[-0.02em] leading-[1.05]">
              Service<br />Modules
            </h2>
            <div className="signal-section-meta">
              SECTION 002<br />
              CAPABILITY INDEX<br />
              <span className="text-theme-accent">[3 ACTIVE]</span>
            </div>
          </div>

          <div className="signal-modules">
            {modules.map((m, i) => (
              m.link ? (
                <Link key={i} to={m.link} className="signal-module block hover:border-theme-accent transition-colors cursor-pointer">
                  <span className="signal-module-status">[ACTIVE]</span>
                  <span className="signal-module-number">{m.number}</span>
                  <h3 className="signal-module-title">{m.titleBreak}</h3>
                  <p className="signal-module-desc">{m.desc}</p>
                  <div className="signal-tags">
                    {m.tags.map((tag, j) => (
                      <span key={j} className="signal-tag">{tag}</span>
                    ))}
                  </div>
                </Link>
              ) : (
                <div key={i} className="signal-module">
                  <span className="signal-module-status">[ACTIVE]</span>
                  <span className="signal-module-number">{m.number}</span>
                  <h3 className="signal-module-title">{m.titleBreak}</h3>
                  <p className="signal-module-desc">{m.desc}</p>
                  <div className="signal-tags">
                    {m.tags.map((tag, j) => (
                      <span key={j} className="signal-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </section>

      {/* Dossier Section */}
      <section id="dossier" className="signal-section">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="signal-section-header">
            <h2 className="font-[Syne,sans-serif] text-[clamp(2rem,3.8vw,3.2rem)] font-bold uppercase tracking-[-0.02em] leading-[1.05]">
              Operational<br />Dossier
            </h2>
            <div className="signal-section-meta">
              SECTION 004<br />
              ENTITY PROFILE<br />
              CLEARANCE: <span className="text-theme-accent">OPEN</span>
            </div>
          </div>

          <div className="signal-dossier">
            <div className="signal-dossier-text">
              <p>Operant is a systems consultancy. We exist at the intersection of artificial intelligence, web infrastructure, and data — building the connective tissue between strategy and execution.</p>
              <p>We don't pitch. We diagnose, architect, and build. Every engagement starts with a systems audit — mapping what exists, gap analysis, and removing the noise. Then we build solutions.</p>
              <p className="!mb-0">Founded on a simple premise: scale your business without scaling your headcount. Business owners have operational bottlenecks and inhibit growth. Operant partners with you to build solutions that scale.</p>
            </div>
            <div className="signal-scope">
              {/* Corner brackets */}
              <span className="signal-scope-bracket signal-scope-bracket--tl" />
              <span className="signal-scope-bracket signal-scope-bracket--tr" />
              <span className="signal-scope-bracket signal-scope-bracket--bl" />
              <span className="signal-scope-bracket signal-scope-bracket--br" />

              {/* Top meta strip */}
              <div className="signal-scope-meta">
                <span>SYS.OP.01</span>
                <span className="text-theme-accent">● LIVE</span>
              </div>

              {/* Grid + radial scan */}
              <div className="signal-scope-grid" />
              <div className="signal-scope-radial" />
              <div className="signal-scope-sweep" />

              {/* Center wordmark */}
              <div className="signal-scope-center">
                <span className="signal-scope-wordmark">SIGNAL</span>
                <span className="signal-scope-sub">// OPERANT SYSTEMS</span>
              </div>

              {/* Bottom meta strip */}
              <div className="signal-scope-meta signal-scope-meta--bottom">
                <span>STATUS: <span className="text-theme-accent">ACTIVE</span></span>
                <span>CH.01</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="signal-section">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="signal-section-header">
            <h2 className="font-[Syne,sans-serif] text-[clamp(2rem,3.8vw,3.2rem)] font-bold uppercase tracking-[-0.02em] leading-[1.05]">
              Initiate<br />Transmission
            </h2>
            <div className="signal-section-meta">
              SECTION 005<br />
              SECURE CHANNEL<br />
              STATUS: <span className="text-theme-accent">[OPEN]</span>
            </div>
          </div>

          <div className="signal-contact-grid">
            <div className="signal-contact-form">
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="signal-form-group">
                  <label>Designation</label>
                  <input type="text" placeholder="Full name or entity" />
                </div>
                <div className="signal-form-group">
                  <label>Contact Frequency</label>
                  <input type="email" placeholder="Email address" />
                </div>
                <div className="signal-form-group">
                  <label>Subject Line</label>
                  <input type="text" placeholder="Brief description" />
                </div>
                <div className="signal-form-group">
                  <label>Transmission Body</label>
                  <textarea placeholder="Describe your requirements..." />
                </div>
                <button type="submit" className="signal-btn signal-btn--primary">
                  [ TRANSMIT ] <span>→</span>
                </button>
              </form>
            </div>

            <div className="signal-contact-info">
              <div>
                <div className="signal-channel">
                  <span className="signal-channel-label">Primary Channel</span>
                  <span className="signal-channel-value"><a href="mailto:hello@operant.systems">hello@operant.systems</a></span>
                </div>
                <div className="signal-channel">
                  <span className="signal-channel-label">Signal / Secure</span>
                  <span className="signal-channel-value"><a href="#">Request encrypted channel</a></span>
                </div>
                <div className="signal-channel">
                  <span className="signal-channel-label">Location</span>
                  <span className="signal-channel-value">Remote-first // North America</span>
                </div>
              </div>

              <div className="signal-clearance">
                <p>
                  All transmissions are received on a secure channel.<br />
                  Initial response within 72 hours.<br />
                  Engagement proposals issued within 5 working days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
