import { useCallback, useEffect, useState } from "react";

import { api } from "../services/api";

/**
 * Loads everything the learning home shows in one request. Kept separate from
 * the summary hook so the home screen only re-renders when home data changes.
 */
export function useHomeSummary(studentId, online) {
  const [home, setHome] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!studentId || !online) {
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      setHome(await api.studentHome(studentId));
    } catch {
      setHome(null);
    } finally {
      setLoading(false);
    }
  }, [studentId, online]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { home, loading, refresh };
}
