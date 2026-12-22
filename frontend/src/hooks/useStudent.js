import { useCallback, useEffect, useState } from "react";

import { api } from "../services/api";

const STORAGE_KEY = "jifunzeai.learner";

function readStoredLearner() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return stored && Number.isInteger(stored.id) ? stored : null;
  } catch {
    return null;
  }
}

/**
 * Keeps the active learner profile. Only a first name and an age are stored
 * on the device, and they can be removed at any time.
 *
 * The saved profile is re-checked against the local database on start-up: if
 * the database was reset or the profile was deleted, the app returns to
 * onboarding instead of showing empty screens for a learner that no longer
 * exists.
 */
export function useStudent() {
  const [student, setStudent] = useState(readStoredLearner);
  const [registering, setRegistering] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const stored = readStoredLearner();
    if (!stored) return undefined;

    let cancelled = false;

    api
      .student(stored.id)
      .then((fresh) => {
        if (!cancelled) setStudent(fresh);
      })
      .catch((apiError) => {
        if (cancelled || apiError.code !== "STUDENT_NOT_FOUND") return;
        localStorage.removeItem(STORAGE_KEY);
        setStudent(null);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const register = useCallback(async ({ name, age }) => {
    setRegistering(true);
    setError("");

    try {
      const created = await api.createStudent({ name, age });
      setStudent(created);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(created));
      return created;
    } catch (apiError) {
      setError(apiError.message);
      return null;
    } finally {
      setRegistering(false);
    }
  }, []);

  const clear = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setStudent(null);
  }, []);

  return { student, register, registering, error, clear };
}
