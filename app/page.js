import { Schibsted_Grotesk } from 'next/font/google';
import Showcase from '../components/Showcase';
import { GROUPS } from '../lib/products';
import s from './home.module.css';

const sans = Schibsted_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--dp-sans' });

export const metadata = {
  title: 'Devnetra Flagship Products',
  description: 'Web apps, Windows software and Chrome extensions by Devnetra Consultancy.',
};

export default function Home() {
  return (
    <div className={`dp-home ${s.page} ${sans.variable}`} lang="en">
      <Showcase groups={GROUPS} />
    </div>
  );
}
