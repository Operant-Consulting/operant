import type { CaseStudy } from '../data/caseStudies';

const gulfFleetVehicleWiki: CaseStudy = {
  slug: 'gulf-fleet-vehicle-wiki',
  id: 'CF-001',
  title: 'Gulf Fleet Vehicle Wiki',
  titleBreak: <>Gulf Fleet<br />Vehicle Wiki</>,
  tagline: 'A centralized asset and compliance documentation system for a construction fleet.',
  sector: 'Construction // Operations',
  scope: 'Internal tooling',
  discipline: 'Systems design, documentation',
  status: 'VERIFIED',
  documentHash: '0xG1FL',
  Content: () => (
    <>
      <section className="signal-case-file__section">
        <h4 className="signal-case-file__section-title">
          <span className="signal-case-file__section-num">001</span> Brief
        </h4>
        <p>
          Built an internal Fleet Vehicle Wiki to centralize fleet and trailer records alongside their supporting documents. The system standardizes key identifiers (VIN, plate, permit, owner), clearly surfaces what is on file versus missing, and supports a repeatable intake process so the fleet stays current as assets are added, replaced, or renewed.
        </p>
      </section>

      <section className="signal-case-file__section">
        <h4 className="signal-case-file__section-title">
          <span className="signal-case-file__section-num">002</span> Context
        </h4>
        <p>
          In construction operations, fleet assets move constantly between sites. When insurance, permitting, or incident-related questions arise, fragmented information has an immediate cost: delays, rework, and elevated compliance risk.
        </p>
      </section>

      <section className="signal-case-file__section">
        <h4 className="signal-case-file__section-title">
          <span className="signal-case-file__section-num">003</span> The Problem
        </h4>
        <p>Before the wiki, fleet information was scattered across:</p>
        <ul className="signal-case-file__list">
          <li>Emails and PDFs &mdash; insurance, permits, renewals</li>
          <li>Photo evidence &mdash; plates, serial and VIN plates</li>
          <li>Shared drive folders with inconsistent naming</li>
          <li>Individual knowledge &mdash; "ask X, they might know"</li>
        </ul>
        <p className="mt-4">This made it hard to verify asset details quickly, confirm what documents were actually on file, or spot gaps before they became deadline problems.</p>
      </section>

      <section className="signal-case-file__section">
        <h4 className="signal-case-file__section-title">
          <span className="signal-case-file__section-num">004</span> Objectives
        </h4>
        <ul className="signal-case-file__list">
          <li>Establish a single source of truth for fleet assets</li>
          <li>Make verification details fast to find and hard to misinterpret</li>
          <li>Maintain a clear "on file" vs "missing" status</li>
          <li>Support a simple, repeatable workflow for adding new assets and documents</li>
        </ul>
      </section>

      <section className="signal-case-file__section">
        <h4 className="signal-case-file__section-title">
          <span className="signal-case-file__section-num">005</span> Build
        </h4>

        <div className="signal-case-file__subsection">
          <h5 className="signal-case-file__subtitle">&rarr; Standardized asset records</h5>
          <p>Each asset entry follows a consistent structure so anyone can scan it quickly: year and model, VIN, plate, permit number, owner, and a status indicator for whether required documents are on file.</p>
        </div>

        <div className="signal-case-file__subsection">
          <h5 className="signal-case-file__subtitle">&rarr; Gap tracking</h5>
          <p>Alongside the inventory, a dedicated register of missing trailers and missing documentation. This turns the wiki from "reference only" into an operational tool that drives follow-ups.</p>
        </div>

        <div className="signal-case-file__subsection">
          <h5 className="signal-case-file__subtitle">&rarr; Ongoing intake and maintenance</h5>
          <p>A repeatable process to catalog new vehicle documents, attach or link proof and supporting files, and keep the wiki current as the fleet changes.</p>
        </div>
      </section>

      <section className="signal-case-file__section">
        <h4 className="signal-case-file__section-title">
          <span className="signal-case-file__section-num">006</span> Implementation Principles
        </h4>
        <ul className="signal-case-file__list">
          <li><strong className="text-theme-text">Information design first.</strong> Define the fields that matter for compliance and day-to-day ops.</li>
          <li><strong className="text-theme-text">Consistency over complexity.</strong> Uniform entries and naming conventions reduce training time.</li>
          <li><strong className="text-theme-text">Progress visibility.</strong> Missing items are treated as first-class data, not side notes.</li>
        </ul>
      </section>

      <section className="signal-case-file__section">
        <h4 className="signal-case-file__section-title">
          <span className="signal-case-file__section-num">007</span> Outcome
        </h4>
        <ul className="signal-case-file__list">
          <li><strong className="text-theme-text">Faster lookups.</strong> VIN, plate, permit, and ownership retrievable in seconds.</li>
          <li><strong className="text-theme-text">Reduced risk.</strong> Missing documentation surfaces early, not at deadline.</li>
          <li><strong className="text-theme-text">Smoother handoffs.</strong> New team members self-serve answers without tribal knowledge.</li>
          <li><strong className="text-theme-text">Operational readiness.</strong> Supports insurance renewals, audits, incident reporting, and jobsite requirements.</li>
        </ul>
      </section>

      <section className="signal-case-file__section">
        <h4 className="signal-case-file__section-title">
          <span className="signal-case-file__section-num">008</span> Signal
        </h4>
        <p>A demonstration of building systems that scale beyond one person &mdash; translating a messy real-world process into a clear, maintainable structure with a strong operational-documentation and compliance mindset baked in.</p>
      </section>
    </>
  ),
};

export default gulfFleetVehicleWiki;
