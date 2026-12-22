import { useEffect, useState } from "react";

import { api } from "../services/api";

/**
 * Loads the lessons of one learning area. Content metadata lives in the
 * database, so new lessons appear without touching the interface.
 */
export function useLessons(categorySlug, enabled = true) {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!categorySlug || !enabled) return undefined;

    let cancelled = false;
    setLoading(true);
    setError("");

    api.lessons(categorySlug)
      .then((data) => {
        if (!cancelled) setLessons(data);
      })
      .catch((apiError) => {
        if (!cancelled) {
          setLessons([]);
          setError(apiError.message);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [categorySlug, enabled]);

  return { lessons, loading, error };
}
