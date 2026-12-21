import Link from 'next/link';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">Remote legal virtual assistant</p>
          <h1>Administrative back-up for busy attorneys.</h1>
          <p className="lead">
            Intake, scheduling, document organization, e-filing prep, and client communication, handled
            carefully and confidentially so you can stay on billable work.
          </p>
          <div className="cta-row">
            <Link href="/contact" className="btn">Book a Paid Trial Project</Link>
            <Link href="/services" className="btn btn-ghost">See services</Link>
          </div>
          <p className="hero-note">Based in Pennsylvania, supporting attorneys remotely. Administrative and case support is available to licensed attorneys in other states, under their direction and review. Court procedure and e-filing support is focused on Pennsylvania.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>What I take off your plate</h2>
          <div className="grid-3">
            <div className="card">
              <h3>Case administration</h3>
              <p>Calendar and deadline tracking, file organization, exhibit and document indexing, and Pennsylvania e-filing preparation for your review and submission.</p>
            </div>
            <div className="card">
              <h3>Client-facing support</h3>
              <p>Intake follow-up, appointment scheduling, status updates, and professional correspondence drafted for your approval.</p>
            </div>
            <div className="card">
              <h3>Back-office operations</h3>
              <p>Inbox triage, templates and checklists, data entry, and process documentation so your firm runs the same way every time.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2>How working together starts</h2>
          <p className="muted center">Low risk for you. A defined project, defined price, and your sign-off before anything is final.</p>
          <div className="steps">
            <div className="step"><span>1</span><h3>Tell me the task</h3><p>Send a short description of a project you keep putting off.</p></div>
            <div className="step"><span>2</span><h3>Scope and quote</h3><p>You get a fixed scope and price. A 50% deposit starts the work.</p></div>
            <div className="step"><span>3</span><h3>Delivery and review</h3><p>I deliver for your review. The remaining 50% is due on completion.</p></div>
            <div className="step"><span>4</span><h3>Continue if it fits</h3><p>If you are happy, move to hourly or a monthly retainer.</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <h2>Why attorneys can trust the handoff</h2>
            <p>
              I spent nearly 15 years in public safety and healthcare operations, including 911 dispatch
              training and clinical quality assurance, where accuracy, documentation, and confidentiality
              are not optional. I now manage compliance and data privacy for a state-contracted program.
            </p>
            <p>
            I hold an Academic Certificate in Paralegal Studies and am completing a B.S. in Law and
            Policy: Pre-Law. I am not a licensed attorney or a certified paralegal, which is why every
                          deliverable is prepared for your review and you stay in control of the work.
            </p>
            <Link href="/about" className="link">More about me &rarr;</Link>
          </div>
          <div className="card highlight">
            <h3>Confidentiality by default</h3>
            <p>Client information is treated as privileged and confidential. I work under your direction, use secure tools, and will sign your NDA or confidentiality agreement before I see any file.</p>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Have a task in mind?</h2>
          <p>Send a brief description and I will reply with a scope and quote.</p>
          <Link href="/contact" className="btn btn-light">Get in touch</Link>
        </div>
      </section>
    </>
  );
}
