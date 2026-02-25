import { useState, useEffect, useCallback } from "react";

export function useCourseProgress(trackId: string) {
  const [completedSlugs, setCompletedSlugs] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const loadProgress = useCallback(() => {
    try {
      const stored = localStorage.getItem(`devcode_progress_${trackId}`);
      if (stored) {
        setCompletedSlugs(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to parse progress", e);
    }
    setIsLoaded(true);
  }, [trackId]);

  useEffect(() => {
    loadProgress();

    const handleStorageChange = () => {
      loadProgress();
    };

    window.addEventListener(`progress_updated_${trackId}`, handleStorageChange);
    return () =>
      window.removeEventListener(
        `progress_updated_${trackId}`,
        handleStorageChange,
      );
  }, [loadProgress, trackId]);

  const markCompleted = useCallback(
    (slug: string) => {
      try {
        const stored = localStorage.getItem(`devcode_progress_${trackId}`);
        let current: string[] = [];
        if (stored) {
          current = JSON.parse(stored);
        }

        if (!current.includes(slug)) {
          current.push(slug);
          localStorage.setItem(
            `devcode_progress_${trackId}`,
            JSON.stringify(current),
          );

          // Dispatch event cleanly (setTimeout avoids synchronous render collisions)
          setTimeout(() => {
            window.dispatchEvent(new Event(`progress_updated_${trackId}`));
          }, 0);
        }
      } catch (e) {
        console.error("Failed to save progress", e);
      }
    },
    [trackId],
  );

  return { completedSlugs, isLoaded, markCompleted };
}
