"use client";

import { useEffect, useState } from "react";
import { calculateDuration } from "@/lib/data";

/**
 * The page is built once per deploy, so a "… - Present" duration computed at build
 * time slowly goes stale. Render the build-time value (`initial`, so hydration
 * matches), then recompute against today's date in the browser.
 */
export default function Duration({ period, initial, suffix }: { period: string; initial: string; suffix: string }) {
  const [text, setText] = useState(initial);
  useEffect(() => {
    if (/present/i.test(period)) setText(calculateDuration(period, new Date()));
  }, [period]);
  return (
    <>
      {text}
      {suffix}
    </>
  );
}
