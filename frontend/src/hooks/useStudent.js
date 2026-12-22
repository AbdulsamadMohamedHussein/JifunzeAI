import { useCallback, useState } from "react";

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
 */
export function useStudent() {
  const [student, setStudent] = useState(readStoredLearner);
  const [registering, setRegistering] = useState(false);
  const [error, setError] = useState("");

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
