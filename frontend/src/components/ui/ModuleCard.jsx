import { ChevronRight } from "lucide-react";

export default function ModuleCard({ module, lessonCount, onSelect }) {
  return (
    <button type="button" className="module-card" onClick={() => onSelect(module.slug)}>
      <div className="module-icon" style={{ background: module.color }} aria-hidden="true">
        {module.emoji}
      </div>
      <h3>{module.name}</h3>
      <p>{module.description}</p>
      <span className="explore">
        {lessonCount ? `${lessonCount} lessons` : "Let's explore"}
        <ChevronRight size={14} aria-hidden="true" />
      </span>
    </button>
  );
}
