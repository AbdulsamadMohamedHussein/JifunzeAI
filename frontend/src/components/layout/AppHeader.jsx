import { Settings, Sparkles } from "lucide-react";

import ConnectionBadge from "../ui/ConnectionBadge";
import { LANGUAGES } from "../../modules/i18n";

export default function AppHeader({
  student,
  stars,
  online,
  checked,
  t,
  language,
  onLanguageChange,
  onOpenParents
}) {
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
        <ConnectionBadge online={online} checked={checked} labels={{ ready: t("status.ready"), offline: t("status.offline") }} />

        <div className="lang-switch" role="group" aria-label="Language">
          {LANGUAGES.map((option) => (
            <button
              key={option.code}
              type="button"
              className={`lang-btn ${language === option.code ? "active" : ""}`}
              onClick={() => onLanguageChange(option.code)}
              aria-pressed={language === option.code}
              title={option.label}
            >
              {option.short}
            </button>
          ))}
        </div>

        <span className="level" title="Stars earned">
          <Sparkles size={14} aria-hidden="true" /> {stars} {t("stars")}
        </span>

        <button
          type="button"
          className="icon-btn parent-entry"
          onClick={onOpenParents}
          aria-label={t("parents")}
          title={t("parents")}
        >
          <Settings size={17} />
        </button>

        <div className="profile" title={student?.name || "Learner"}>{initial}</div>
      </div>
    </header>
  );
}
