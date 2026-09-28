export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://parislegalsupport.com';
  return ['', '/services', '/about', '/contact'].map((p) => ({ url: base + p, lastModified: new Date() }));
}
