'use client';
import { useEffect } from 'react';
import { track } from '@/lib/client.ts';

// Counts that the page was opened. Nothing else.
export function Seen({ name }: { name: string }) {
  useEffect(() => { track(name); }, [name]);
  return null;
}
