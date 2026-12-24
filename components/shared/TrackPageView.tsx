"use client";

import { useEffect } from "react";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

interface TrackPageViewProps {
  event: AnalyticsEventName;
  params: Record<string, string | number | boolean | undefined>;
}

export function TrackPageView({ event, params }: TrackPageViewProps) {
  useEffect(() => {
    trackEvent(event, params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event]);

  return null;
}
