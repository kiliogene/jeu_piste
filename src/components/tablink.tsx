'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function TabLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const isActive = pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`
        px-6 py-4 font-medium transition-colors
        border-b-2
        ${
          isActive
            ? 'border-blue-600 text-blue-600'
            : 'border-transparent hover:border-blue-300 text-blue-800'
        }
      `}
    >
      {label}
    </Link>
  );
}