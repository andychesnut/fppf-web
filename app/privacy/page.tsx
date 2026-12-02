import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND, legalEntity, postalAddress } from '@/lib/site.ts';

export const metadata: Metadata = { title: 'Privacy' };

export default function Page() {
  const address = postalAddress();
  return (
    <main className="prose">
      <Link href="/">Back to home</Link>
      <h1>Privacy</h1>
      <p className="muted small">Last updated December 2, 2026.</p>
      <p>{BRAND} is operated by {legalEntity()}{address ? ', ' + address : ''}. This page says what we collect and what we do with it.</p>
      <h2>What we collect</h2>
      <ul className="list">
        <li><strong>Your snapshot answers.</strong> They are scored in your browser. If you save your map, they are sent once to be scored again and are then discarded. We do not store individual answers.</li>
        <li><strong>Your saved result,</strong> only if you ask us to save it: your email address, the state of each area, your situation load, and your runway range in months.</li>
        <li><strong>The questions, your own words, and your numbers.</strong> Everything you answer or type at Start, Home, and What if is kept in your browser and nowhere else. It is never sent to us. You can erase it from the Home screen.</li>
        <li><strong>A bank or card file you choose at Spending.</strong> It is read in your browser tab and is never uploaded to us or stored. Close the tab and it is gone. Only the repeating charges you choose to add to your review are saved, and only on your device.</li>
        <li><strong>The earlier planner.</strong> The sentence and the numbers you type are worked out in your browser and saved only there, so you can come back to your plan. They are never sent to us. You can erase them from the plan page.</li>
        <li><strong>The waitlist,</strong> only if you join it: your email address and the planned price shown to you. Nothing else, and nothing is charged.</li>
        <li><strong>A purchase,</strong> only if you buy something: your email address, the amount, the date, and Stripe&apos;s reference for the payment. Stripe takes the payment on its own page. We never see or store your card details.</li>
        <li><strong>Anonymous usage counts:</strong> which step of the snapshot was reached, whether a page was opened and which question was reached, your yes or no to its two feedback questions, and whether a button was tapped, tied to a random identifier kept in your browser. They hold no email and no answers.</li>
      </ul>
      <h2>What we never collect</h2>
      <p>Account balances, account numbers, Social Security numbers, or passwords.</p>
      <h2>How we use it</h2>
      <p>To show and email your result, to tell you when something you asked about opens, and to learn which parts of the snapshot work. We do not sell personal information.</p>
      <h2>Who processes it for us</h2>
      <p>Hosting and database providers, an email delivery provider, Stripe if you pay for something, and Google Fonts, which serves the typefaces and receives your IP address when the page loads.</p>
      <h2>Your choices</h2>
      <p>You can <Link href="/delete">delete your saved result</Link> at any time. You can clear the random identifier by clearing this site&apos;s data in your browser.</p>
      <h2>Age</h2>
      <p>This site is for adults 18 and older.</p>
    </main>
  );
}
