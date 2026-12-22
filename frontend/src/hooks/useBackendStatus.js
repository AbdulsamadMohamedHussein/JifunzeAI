import { useCallback, useEffect, useState } from "react";

import { api } from "../services/api";

const POLL_INTERVAL_MS = 20000;

/**
 * Tells the interface whether the local learning server is reachable so the
 * child always sees an honest online / offline indicator.
 */
export function useBackendStatus() {
  const [online, setOnline] = useState(false);
  const [checked, setChecked] = useState(false);

  const check = useCallback(async () => {
    try {
      const health = await api.health();
      setOnline(health.status === "ok" || health.status === "degraded");
    } catch {
      setOnline(false);
    } finally {
      setChecked(true);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    check();
    const timer = setInterval(() => {
      if (!cancelled) check();
    }, POLL_INTERVAL_MS);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [check]);

  return { online, checked, recheck: check };
}
