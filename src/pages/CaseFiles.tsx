import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { caseStudies } from '../data/caseStudies';

export default function CaseFiles() {
  return (
    <section className="signal-section">
      <div className="max-w-[1200px] mx-auto px-6 w-full">
        <div className="signal-section-header">
          <h2 className="font-[Syne,sans-serif] text-[clamp(2rem,3.8vw,3.2rem)] font-bold uppercase tracking-[-0.02em] leading-[1.05]">
            Case<br />Files
          </h2>
          <div className="signal-section-meta">
            ENGAGEMENT ARCHIVE<br />
            <span className="text-theme-accent">[{caseStudies.length} {caseStudies.length === 1 ? 'ENTRY' : 'ENTRIES'}]</span>
          </div>
        </div>

        <div className="signal-case-list">
          {caseStudies.map((cs) => (
            <Link key={cs.slug} to={`/case-files/${cs.slug}`} className="signal-case-card">
              <div className="signal-case-card__header">
                <span className="signal-case-card__id">{cs.id}</span>
                <span className="signal-case-card__status">
                  STATUS: <span className="text-theme-accent">[{cs.status}]</span>
                </span>
              </div>

              <h3 className="signal-case-card__title">{cs.title}</h3>
              <p className="signal-case-card__tagline">{cs.tagline}</p>

              <div className="signal-case-card__footer">
                <span>&rarr; READ FILE</span>
                <span className="signal-case-card__arrow">&rarr;</span>
              </div>
            </Link>
          ))}
        </div>

        <Link to="/" className="signal-btn mt-12 inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          [ RETURN TO BASE ]
        </Link>
      </div>
    </section>
  );
}
