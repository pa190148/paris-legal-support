import Link from 'next/link';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          Paris <span>Legal Support</span>
        </Link>
        <nav className="nav">
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/contact" className="btn btn-small">Book a Trial</Link>
        </nav>
      </div>
    </header>
  );
}
