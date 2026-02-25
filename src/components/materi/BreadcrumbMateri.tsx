"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { usePathname } from "next/navigation";
import { findMateriItem } from "@/data/materiIndex";

export function BreadcrumbMateri() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean); // e.g. ['materi', 'html', 'pengenalan']

  // If not in a specific track, just show basic breadcrumb
  if (segments.length < 3) {
    return (
      <nav aria-label="Breadcrumb" className="my-6">
        <ol className="list-none flex items-center space-x-2 text-sm text-gray-500">
          <li>
            <Link
              href="/"
              className="hover:text-primary transition-colors flex items-center">
              <Home size={14} className="mr-1" />
              Beranda
            </Link>
          </li>
          <li>
            <ChevronRight size={14} />
          </li>
          <li className="text-dark font-medium cursor-default">Materi</li>
        </ol>
      </nav>
    );
  }

  const trackId = segments[1];
  const slug = segments[2];
  const data = findMateriItem(trackId, slug);

  return (
    <nav aria-label="Breadcrumb" className="my-6">
      <ol className="list-none flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <li>
          <Link
            href="/materi"
            className="hover:text-primary transition-colors flex items-center">
            <Home size={14} className="mr-1" />
            Materi
          </Link>
        </li>
        <li>
          <ChevronRight size={14} className="text-gray-400" />
        </li>

        {data ? (
          <>
            <li>
              <span className="cursor-default flex items-center gap-1">
                <span>{data.track.icon}</span>
                {data.track.title}
              </span>
            </li>
            <li>
              <ChevronRight size={14} className="text-gray-400" />
            </li>
            <li className="text-dark font-medium truncate max-w-[200px] sm:max-w-none">
              {data.item.title}
            </li>
          </>
        ) : (
          <li className="text-dark font-medium">Beban Materi</li>
        )}
      </ol>
    </nav>
  );
}
