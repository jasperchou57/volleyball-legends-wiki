"use client";

import { getReturnWindowStatus } from "@/lib/volleyball/return-window";
import { useCurrentTime } from "./useCurrentTime";

export function StyleReturnStatus({ endsAt, recordedEnded, fallback, debut = false }: {
  endsAt: string;
  recordedEnded: boolean;
  fallback: string;
  debut?: boolean;
}) {
  const now = useCurrentTime();
  return <span aria-live="polite">{getReturnWindowStatus(endsAt, now, recordedEnded, debut)?.text ?? fallback}</span>;
}
