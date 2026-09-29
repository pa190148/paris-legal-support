import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'About',
  description: 'Mackenzie Paris: nearly 15 years in public safety and healthcare operations, plus hands-on Pennsylvania civil procedure experience, now supporting attorneys remotely.',
};

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="container about-head">
          <div>
            <h1>About Mackenzie Paris</h1>
            <p className="muted">Founder &amp; Legal Virtual Assistant</p>
            <p className="lead">Nearly 15 years where a missed detail had real consequences. Now I bring that same discipline to your case files.</p>
          </div>
          <Image
            src="/mackenzie-paris.jpg"
            alt="Mackenzie Paris, Founder and Legal Virtual Assistant"
            width={480}
            height={600}
            className="about-photo"
            priority
          />
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <p>
            I spent nearly 15 years in public safety and healthcare across South Central Pennsylvania:
            training 911 communications staff, reviewing patient care records for a hospital system's
            quality assurance program, and managing compliance for a state-contracted healthcare initiative.
            None of that work forgives a missed deadline or a misfiled document, and neither does yours.
          </p>
          <p>
            I also bring something most legal VAs don't have: I've stood on the other side of the court
            process myself. For more than two years I've been a self-represented party in an active
            Pennsylvania civil case, personally filing petitions, e-filing through the county court system,
            and working directly within the PA Rules of Civil Procedure from intake to hearing. I know what
            a clerk's office expects from a filing, what a deadline actually feels like from the inside, and
            how a case file needs to be organized so nothing gets missed. That's not theory. It's hours
            spent doing it.
          </p>
          <h2>Background</h2>
          <ul className="checks">
            <li>Over two years as a self-represented litigant in an active Pennsylvania civil case: e-filing, petition drafting, and hands-on work within the PA Rules of Civil Procedure</li>
            <li>York County 911: Communications Training Officer</li>
            <li>Health system quality assurance and quality improvement, including electronic patient care record review</li>
            <li>Program compliance, SOP development, and PII/PHI data privacy oversight for a state-contracted program</li>
            <li>Working familiarity with Pennsylvania state court procedures and e-filing systems</li>
            <li>Nearly 15 years across eight EMS agencies; Pennsylvania-licensed EMT</li>
          </ul>
          <h2>Education</h2>
          <ul className="checks">
            <li>Academic Certificate in Paralegal Studies (conferred March 2026)</li>
            <li>B.S. in Criminal Justice: Forensic Psychology, with a minor in Pre-Law (in progress), Liberty University Online</li>
          </ul>
          <p className="note">
            The paralegal certificate is an academic credential, not a professional paralegal certification.
            My court experience is personal, as a party to my own case, not as a representative of others.
            I am not an attorney, and I do not provide legal advice. My EMS and healthcare background is
            offered as relevant experience only; I am not acting in a medical or clinical capacity through
            this business.
          </p>
          <p><Link href="/contact" className="btn">Work with me</Link></p>
        </div>
      </section>
    </>
  );
}
