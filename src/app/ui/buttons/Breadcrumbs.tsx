"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import formatBreadcrumbs from "../../utils/formattBredcrumbts";

interface BreadcrumbsProps {
  color?: string;
}
export default function Breadcrumbs({ color}: BreadcrumbsProps) {
  const pathname = usePathname();

  const segments = pathname
    .split("/")
    .filter(Boolean);

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-2 text-detail font-family-secondary mb-[8vh]">
        <li>
          <Link href="/" className={`text-neutral-500 hover:text-${color}`}>
            Home
          </Link>
        </li>

        {segments.map((segment, index) => {
          const href = "/" + segments.slice(0, index + 1).join("/");

          const isLast = index === segments.length - 1;

          return (
            <li key={href} className="flex items-center gap-2">
              <span className="text-neutral-300">/</span>

              {isLast ? (
                <span className={`text-${color} capitalize`}>
                  {decodeURIComponent(formatBreadcrumbs(segment))}
                </span>
              ) : (
                <Link
                  href={href}
                  className={`text-neutral-500 hover:text-${color} capitalize`}
                >
                  {decodeURIComponent(formatBreadcrumbs(segment))}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
