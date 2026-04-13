import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { findCaseStudy } from '../data/caseStudies';

export default function CaseFileDetail() {
  const { slug } = useParams<{ slug: string }>();
  const study = findCaseStudy(slug);

  if (!study) {
    return (
      <section className="signal-section">
        <div className="max-w-[1200px] mx-auto px-6 w-full">
          <div className="signal-section-header">
            <h2 className="font-[Syne,sans-serif] text-[clamp(2rem,3.8vw,3.2rem)] font-bold uppercase tracking-[-0.02em] leading-[1.05]">
              File<br />Not Found
            </h2>
            <div className="signal-section-meta">
              <span className="text-theme-accent">[404]</span>
            </div>
          </div>
          <p className="font-[IBM_Plex_Mono,monospace] text-[0.85rem] text-theme-muted tracking-[0.08em] uppercase mt-16">
            [ Signal lost. Requested file unavailable. ]
          </p>
          <Link to="/case-files" className="signal-btn mt-12 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            [ BACK TO ARCHIVE ]
          </Link>
        </div>
      </section>
    );
  }

  const { Content } = study;

  return (
    <section className="signal-section">
      <div className="max-w-[1200px] mx-auto px-6 w-full">
        <article className="signal-case-file">
          <header className="signal-case-file__header">
            <div className="signal-case-file__id">
              <span className="signal-case-file__id-label">FILE</span>
              <span className="signal-case-file__id-number">{study.id}</span>
            </div>
            <div className="signal-case-file__status">
              STATUS: <span className="text-theme-accent">[{study.status}]</span>
            </div>
          </header>

          <div className="signal-case-file__title-block">
            <h3 className="signal-case-file__title">{study.titleBreak}</h3>
            <p className="signal-case-file__tagline">{study.tagline}</p>
          </div>

          <div className="signal-case-file__meta">
            <div>
              <span className="signal-case-file__meta-label">Sector</span>
              <span className="signal-case-file__meta-value">{study.sector}</span>
            </div>
            <div>
              <span className="signal-case-file__meta-label">Scope</span>
              <span className="signal-case-file__meta-value">{study.scope}</span>
            </div>
            <div>
              <span className="signal-case-file__meta-label">Discipline</span>
              <span className="signal-case-file__meta-value">{study.discipline}</span>
            </div>
          </div>

          <div className="signal-case-file__body">
            <Content />
          </div>

          <div className="signal-endline">
            <span>END FILE // {study.id} // DOCUMENT HASH: <span className="text-theme-accent">{study.documentHash}</span> // ARCHIVED</span>
          </div>
        </article>

        <Link to="/case-files" className="signal-btn mt-12 inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          [ BACK TO ARCHIVE ]
        </Link>
      </div>
    </section>
  );
}
