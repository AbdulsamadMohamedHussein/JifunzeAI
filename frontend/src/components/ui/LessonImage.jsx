import { useEffect, useState } from "react";

/**
 * Shows a real photograph when one exists for a lesson or an object.
 * If the file is missing or cannot be decoded, the emoji is shown instead so
 * the interface never breaks.
 */
export default function LessonImage({ src, alt, emoji, className = "" }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className={`lesson-photo fallback ${className}`} aria-hidden="true">
        {emoji || "✨"}
      </div>
    );
  }

  return (
    <img
      className={`lesson-photo ${className}`}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
