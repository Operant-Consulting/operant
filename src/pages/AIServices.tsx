import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function AIServices() {
  return (
    <section className="signal-section min-h-[80vh] flex flex-col justify-center">
      <div className="max-w-[1200px] mx-auto px-6 w-full">
        <div className="signal-section-header">
          <h2 className="font-[Syne,sans-serif] text-[clamp(2rem,3.8vw,3.2rem)] font-bold uppercase tracking-[-0.02em] leading-[1.05]">
            AI<br />Services
          </h2>
          <div className="signal-section-meta">
            MODULE 001<br />
            CAPABILITY INDEX<br />
            STATUS: <span className="text-theme-accent">[ACTIVE]</span>
          </div>
        </div>

        <div className="mt-16 p-12 border border-theme-border bg-[#111] text-center">
          <p className="font-[IBM_Plex_Mono,monospace] text-[0.85rem] text-theme-muted tracking-[0.08em] uppercase">
            [ Service offerings loading ]
          </p>
          <p className="font-[IBM_Plex_Mono,monospace] text-[0.72rem] text-theme-muted/50 tracking-[0.08em] mt-4">
            Full AI service catalogue is being compiled. Check back soon.
          </p>
        </div>

        <Link
          to="/"
          className="signal-btn mt-12 inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          [ RETURN TO BASE ]
        </Link>
      </div>
    </section>
  );
}
