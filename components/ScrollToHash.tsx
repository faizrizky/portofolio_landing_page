"use client";

import { useEffect } from "react";

const GIVE_UP_AFTER_MS = 5000;

// Coming back from a case study (/#project-<slug>), land on the card that was opened.
// Next.js does not scroll to a hash on a cross-page navigation, and the project grid
// streams in after this mounts, so wait for the card to be laid out, then scroll once.
export default function ScrollToHash() {
  useEffect(() => {
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    if (!targetId) return;

    const scrollWhenReady = () => {
      const target = document.getElementById(targetId);
      if (!target || target.getBoundingClientRect().height === 0) return false;
      target.scrollIntoView({ behavior: "instant", block: "center" });
      return true;
    };
    if (scrollWhenReady()) return;

    const observer = new MutationObserver(() => {
      if (scrollWhenReady()) stopWaiting();
    });
    const timeoutId = window.setTimeout(() => stopWaiting(), GIVE_UP_AFTER_MS);
    function stopWaiting() {
      observer.disconnect();
      window.clearTimeout(timeoutId);
    }
    observer.observe(document.body, { childList: true, subtree: true });
    return stopWaiting;
  }, []);

  return null;
}
