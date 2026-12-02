import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/Footer.tsx';
import { Seen } from '../Seen.tsx';

export const metadata: Metadata = { title: 'Checkout cancelled', robots: { index: false } };

export default function Page() {
  return (
    <>
      <main className="prose">
        <h1>No payment was taken.</h1>
        <p>You left checkout before paying, so nothing was charged.</p>
        <p><Link href="/offer">Back to the monthly review</Link></p>
        <p><Link href="/start">Use the free version</Link></p>
        <Seen name="checkout_cancel" />
      </main>
      <Footer />
    </>
  );
}
