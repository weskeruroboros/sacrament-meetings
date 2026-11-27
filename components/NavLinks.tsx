'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavLinksProps {
  isSignedIn?: boolean;
}

export default function NavLinks({ isSignedIn = false }: NavLinksProps) {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/meetings', label: 'All Meetings' },
    { href: '/meetings/current', label: "Current Week's Meeting" },
    { href: '/meetings/new', label: 'New Meeting' },
  ];

  return (
    <nav className="flex flex-wrap items-center gap-4 text-sm font-medium">
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`transition-colors py-1 border-b-2 ${
              isActive
                ? 'border-blue-200 text-white'
                : 'border-transparent text-blue-100 hover:text-white'
            }`}
          >
            {link.label}
          </Link>
        );
      })}
      {isSignedIn ? (
        <form action="/api/auth/signout" method="post">
          <button
            type="submit"
            className="rounded bg-blue-700 px-3 py-1 text-white hover:bg-blue-600 transition"
          >
            Sign Out
          </button>
        </form>
      ) : (
        <Link
          href="/login"
          className="rounded bg-blue-700 px-3 py-1 text-white hover:bg-blue-600 transition"
        >
          Bishopric Sign In
        </Link>
      )}
    </nav>
  );
}
