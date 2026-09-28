import Link from 'next/link';

export default function Footer() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'Info@parislegalsupport.com';
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand brand-footer">Paris <span>Legal Support</span></div>
            <p className="muted">Remote administrative and case-support services for attorneys and small law firms.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <p><Link href="/services">Services</Link></p>
            <p><Link href="/about">About</Link></p>
            <p><Link href="/contact">Contact</Link></p>
          </div>
          <div>
            <h4>Contact</h4>
            <p><a href={`mailto:${email}`}>{email}</a></p>
            <p><a href="tel:+17176937769">(717) 693-7769</a></p>
            <p className="muted">Elizabethtown, Pennsylvania</p>
          </div>
        </div>
        <p className="disclaimer">
          Paris Legal Support is not a law firm and does not provide legal advice, legal representation,
          or the practice of law. Services are administrative and clerical in nature and are performed at
          the direction and under the supervision of the client attorney, who remains responsible for all
          legal work product. Use of this website does not create an attorney-client relationship.
        </p>
        <p className="muted small">&copy; {new Date().getFullYear()} Paris Legal Support. All rights reserved.</p>
      </div>
    </footer>
  );
}
