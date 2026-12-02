import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/Footer.tsx';
import { Seen } from '../Seen.tsx';

export const metadata: Metadata = { title: 'Thank you', robots: { index: false } };

export default function Page() {
  const portal = process.env.STRIPE_PORTAL_URL || '';
  return (
    <>
      <main className="prose">
        <h1>Thank you. Your payment went through.</h1>
        <p>Stripe is emailing your receipt to the address you gave at checkout. We&apos;ll write to that same address with how to start your review.</p>
        <p><strong>Changed your mind?</strong> You can get a full refund within 14 days, no questions asked.{portal ? <> <a href={portal}>See your payment and receipt</a>.</> : null}</p>
        <p><Link href="/home">Go to your Home</Link></p>
        <p className="muted small">Education and self-assessment only. Not investment, tax, or legal advice. No outcome is promised.</p>
        <Seen name="checkout_success_view" />
      </main>
      <Footer />
    </>
  );
}
