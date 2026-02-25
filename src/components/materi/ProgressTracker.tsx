"use client";

import { useEffect } from "react";
import { useCourseProgress } from "@/hooks/useCourseProgress";

interface ProgressTrackerProps {
  trackId: string;
  slug: string;
}

export function ProgressTracker({ trackId, slug }: ProgressTrackerProps) {
  const { markCompleted } = useCourseProgress(trackId);

  useEffect(() => {
    markCompleted(slug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackId, slug]);

  return null; // This component does not render anything visually
}
