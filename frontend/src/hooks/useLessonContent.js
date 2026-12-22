import { useEffect, useState } from "react";

import { api } from "../services/api";

/**
 * Loads a lesson's content from the database for the chosen language.
 * Returns null while loading or when the API is unreachable, so the page can
 * fall back to the bundled content and still teach offline.
 */
export function useLessonContent(lessonId, language) {
  const [payload, setPayload] = useState(null);

  useEffect(() => {
    if (!lessonId) {
      setPayload(null);
      return undefined;
    }

    let cancelled = false;
    setPayload(null);

    api
      .lessonContent(lessonId, language)
      .then((response) => {
        if (!cancelled) setPayload(response);
      })
      .catch(() => {
        if (!cancelled) setPayload(null);
      });

    return () => {
      cancelled = true;
    };
  }, [lessonId, language]);

  return payload;
}
