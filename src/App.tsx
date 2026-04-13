/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isModulesOpen, setIsModulesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.className = 'theme-signal';
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Scroll progress
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden transition-colors duration-500 bg-theme-bg text-theme-text font-[DM_Sans,sans-serif]">
      {/* Signal overlays */}
      <div className="signal-noise" />
      <div className="signal-grid-overlay" />
      <div className="signal-scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <div className="signal-scanline" />
      <div className="signal-classification">
        document classification: unrestricted // operant systems group
      </div>

      {/* Navigation */}
      <header
        className="fixed top-0 w-full z-40 border-b border-theme-border bg-theme-bg/85 backdrop-blur-md"
        style={{ paddingTop: '38px' }}
      >
        <div className="mx-auto flex items-center justify-between max-w-7xl px-6 h-20">
          <Link
            to="/"
            className="text-base font-bold tracking-[0.3em] uppercase font-[Syne,sans-serif] no-underline text-theme-text"
          >
            OPERANT<span className="text-theme-accent">.</span>
          </Link>

          <nav className="hidden md:flex items-center gap-9">
            {/* Modules Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsModulesOpen(true)}
              onMouseLeave={() => setIsModulesOpen(false)}
            >
              <button
                onClick={() => setIsModulesOpen((v) => !v)}
                className="font-[IBM_Plex_Mono,monospace] text-[0.72rem] uppercase tracking-[0.12em] text-theme-muted hover:text-theme-accent transition-colors relative group bg-transparent border-none cursor-pointer"
              >
                Modules
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-theme-accent transition-all duration-300 group-hover:w-full" />
              </button>

              {/* Wrapper with padding-top instead of margin to keep hover continuous */}
              <div
                className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200 origin-top ${
                  isModulesOpen
                    ? 'opacity-100 scale-100 pointer-events-auto'
                    : 'opacity-0 scale-95 pointer-events-none'
                }`}
              >
                <div className="w-56 border border-theme-border bg-theme-bg/95 backdrop-blur-md">
                  <Link
                    to="/ai-services"
                    onClick={() => setIsModulesOpen(false)}
                    className="block px-4 py-3 font-[IBM_Plex_Mono,monospace] text-[0.72rem] uppercase tracking-[0.08em] text-theme-muted hover:text-theme-accent hover:bg-[#151515] transition-colors no-underline"
                  >
                    AI Services
                  </Link>
                  <div className="relative group/item">
                    <span className="block px-4 py-3 font-[IBM_Plex_Mono,monospace] text-[0.72rem] uppercase tracking-[0.08em] text-theme-muted/40 cursor-default">
                      Web Design
                    </span>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 text-[0.6rem] font-[IBM_Plex_Mono,monospace] tracking-[0.08em] uppercase bg-theme-accent/10 text-theme-accent border border-theme-accent/20 opacity-0 group-hover/item:opacity-100 transition-opacity">
                      Coming Soon
                    </span>
                  </div>
                  <div className="relative group/item">
                    <span className="block px-4 py-3 font-[IBM_Plex_Mono,monospace] text-[0.72rem] uppercase tracking-[0.08em] text-theme-muted/40 cursor-default">
                      Analytics
                    </span>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 text-[0.6rem] font-[IBM_Plex_Mono,monospace] tracking-[0.08em] uppercase bg-theme-accent/10 text-theme-accent border border-theme-accent/20 opacity-0 group-hover/item:opacity-100 transition-opacity">
                      Coming Soon
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/case-files"
              className="font-[IBM_Plex_Mono,monospace] text-[0.72rem] uppercase tracking-[0.12em] text-theme-muted hover:text-theme-accent transition-colors relative group no-underline"
            >
              Case Files
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-theme-accent transition-all duration-300 group-hover:w-full" />
            </Link>

            <a
              href={location.pathname === '/' ? '#dossier' : '/#dossier'}
              className="font-[IBM_Plex_Mono,monospace] text-[0.72rem] uppercase tracking-[0.12em] text-theme-muted hover:text-theme-accent transition-colors relative group no-underline"
            >
              Dossier
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-theme-accent transition-all duration-300 group-hover:w-full" />
            </a>

            <a
              href={location.pathname === '/' ? '#contact' : '/#contact'}
              className="font-[IBM_Plex_Mono,monospace] text-[0.72rem] uppercase tracking-[0.12em] text-theme-muted hover:text-theme-accent transition-colors relative group no-underline"
            >
              Transmit
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-theme-accent transition-all duration-300 group-hover:w-full" />
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-2 font-[IBM_Plex_Mono,monospace] text-[0.72rem] text-theme-accent tracking-[0.08em]">
            <div className="signal-nav-dot" />
            <span>[ACTIVE]</span>
          </div>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-theme-border bg-theme-bg py-8">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start flex-wrap gap-5 pb-8">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-bold tracking-[0.3em] uppercase font-[Syne,sans-serif]">
                OPERANT<span className="text-theme-accent">.</span>
              </span>
              <span className="text-theme-muted font-[IBM_Plex_Mono,monospace] text-[0.72rem] tracking-[0.08em]">
                &copy; {new Date().getFullYear()} OPERANT SYSTEMS GROUP // ALL RIGHTS RESERVED
              </span>
            </div>
            <div className="flex gap-6">
              {['LINKEDIN', 'GITHUB', 'TWITTER/X'].map((link, i) => (
                <a key={i} href="#" className="text-theme-muted hover:text-theme-accent transition-colors uppercase font-[IBM_Plex_Mono,monospace] text-[0.72rem] tracking-[0.08em]">
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div className="signal-endline">
            <span>END TRANSMISSION // DOCUMENT HASH: <span className="text-theme-accent">0x4F50</span> // CHANNEL CLOSED</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
