import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND } from '@/lib/site.ts';

export const metadata: Metadata = {
  title: 'Why I built this',
  description: 'Why First Principles Money exists: using money on purpose, from first principles, so you can choose your own life.',
};

export default function Page() {
  return (
    <main className="prose">
      <Link href="/">Back to home</Link>
      <h1>Why I built this</h1>
      <p>I built {BRAND} because most people use their money reactively instead of proactively.</p>
      <p>We buy what we&apos;re told to buy. Most of those things end up owning us instead of the other way around.</p>
      <p>I think we should start from first principles with how we use our money, our time and everything else we have. That&apos;s how we get to real freedom, for ourselves and for our families.</p>
      <p>This site is a place to work that out. It&apos;s education and a self-assessment, not advice, and what you enter stays in your browser.</p>
      <p><Link href="/start">Start with what you want</Link></p>
    </main>
  );
}
