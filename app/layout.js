import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';

const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://parislegalsupport.com';

export const metadata = {
  metadataBase: new URL(site),
  title: {
    default: 'Paris Legal Support | Remote Legal Virtual Assistant',
    template: '%s | Paris Legal Support',
  },
  description:
    'Reliable remote administrative and case-support help for attorneys and small law firms, based in Pennsylvania: intake, scheduling, document organization, Pennsylvania e-filing prep, and client communication.',
  openGraph: {
    title: 'Paris Legal Support',
    description: 'Remote legal virtual assistant services for attorneys and small firms.',
    url: site,
    siteName: 'Paris Legal Support',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
