import Link from 'next/link';

export const metadata = {
  title: 'Services',
  description: 'Legal virtual assistant and medical malpractice litigation support services, with clear scope and transparent pricing.',
};

const legal = [
  'Client intake follow-up and conflict-check data entry',
  'Calendar, deadline, and hearing-date tracking',
  'Document organization, file indexing, and exhibit preparation',
  'E-filing preparation for attorney review and submission',
  'Drafting routine correspondence and templated documents for attorney review',
  'Case timelines, chronologies, and record summaries',
  'Client communication and appointment scheduling',
  'Legal research support: locating rules, forms, and local procedures for attorney review',
  'Practice-management setup (Clio, MyCase, and similar), templates, and checklists',
];

const medicalLitigation = [
  'Medical record collection, organization, and indexing',
  'Chronological summaries and timelines built from the medical record',
  'Flagging documentation gaps, inconsistencies, or standard-of-care red flags for attorney review',
  'Records-request tracking and follow-up with providers and facilities',
  'Terminology translation and plain-language summaries of clinical documentation for the case file',
  'Organizing records for expert review and deposition preparation',
];

export default function Services() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Services</h1>
          <p className="lead">Clearly scoped administrative support. Everything is prepared for professional review.</p>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div className="card">
            <h2>Legal virtual assistance</h2>
            <p className="muted">For solo attorneys and small firms.</p>
            <ul className="checks">{legal.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
          <div className="card">
            <h2>Medical malpractice &amp; PI litigation support</h2>
            <p className="muted">For attorneys handling medical malpractice or personal injury cases, drawing on a clinical background in EMS and hospital quality assurance.</p>
            <ul className="checks">{medicalLitigation.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2>Pricing</h2>
          <div className="grid-3">
            <div className="card">
              <h3>Paid trial project</h3>
              <p className="price">Fixed price</p>
              <p>A single, defined task with a written scope. 50% deposit to start, 50% on completion.</p>
            </div>
            <div className="card">
              <h3>Hourly</h3>
              <p className="price">From $45/hr</p>
              <p>Flexible support as needed. Rates depend on task complexity. Invoiced monthly.</p>
            </div>
            <div className="card">
              <h3>Monthly retainer</h3>
              <p className="price">Custom</p>
              <p>Reserved weekly hours at a preferred rate for firms that want consistent support.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>What I do not do</h2>
          <p>
            I do not give legal or medical advice, represent clients, appear in court, sign on your behalf,
            or make legal or clinical judgments. I am not an attorney or a medical professional. Medical
            record review is organizational and summary work only; determinations of standard of care,
            causation, or damages remain with the attorney and any retained expert. All work is done at
            the direction of, and reviewed by, a licensed attorney or the responsible professional.
          </p>
          <p><Link href="/contact" className="btn">Start with a trial project</Link></p>
        </div>
      </section>
    </>
  );
}
