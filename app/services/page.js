import Link from 'next/link';

export const metadata = {
  title: 'Services',
  description: 'Legal virtual assistant, family law, and medical malpractice litigation support services, with clear scope and transparent pricing.',
};

const legal = [
  'Client intake follow-up and conflict-check data entry',
  'Calendar, deadline, and hearing-date tracking',
  'Document organization, file indexing, and exhibit preparation',
  'Pennsylvania e-filing preparation for attorney review and submission',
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

const familyLaw = [
    'Intake and case file setup for custody, divorce, and support matters',
    'Court date and deadline tracking across custody, divorce, and support proceedings',
    'Document organization: pleadings, financial disclosures, and exhibits',
    'Drafting routine correspondence and templated filings for attorney review',
    'Client communication and status updates throughout the case',
    'Co-parenting schedule and support-worksheet preparation for attorney review',
    'Records-request tracking (school, medical, financial) and follow-up',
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
          <div className="card">
            <h2>Family law support</h2>
            <p className="muted">For attorneys handling custody, divorce, and support matters.</p>
            <ul className="checks">{familyLaw.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2>Pricing</h2>
          <p className="muted center">Start with a trial project. Most firms move to a retainer from there.</p>
          <div className="steps">
            <div className="step"><span>1</span><h3>Trial project — $275</h3><p>One real, defined deliverable. If you retain within 14 days, the $275 credits toward your first month.</p></div>
            <div className="step"><span>2</span><h3>Monthly retainer</h3><p>Reserved capacity at a lower effective rate than hourly work. The default path for firms that want ongoing support.</p></div>
            <div className="step"><span>3</span><h3>Occasional support</h3><p>For firms that don&rsquo;t need ongoing capacity: flat-priced tasks, or hourly with an estimate up front.</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Retainer pricing</h2>
          <p className="muted">Reserve monthly hours at a lower rate than ad hoc work.</p>
          <div className="grid-3">
            <div className="card">
              <h3>10 hrs/mo</h3>
              <p className="price">$750/mo</p>
              <p className="muted small">$75/hr effective</p>
            </div>
            <div className="card">
              <h3>20 hrs/mo</h3>
              <p className="price">$1,400/mo</p>
              <p className="muted small">$70/hr effective</p>
            </div>
            <div className="card">
              <h3>40 hrs/mo</h3>
              <p className="price">$2,600/mo</p>
              <p className="muted small">$65/hr effective</p>
            </div>
          </div>

          <h3 style={{ marginTop: '48px' }}>Prefer to think in hours per week?</h3>
          <p className="muted">Same rate structure, framed weekly. Based on ~4.33 weeks per month.</p>
          <div style={{ overflowX: 'auto' }}>
            <table className="price-table">
              <thead>
                <tr>
                  <th>Weekly hours</th>
                  <th>Monthly hours</th>
                  <th>Effective rate</th>
                  <th>Monthly price</th>
                </tr>
              </thead>
              <tbody>
                <tr className="featured-row">
                  <td>5 hrs/wk</td>
                  <td>~22 hrs</td>
                  <td>$70/hr</td>
                  <td>$1,540/mo</td>
                </tr>
                <tr className="featured-row">
                  <td>10 hrs/wk</td>
                  <td>~43 hrs</td>
                  <td>$67/hr</td>
                  <td>$2,900/mo</td>
                </tr>
                <tr>
                  <td>15 hrs/wk</td>
                  <td>~65 hrs</td>
                  <td>$65/hr</td>
                  <td>$4,225/mo</td>
                </tr>
                <tr>
                  <td>20 hrs/wk</td>
                  <td>~87 hrs</td>
                  <td>$62/hr</td>
                  <td>$5,400/mo</td>
                </tr>
                <tr>
                  <td>25 hrs/wk</td>
                  <td>~108 hrs</td>
                  <td>$60/hr</td>
                  <td>$6,480/mo</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="note">Above 25 hrs/week, capacity becomes a conversation rather than a menu item &mdash; that volume is a real staffing discussion, not just a bigger number on a rate card.</p>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2>Occasional support</h2>
          <p className="muted">No ongoing retainer needed.</p>
          <div className="two-col">
            <div className="card">
              <h3>Flat-priced tasks</h3>
              <p>Bounded, well-defined work &mdash; a filing, a piece of correspondence, intake prep &mdash; priced as a flat fee agreed before work starts.</p>
            </div>
            <div className="card">
              <h3>Hourly, with an estimate</h3>
              <p className="price">$80/hr</p>
              <p>For open-ended work, billed hourly with an estimate provided up front.</p>
            </div>
          </div>
          <p className="note">Court fees and other third-party costs are always itemized separately and never bundled into a flat fee or hourly rate.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>What I do not do</h2>
          <p>
            I do not give legal or medical advice, represent clients, appear in court, sign on your behalf,
            or make legal or clinical judgments. I am not an attorney. Medical record review is
            organizational and summary work only, offered as relevant experience, not as a clinical
            capacity; determinations of standard of care, causation, or damages remain with the attorney
            and any retained expert. All work is done at the direction of, and reviewed by, a licensed
            attorney or the responsible professional.
          </p>
          <p><Link href="/contact" className="btn">Start with a trial project</Link></p>
        </div>
      </section>
    </>
  );
}
