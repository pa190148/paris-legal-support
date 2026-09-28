import Link from 'next/link';

export const metadata = {
  title: 'About',
  description: 'Mackenzie Paris: nearly 15 years in public safety and healthcare operations, now supporting attorneys remotely.',
};

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>About Mackenzie Paris</h1>
          <p className="muted">Founder &amp; Legal Virtual Assistant</p>
          <p className="lead">Operations, compliance, and documentation experience, applied to law-office support.</p>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <p>
            I have spent nearly 15 years in public safety and healthcare across South Central Pennsylvania,
            work where a missed detail has real consequences. That experience shaped how I approach
            legal administration: document everything, verify twice, and communicate clearly.
          </p>
          <h2>Background</h2>
          <ul className="checks">
            <li>York County 911: Communications Training Officer</li>
            <li>Health system quality assurance and quality improvement, including electronic patient care record review</li>
            <li>Program compliance, SOP development, and PII/PHI data privacy oversight for a state-contracted program</li>
            <li>Working familiarity with Pennsylvania court procedures, including Lancaster County, and the PA Rules of Civil Procedure</li>
            <li>Nearly 15 years across eight EMS agencies; Pennsylvania-licensed EMT</li>
          </ul>
          <h2>Education</h2>
          <ul className="checks">
            <li>Academic Certificate in Paralegal Studies (conferred March 2026)</li>
            <li>B.S. in Criminal Justice: Forensic Psychology, with a minor in Pre-Law (in progress), Liberty University Online</li>
          </ul>
          <p className="note">
            The paralegal certificate is an academic credential, not a professional paralegal certification.
            I am not an attorney, and I do not provide legal advice.
          </p>
          <p><Link href="/contact" className="btn">Work with me</Link></p>
        </div>
      </section>
    </>
  );
}
