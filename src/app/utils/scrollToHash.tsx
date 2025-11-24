"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function ScrollToHash() {
  const pathname = usePathname();
  const searchParams = useSearchParams(); // triggers on hash changes too

  useEffect(() => {
    if (typeof window === "undefined") return;

    const hash = window.location.hash;
    if (!hash) return;

    const id = hash.substring(1);
    let el = document.getElementById(id);

    if (el) {
      // Element already exists → scroll immediately
      el.scrollIntoView({ behavior: "smooth" });
      return;
    }

    // Element not yet in DOM → wait for it
    const observer = new MutationObserver(() => {
      el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        observer.disconnect();
      }
    });

    // Observe DOM changes until the element appears
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    // Safety timeout (just in case)
    setTimeout(() => observer.disconnect(), 3000);
  }, [pathname, searchParams]);

  return null;
}
