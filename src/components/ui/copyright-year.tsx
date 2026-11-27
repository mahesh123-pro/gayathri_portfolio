"use client";
import { useSyncExternalStore } from "react";
function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 3600000);
  window.addEventListener("focus", onChange);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", onChange);
  };
}
function getYear() {
  return new Date().getFullYear();
}
export function CopyrightYear({ initialYear }: { initialYear: number }) {
  return useSyncExternalStore(subscribe, getYear, () => initialYear);
}
