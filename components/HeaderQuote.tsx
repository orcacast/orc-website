'use client';

import { useParams } from 'next/navigation';
import { findService } from '@/lib/services';
import { Arrow } from './UI';

export default function HeaderQuote({ label }: { label: string }) {
  const { slug } = useParams();
  const service = typeof slug === 'string' && findService(slug);
  return (
    <a className="button small" href={service ? '#contact-' + service.id : '/#contact'}>
      {label} <Arrow />
    </a>
  );
}
