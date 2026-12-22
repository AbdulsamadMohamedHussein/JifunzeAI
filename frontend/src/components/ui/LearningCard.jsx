import { Volume2 } from "lucide-react";

import { getItemImage } from "../../modules/images";
import LessonImage from "./LessonImage";

/**
 * One picture-learning card. The same component renders letters, words,
 * animals, polite phrases and maths facts because lesson content is data.
 * Item shape: [label, detail, emoji, pronunciation]
 */
export default function LearningCard({ item, onSpeak }) {
  const [label, detail, emoji, pronunciation] = item;
  const image = getItemImage(label);

  return (
    <button type="button" className="learning-card" onClick={() => onSpeak({ label, detail })}>
      <LessonImage
        className="card-photo"
        src={image}
        alt={label}
        emoji={emoji}
      />

      <h3>{label}</h3>
      {detail && <p>{detail}</p>}

      {pronunciation && (
        <span className="pronounce" title="How to say this word">
          {pronunciation}
        </span>
      )}

      <span className="listen" aria-hidden="true">
        <Volume2 size={15} />
      </span>
    </button>
  );
}
