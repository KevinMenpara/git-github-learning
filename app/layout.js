import { Inter } from 'next/font/google';
import Shell from './components/Shell';
import { siteDescription, siteName, siteUrl } from './lib/site';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  metadataBase: new URL(siteUrl + '/'),
  title: { default: siteName, template: `%s | ${siteName}` },
  description: siteDescription,
  authors: [{ name: 'Kevin Menpara', url: 'https://kevinmenpara.github.io/portfolio/' }],
  openGraph: {
    title: siteName,
    description: siteDescription,
    type: 'website',
    siteName,
    images: [{ url: 'og.png', width: 1200, height: 630, alt: siteName }],
  },
  twitter: { card: 'summary_large_image', title: siteName, description: siteDescription, images: ['og.png'] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
