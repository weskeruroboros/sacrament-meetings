'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';
import type { SacramentMeeting } from '@/lib/types';

export function MeetingSearch() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const [liveResults, setLiveResults] = useState<SacramentMeeting[]>([]);
  const [isSearchingApi, setIsSearchingApi] = useState(false);

  const handleSearch = useDebouncedCallback(async (term: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1');
    if (term) {
      params.set('query', term);
    } else {
      params.delete('query');
    }
    replace(`${pathname}?${params.toString()}`);

    if (!term.trim()) {
      setLiveResults([]);
      return;
    }

    try {
      setIsSearchingApi(true);
      const res = await fetch(`/api/meetings?query=${encodeURIComponent(term.trim())}`);
      if (res.ok) {
        const data: SacramentMeeting[] = await res.json();
        setLiveResults(data.slice(0, 3));
      }
    } catch {
      setLiveResults([]);
    } finally {
      setIsSearchingApi(false);
    }
  }, 300);

  return (
    <div className="mb-6">
      <div className="relative">
        <input
          type="search"
          placeholder="Search by speaker, leader, or meeting type..."
          defaultValue={searchParams.get('query')?.toString()}
          onChange={(e) => handleSearch(e.target.value)}
          aria-label="Search meetings"
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        {isSearchingApi && (
          <span className="mt-1.5 block text-xs text-gray-600">
            Fetching live matches from /api/meetings...
          </span>
        )}
      </div>

      {liveResults.length > 0 && (
        <div
          aria-label="Live API search preview"
          className="mt-2 rounded-lg border border-blue-200 bg-blue-50/70 p-3"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-900 mb-2">
            Quick Matches ({liveResults.length})
          </p>
          <ul className="space-y-1.5">
            {liveResults.map((m) => (
              <li key={m.id} className="flex items-center justify-between text-sm">
                <span className="text-gray-800">
                  <strong className="font-medium">{m.date}</strong> — {m.meetingType} (Presiding: {m.presiding})
                </span>
                <Link
                  href={`/meetings/${m.id}`}
                  className="text-blue-700 hover:text-blue-900 font-semibold underline"
                >
                  Open
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
