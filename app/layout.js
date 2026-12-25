import { Space_Grotesk } from 'next/font/google';
import './globals.css';

const face = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '700'], display: 'swap', variable: '--face' });
const title = 'Devnetra Consultancy: software for your browser, your desktop and your studies';
const description = 'Sutra, Smriti, Kshan, Vismriti, Sentinel, NDM, NeeLine, GodWatch and FamilyVista, with screenshots of each.';

export const metadata = {
  metadataBase: new URL('https://devnetra.vercel.app'),
  title,
  description,
  openGraph: { title: 'Devnetra Consultancy', description, images: ['/og.jpg'], type: 'website' },
  twitter: { card: 'summary_large_image' },
};
export const viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={face.variable}>
      <body>{children}</body>
    </html>
  );
}
