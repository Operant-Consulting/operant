/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Settings2, ArrowRight, Terminal, Layout, BarChart3, Mail, Shield, Zap, Database } from 'lucide-react';

type Theme = 'brutalist' | 'minimal' | 'editorial' | 'luxury' | 'immersive' | 'signal';

export default function App() {
  const [theme, setTheme] = useState<Theme>('brutalist');
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [liveTime, setLiveTime] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const heroRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    document.documentElement.className = `theme-${theme}`;
  }, [theme]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Scroll progress (signal theme)
  useEffect(() => {
    if (theme !== 'signal') return;
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [theme]);

  // Live timestamp (signal theme)
  useEffect(() => {
    if (theme !== 'signal') return;
    const update = () => {
      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      setLiveTime(`${pad(now.getMonth() + 1)}.${pad(now.getDate())}.${now.getFullYear()} // ${pad(now.getHours())}:${pad(now.getMinutes())} UTC`);
    };
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, [theme]);

  // Typewriter cursor timeout (signal theme)
  useEffect(() => {
    if (theme !== 'signal') { setShowCursor(true); return; }
    setShowCursor(true);
    const timeout = setTimeout(() => setShowCursor(false), 4000);
    return () => clearTimeout(timeout);
  }, [theme]);

  const themes: { id: Theme; label: string; desc: string }[] = [
    { id: 'brutalist', label: '01. BRUTALIST', desc: 'Raw, technical, high-contrast' },
    { id: 'minimal', label: '02. MINIMAL', desc: 'Clean, utility-focused SaaS' },
    { id: 'editorial', label: '03. EDITORIAL', desc: 'Sophisticated, magazine-style' },
    { id: 'luxury', label: '04. LUXURY', desc: 'Premium, dark, refined' },
    { id: 'immersive', label: '05. IMMERSIVE', desc: 'Cinematic, video background' },
    { id: 'signal', label: '06. SIGNAL', desc: 'Neon-lit classified ops' },
  ];

  const isSignal = theme === 'signal';
  const isImmersive = theme === 'immersive';

  const signalBandItems = [
    'AI WORKSHOPS', 'SYSTEM AUDITS', 'WEB ENGINEERING', 'ANALYTICS INFRASTRUCTURE',
    'DATA PIPELINES', 'CUSTOM AI BUILDS', 'SIGNAL PROCESSING', 'SYSTEMS INTEGRATION',
  ];

  const caseFiles = [
    { id: 'CF-001', title: <>Enterprise AI Audit — <span className="signal-redacted">████████</span> Corp</>, excerpt: 'Full-stack capability assessment. Identified 12 automation targets across ops, finance, and customer experience. 3 deployed within 60 days.', date: 'Q4 2025', status: 'VERIFIED' },
    { id: 'CF-002', title: 'Platform Rebuild — Series B SaaS', excerpt: 'Legacy monolith decomposed into microservice architecture. 4.2s → 380ms load time. Zero-downtime migration over 6 weeks.', date: 'Q1 2026', status: 'COMPLETE' },
    { id: 'CF-003', title: <>Analytics Pipeline — <span className="signal-redacted">██████</span> Ventures</>, excerpt: 'Real-time event ingestion system processing 2.1M events/day. Custom dashboards replaced 4 separate reporting tools.', date: 'Q3 2025', status: 'VERIFIED' },
    { id: 'CF-004', title: <>AI Workshop Series — Government <span className="signal-redacted">███</span></>, excerpt: <>8-week training programme for <span className="signal-redacted">████</span> department heads. Custom curriculum on responsible AI deployment and systems integration.</>, date: 'Q2 2025', status: 'ARCHIVED' },
  ];

  const modules = [
    {
      icon: <Terminal className="w-8 h-8 mb-6 text-theme-accent" />,
      number: 'MODULE 001',
      title: "AI Workshops, Audits & Builds",
      titleBreak: <>AI Workshops,<br />Audits & Builds</>,
      desc: "End-to-end AI system design. From initial capability audits and team workshops through to production-grade custom builds. We identify what's signal and eliminate what's noise.",
      tags: ['LLM Integration', 'RAG Systems', 'Automation', 'Training'],
    },
    {
      icon: <Layout className="w-8 h-8 mb-6 text-theme-accent" />,
      number: 'MODULE 002',
      title: "Web Design & Engineering",
      titleBreak: <>Web Design<br />& Engineering</>,
      desc: "High-fidelity web systems. Performance-first architecture, clean interfaces, and infrastructure that scales. No templates. No bloat. Engineered from first principles.",
      tags: ['React / Next.js', 'Design Systems', 'Performance', 'CMS'],
    },
    {
      icon: <BarChart3 className="w-8 h-8 mb-6 text-theme-accent" />,
      number: 'MODULE 003',
      title: "Analytics Infrastructure",
      titleBreak: <>Analytics<br />Infrastructure</>,
      desc: "Data pipelines that surface truth. Instrumentation, dashboards, and reporting systems that transform raw telemetry into operational intelligence.",
      tags: ['ETL Pipelines', 'Dashboards', 'Event Tracking', 'BI'],
    },
  ];

  return (
    <div className={`min-h-screen flex flex-col relative overflow-hidden transition-colors duration-500 bg-theme-bg text-theme-text ${isSignal ? 'font-[DM_Sans,sans-serif]' : 'font-sans'}`}>

      {/* Signal-only overlays */}
      {isSignal && (
        <>
          <div className="signal-noise" />
          <div className="signal-grid-overlay" />
          <div className="signal-scroll-progress" style={{ width: `${scrollProgress}%` }} />
          <div className="signal-scanline" />
          <div className="signal-classification">
            document classification: unrestricted // operant systems group
          </div>
        </>
      )}

      {/* Theme Switcher */}
      <div className="fixed bottom-6 right-6 z-50">
        <div
          className={`absolute bottom-16 right-0 w-72 bg-theme-card border-[length:var(--border-theme)] border-theme-border rounded-[var(--radius-theme)] shadow-2xl overflow-hidden transition-all duration-300 origin-bottom-right ${isThemeMenuOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}
        >
          <div className="p-4 border-b-[length:var(--border-theme)] border-theme-border bg-theme-bg/50">
            <h3 className="text-sm font-bold tracking-widest uppercase text-theme-text">Select Interface</h3>
          </div>
          <div className="p-2 space-y-1">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTheme(t.id);
                  setIsThemeMenuOpen(false);
                }}
                className={`w-full text-left p-3 rounded-[calc(var(--radius-theme)-4px)] transition-all duration-200 flex flex-col gap-1
                  ${theme === t.id
                    ? 'bg-theme-accent text-theme-bg'
                    : 'hover:bg-theme-bg text-theme-muted hover:text-theme-text'
                  }`}
              >
                <span className="text-xs font-bold tracking-wider uppercase">{t.label}</span>
                <span className={`text-[10px] ${theme === t.id ? 'text-theme-bg/80' : 'text-theme-muted/70'}`}>
                  {t.desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
          className="w-12 h-12 bg-theme-card border-[length:var(--border-theme)] border-theme-border rounded-[var(--radius-theme)] flex items-center justify-center text-theme-text hover:bg-theme-accent hover:text-theme-bg hover:border-theme-accent transition-all duration-300 shadow-lg group relative z-10"
          aria-label="Toggle Theme Menu"
        >
          <Settings2 className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
        </button>
      </div>

      {/* Navigation */}
      <header className={`w-full z-40 ${
        isImmersive ? 'absolute top-0 bg-transparent border-none' :
        isSignal ? 'fixed top-0 border-b border-theme-border bg-theme-bg/85 backdrop-blur-md' :
        'border-b-[length:var(--border-theme)] border-theme-border bg-theme-bg/80 backdrop-blur-md sticky top-0'
      }`} style={isSignal ? { paddingTop: '38px' } : undefined}>
        <div className={`mx-auto flex items-center justify-between ${
          isImmersive ? 'max-w-7xl px-8 py-6' :
          'max-w-7xl px-6 h-20'
        }`}>
          <div className={`${
            isImmersive ? 'text-3xl tracking-tight text-white font-heading' :
            isSignal ? 'text-base font-bold tracking-[0.3em] uppercase font-[Syne,sans-serif]' :
            'text-xl font-bold tracking-tighter uppercase flex items-center gap-2'
          }`}>
            {!isImmersive && !isSignal && <div className="w-3 h-3 bg-theme-accent rounded-[var(--radius-theme)] animate-pulse" />}
            OPERANT{isImmersive ? <sup className="text-xs">®</sup> : <span className="text-theme-accent">.</span>}
          </div>

          <nav className={`hidden md:flex items-center ${
            isImmersive ? 'gap-10 text-sm text-white' :
            isSignal ? 'gap-9' :
            'gap-8 text-sm font-medium tracking-wide uppercase text-theme-muted'
          }`}>
            {isSignal ? (
              <>
                {['Modules', 'Case Files', 'Dossier', 'Transmit'].map((label, i) => (
                  <a key={i} href={`#${['modules', 'cases', 'dossier', 'contact'][i]}`}
                    className="font-[IBM_Plex_Mono,monospace] text-[0.72rem] uppercase tracking-[0.12em] text-theme-muted hover:text-theme-accent transition-colors relative group">
                    {label}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-theme-accent transition-all duration-300 group-hover:w-full" />
                  </a>
                ))}
              </>
            ) : (
              <>
                <a href="#modules" className={`transition-all ${isImmersive ? 'hover:opacity-80' : 'hover:text-theme-accent'}`}>Modules</a>
                <a href="#cases" className={`transition-all ${isImmersive ? 'hover:opacity-80' : 'hover:text-theme-accent'}`}>Case Files</a>
                <a href="#dossier" className={`transition-all ${isImmersive ? 'hover:opacity-80' : 'hover:text-theme-accent'}`}>Dossier</a>
                {isImmersive ? (
                  <a href="#contact" className="liquid-glass rounded-full px-6 py-2.5 text-sm hover:scale-[1.03] transition-transform text-white">
                    Transmit
                  </a>
                ) : (
                  <a href="#contact" className="px-4 py-2 border-[length:var(--border-theme)] border-theme-border rounded-[var(--radius-theme)] hover:bg-theme-text hover:text-theme-bg transition-colors">
                    Transmit
                  </a>
                )}
              </>
            )}
          </nav>

          {isSignal && (
            <div className="hidden md:flex items-center gap-2 font-[IBM_Plex_Mono,monospace] text-[0.72rem] text-theme-accent tracking-[0.08em]">
              <div className="signal-nav-dot" />
              <span>[ACTIVE]</span>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-grow">
        <section className={`relative flex flex-col justify-center ${
          isImmersive ? 'min-h-screen overflow-hidden items-center text-center px-6 pt-32 pb-40' :
          isSignal ? 'min-h-screen overflow-hidden max-w-[1200px] mx-auto px-6 pt-[80px]' :
          'max-w-7xl mx-auto px-6 py-24 md:py-40 min-h-[80vh]'
        }`}>
          {isImmersive && (
            <>
              <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4" />
              <div className="absolute inset-0 bg-black/40 z-0" />
            </>
          )}

          {isSignal && <div className="signal-hero-grid" />}

          {!isImmersive && !isSignal && (
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-theme-accent/5 rounded-full blur-3xl -z-10 pointer-events-none" />
          )}

          <div
            className={`relative z-10 transition-all duration-1000 transform ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${isImmersive ? 'flex flex-col items-center' : 'max-w-4xl'}`}
          >
            {isSignal ? (
              <>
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
              </>
            ) : (
              <>
                {!isImmersive && (
                  <div className="inline-flex items-center gap-3 px-3 py-1 border-[length:var(--border-theme)] border-theme-border rounded-[var(--radius-theme)] mb-8 text-xs font-bold tracking-widest uppercase text-theme-accent bg-theme-card">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-theme-accent opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-theme-accent"></span>
                    </span>
                    Systems Consultancy
                  </div>
                )}

                <h1 className={isImmersive ? 'text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-7xl text-white font-heading animate-fade-rise' : 'text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tighter mb-8 uppercase'}>
                  From Noise <br className={isImmersive ? 'hidden md:block' : ''} />
                  <span className={isImmersive ? '' : 'text-theme-muted italic font-light'}>To Signal.</span>
                </h1>

                <p className={isImmersive ? 'text-base sm:text-lg max-w-2xl mt-8 leading-relaxed text-white animate-fade-rise-delay' : 'text-lg md:text-2xl text-theme-muted max-w-2xl mb-12 leading-relaxed'}>
                  We architect clarity from complexity. AI systems, web infrastructure, and analytics pipelines — designed, built, and verified.
                </p>

                {isImmersive ? (
                  <a href="#contact" className="liquid-glass rounded-full px-14 py-5 text-base text-white mt-12 hover:scale-[1.03] transition-transform animate-fade-rise-delay-2">
                    Initiate Contact
                  </a>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a href="#contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-theme-text text-theme-bg font-bold tracking-widest uppercase text-sm rounded-[var(--radius-theme)] hover:bg-theme-accent transition-colors group">
                      Initiate Contact
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                    <a href="#modules" className="inline-flex items-center justify-center gap-2 px-8 py-4 border-[length:var(--border-theme)] border-theme-border text-theme-text font-bold tracking-widest uppercase text-sm rounded-[var(--radius-theme)] hover:bg-theme-card transition-colors">
                      View Modules
                    </a>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* Signal Band Marquee — signal only */}
        {isSignal && (
          <div className="signal-band">
            <div className="signal-band-track">
              {[...signalBandItems, ...signalBandItems].map((item, i) => (
                <span key={i} className="signal-band-item">
                  {item} <span className="text-theme-accent">●</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Modules Section */}
        <section id="modules" className={isSignal ? 'signal-section' : 'border-t-[length:var(--border-theme)] border-theme-border bg-theme-card/30'}>
          <div className="max-w-[1200px] mx-auto px-6" style={!isSignal ? { paddingTop: '6rem', paddingBottom: '8rem' } : undefined}>
            {isSignal ? (
              <>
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
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                  <div>
                    <h2 className="text-sm font-bold tracking-widest uppercase text-theme-accent mb-4">01 // Capabilities</h2>
                    <h3 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase">Service Modules</h3>
                  </div>
                  <p className="text-theme-muted max-w-md text-sm leading-relaxed">
                    We don't pitch. We diagnose, architect, and build. Every engagement starts with a systems audit.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {modules.map((m, i) => (
                    <div key={i} className="p-8 border-[length:var(--border-theme)] border-theme-border rounded-[var(--radius-theme)] bg-theme-card hover:border-theme-accent transition-colors group">
                      {m.icon}
                      <h4 className="text-xl font-bold mb-4 uppercase tracking-tight group-hover:text-theme-accent transition-colors">{m.title}</h4>
                      <p className="text-theme-muted text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        {/* Case Files — signal only */}
        {isSignal && (
          <section id="cases" className="signal-section">
            <div className="max-w-[1200px] mx-auto px-6">
              <div className="signal-section-header">
                <h2 className="font-[Syne,sans-serif] text-[clamp(2rem,3.8vw,3.2rem)] font-bold uppercase tracking-[-0.02em] leading-[1.05]">
                  Case<br />Files
                </h2>
                <div className="signal-section-meta">
                  SECTION 003<br />
                  ENGAGEMENT ARCHIVE<br />
                  <span className="text-theme-accent">[4 ENTRIES]</span>
                </div>
              </div>

              <div className="signal-cases">
                {caseFiles.map((cf, i) => (
                  <div key={i} className="signal-case">
                    <span className="signal-case-id">{cf.id}</span>
                    <div>
                      <div className="signal-case-title">{cf.title}</div>
                      <div className="signal-case-excerpt">{cf.excerpt}</div>
                    </div>
                    <div>
                      <div className="signal-case-meta">
                        {cf.date}<br />STATUS: <span className="text-theme-accent">{cf.status}</span>
                      </div>
                      <div className="signal-case-arrow">→</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Dossier Section */}
        <section id="dossier" className={isSignal ? 'signal-section' : 'border-t-[length:var(--border-theme)] border-theme-border'}>
          <div className="max-w-[1200px] mx-auto px-6" style={!isSignal ? { paddingTop: '6rem', paddingBottom: '8rem' } : undefined}>
            {isSignal ? (
              <>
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
                    <p>We don't pitch. We diagnose, architect, and build. Every engagement starts with a systems audit — mapping what exists, what's missing, and what's noise. Then we build the signal path.</p>
                    <p className="!mb-0">Founded on a simple premise: most organisations have the data and the tools. What they lack is <em className="text-theme-text italic">operational clarity</em> — the ability to see what matters and act on it. That's what we build.</p>
                  </div>
                  <div className="signal-stats">
                    {[
                      { value: <>47<span className="text-theme-accent">+</span></>, label: 'Engagements' },
                      { value: '12', label: 'Industries' },
                      { value: <>98<span className="text-theme-accent">%</span></>, label: 'Retention Rate' },
                      { value: <>&lt; 72<span className="text-theme-accent">h</span></>, label: 'Response Time' },
                    ].map((stat, i) => (
                      <div key={i} className="signal-stat">
                        <span className="signal-stat-value">{stat.value}</span>
                        <span className="signal-stat-label">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div>
                    <h2 className="text-sm font-bold tracking-widest uppercase text-theme-accent mb-4">02 // About</h2>
                    <h3 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-8">Operational Dossier</h3>
                    <div className="space-y-6 text-theme-muted text-lg leading-relaxed">
                      <p>Operant is a systems consultancy. We exist at the intersection of artificial intelligence, web infrastructure, and data — building the connective tissue between strategy and execution.</p>
                      <p>Founded on a simple premise: most organisations have the data and the tools. What they lack is operational clarity — the ability to see what matters and act on it. That's what we build.</p>
                    </div>
                    <div className="mt-12 grid grid-cols-2 gap-6">
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-theme-accent" />
                        <span className="text-sm font-bold uppercase tracking-wider">Secure</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Zap className="w-5 h-5 text-theme-accent" />
                        <span className="text-sm font-bold uppercase tracking-wider">Performant</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Database className="w-5 h-5 text-theme-accent" />
                        <span className="text-sm font-bold uppercase tracking-wider">Data-Driven</span>
                      </div>
                    </div>
                  </div>
                  <div className="relative aspect-square md:aspect-[4/3] border-[length:var(--border-theme)] border-theme-border rounded-[var(--radius-theme)] overflow-hidden bg-theme-card p-8 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div className="w-16 h-16 border-t-2 border-l-2 border-theme-accent" />
                      <div className="text-xs font-mono text-theme-muted">SYS.OP.01</div>
                    </div>
                    <div className="text-center">
                      <div className="text-6xl font-bold tracking-tighter text-theme-bg" style={{ WebkitTextStroke: '1px var(--color-theme-border)' }}>SIGNAL</div>
                    </div>
                    <div className="flex justify-between items-end">
                      <div className="text-xs font-mono text-theme-muted">STATUS: ACTIVE</div>
                      <div className="w-16 h-16 border-b-2 border-r-2 border-theme-accent" />
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className={isSignal ? 'signal-section' : 'border-t-[length:var(--border-theme)] border-theme-border bg-theme-text text-theme-bg'}>
          <div className="max-w-[1200px] mx-auto px-6" style={!isSignal ? { paddingTop: '6rem', paddingBottom: '8rem' } : undefined}>
            {isSignal ? (
              <>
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
                        <span className="signal-channel-value">Remote-first // <span className="signal-redacted">██████</span>, UK</span>
                      </div>
                      <div className="signal-channel">
                        <span className="signal-channel-label">Operating Hours</span>
                        <span className="signal-channel-value">09:00 – 18:00 UTC // Mon – Fri</span>
                      </div>
                    </div>

                    <div className="signal-clearance">
                      <p>
                        All transmissions are received on a secure channel.<br />
                        Initial response within 72 hours.<br />
                        Engagement proposals issued within 5 working days.<br />
                        <span className="text-theme-accent">CLASSIFICATION: UNRESTRICTED</span>
                      </p>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="max-w-3xl">
                <h2 className="text-sm font-bold tracking-widest uppercase text-theme-bg/60 mb-4">03 // Contact</h2>
                <h3 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-12">Initiate Transmission</h3>
                <div className="flex flex-col sm:flex-row gap-6 mb-16">
                  <a href="mailto:hello@operant.systems" className="flex items-center gap-3 text-xl font-bold hover:text-theme-accent transition-colors">
                    <Mail className="w-6 h-6" />
                    hello@operant.systems
                  </a>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t-[length:var(--border-theme)] border-theme-bg/20">
                  <div>
                    <p className="text-theme-bg/70 text-sm leading-relaxed mb-6">
                      All transmissions are received on a secure channel. Initial response within 72 hours. Engagement proposals issued within 5 working days.
                    </p>
                    <div className="inline-block px-3 py-1 border-[length:var(--border-theme)] border-theme-bg/30 rounded-[var(--radius-theme)] text-xs font-bold tracking-widest uppercase text-theme-bg/60">
                      CLASSIFICATION: UNRESTRICTED
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 text-sm font-bold tracking-widest uppercase">
                    <a href="#" className="hover:text-theme-accent transition-colors flex items-center justify-between border-b-[length:var(--border-theme)] border-theme-bg/20 pb-4">LinkedIn <ArrowRight className="w-4 h-4" /></a>
                    <a href="#" className="hover:text-theme-accent transition-colors flex items-center justify-between border-b-[length:var(--border-theme)] border-theme-bg/20 pb-4">GitHub <ArrowRight className="w-4 h-4" /></a>
                    <a href="#" className="hover:text-theme-accent transition-colors flex items-center justify-between border-b-[length:var(--border-theme)] border-theme-bg/20 pb-4">Twitter / X <ArrowRight className="w-4 h-4" /></a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-[length:var(--border-theme)] border-theme-border bg-theme-bg py-8">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start flex-wrap gap-5 pb-8">
            <div className="flex flex-col gap-2">
              <span className={`font-bold tracking-[0.3em] uppercase ${isSignal ? 'text-sm font-[Syne,sans-serif]' : 'text-xs'}`}>
                OPERANT<span className="text-theme-accent">.</span>
              </span>
              <span className={`text-theme-muted ${isSignal ? 'font-[IBM_Plex_Mono,monospace] text-[0.72rem] tracking-[0.08em]' : 'text-xs font-bold tracking-widest uppercase'}`}>
                © {new Date().getFullYear()} OPERANT SYSTEMS GROUP // ALL RIGHTS RESERVED
              </span>
            </div>
            <div className="flex gap-6">
              {['LINKEDIN', 'GITHUB', 'TWITTER/X'].map((link, i) => (
                <a key={i} href="#" className={`text-theme-muted hover:text-theme-accent transition-colors uppercase ${isSignal ? 'font-[IBM_Plex_Mono,monospace] text-[0.72rem] tracking-[0.08em]' : 'text-xs font-bold tracking-widest'}`}>
                  {link}
                </a>
              ))}
            </div>
          </div>

          {isSignal ? (
            <div className="signal-endline">
              <span>END TRANSMISSION // DOCUMENT HASH: <span className="text-theme-accent">0x4F50</span> // CHANNEL CLOSED</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 pt-5 border-t border-theme-border">
              <div className="w-2 h-2 bg-theme-accent rounded-full" />
              <span className="text-xs font-bold tracking-widest uppercase text-theme-muted">SYSTEMS ONLINE</span>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
