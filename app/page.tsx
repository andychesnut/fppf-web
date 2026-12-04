import Link from 'next/link';
import { Footer } from '@/components/Footer.tsx';
import { Track } from '@/components/Track.tsx';
import { LandingTry } from '@/components/LandingTry.tsx';
import { BRAND, TAGLINE } from '@/lib/site.ts';
import { Mark } from '@/components/Mark.tsx';

// The headline is the Principal's. Next to it, the product itself: change a number and watch what moves.
export default function Home() {
  return (
    <>
      <Track name="landing_view" />
      <header className="wrap p-header"><Link href="/" className="a-brand"><Mark size={22} />{BRAND}</Link></header>
      <main className="wrap p-hero">
        <div className="p-copy">
          <h1>{TAGLINE}</h1>
          <p className="p-lede">See what a decision does to your month before you make it. Try it with the numbers here, then with your own.</p>
        </div>
        <LandingTry />
      </main>
      <Footer />
    </>
  );
}
