import ContactForm from '../../components/ContactForm';

export const metadata = {
    title: 'Contact',
    description: 'Tell me about your task and get a scope and quote.',
};

export default function Contact() {
    const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'Info@parislegalsupport.com';
    // Set MS_FORM_EMBED_URL in Vercel once the Microsoft Form is built and the "Embed" URL is copied
  // from its Collect responses panel. Until then the site falls back to the original custom form.
  const formEmbedUrl = process.env.MS_FORM_EMBED_URL;
    return (
          <>
            <section className="page-head">
              <div className="container">
                <h1>Get in touch</h1>
            <p className="lead">Describe the task and I will reply with a scope and quote.</p>
      </div>
      </section>
        <section className="section">
              <div className="container two-col">
    {formEmbedUrl ? (
                  <div className="card form-embed">
                    <iframe title="Contact form" src={formEmbedUrl} allowFullScreen />
      </div>
            ) : (
                          <ContactForm />
                        )}
          <div>
                        <div className="card">
                          <h3>Prefer email?</h3>
              <p><a href={`mailto:${email}`}>{email}</a></p>
                          <p><a href="tel:+17176937769">(717) 693-7769</a></p>
                          <p className="muted">Please do not send privileged or confidential client details through this form or by initial email. Share those only after we have a signed confidentiality agreement.</p>
            </div>
            </div>
            </div>
            </section>
            </>
  );
}
