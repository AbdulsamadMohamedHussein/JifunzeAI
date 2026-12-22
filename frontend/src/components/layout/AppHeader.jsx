import { Sparkles } from "lucide-react";

import ConnectionBadge from "../ui/ConnectionBadge";

export default function AppHeader({ student, stars, online, checked }) {
  const initial = student?.name?.trim()?.charAt(0)?.toUpperCase() || "J";

  return (
    <header className="topbar">
      <div className="brand-small">
        <div className="brand-icon" aria-hidden="true">📚</div>
        <div>
          <b>JifunzeAI</b>
          <small>Learn. Read. Speak. Discover.</small>
        </div>
      </div>

      <div className="top-actions">
        <ConnectionBadge online={online} checked={checked} />
        <span className="level" title="Stars earned">
          <Sparkles size={14} aria-hidden="true" /> {stars} Stars
        </span>
        <div className="profile" title={student?.name || "Learner"}>{initial}</div>
      </div>
    </header>
  );
}
