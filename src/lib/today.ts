"use client";

import { useSyncExternalStore } from "react";

const TIME_ZONE = "America/Port_of_Spain";

const subscribe = (onChange: () => void) => {
  // Re-check once a minute so the highlight moves at midnight if the page stays open.
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
};

function weekday() {
  return new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: TIME_ZONE }).format(new Date());
}

/** "2026-12-05" in Trinidad time. */
function isoDate() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(new Date());
}

/** Today's weekday name in Trinidad, or null while rendering on the server. */
export function useTodayName() {
  return useSyncExternalStore(subscribe, weekday, () => null);
}

/** Today's date (YYYY-MM-DD) in Trinidad, or null while rendering on the server. */
export function useTodayDate() {
  return useSyncExternalStore(subscribe, isoDate, () => null);
}
