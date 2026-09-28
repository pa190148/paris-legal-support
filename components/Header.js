import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Paris Legal Support home">
          <Image src="/logo.png" alt="Paris Legal Support" width={900} height={299} className="brand-logo" priority />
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
