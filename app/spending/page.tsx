import type { Metadata } from 'next';
import { Spending } from './Spending.tsx';

export const metadata: Metadata = {
  title: 'See where your money goes',
  description: 'Read a bank or card CSV file on your own device. Nothing is uploaded or stored on our servers.',
};

export default function Page() {
  return <Spending />;
}
