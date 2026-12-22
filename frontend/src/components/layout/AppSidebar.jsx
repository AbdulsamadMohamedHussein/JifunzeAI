import { ChevronRight } from "lucide-react";

import { AI_TEACHER_PAGE, NAV_ITEMS } from "../../modules/registry";

export default function AppSidebar({ page, onNavigate, t = () => "" }) {
  return (
    <aside className="sidebar">
      <div className="side-heading">{t("side.myLearning") || "MY LEARNING"}</div>

      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = page === item.id;

        return (
          <button
            key={item.id}
            type="button"
            className={`nav-item ${isActive ? "active" : ""}`}
            aria-current={isActive ? "page" : undefined}
            onClick={() => onNavigate(item.id)}
          >
            <Icon size={19} aria-hidden="true" />
            <span>{t(`nav.${item.id}`) || item.label}</span>
            {isActive && <span className="nav-dot" aria-hidden="true" />}
          </button>
        );
      })}

      <div className="side-bottom">
        <div className="teacher-card">
          <div className="teacher-avatar" aria-hidden="true">🤖</div>
          <b>{t("side.teacherName") || "AI Teacher"}</b>
          <small>{t("side.teacherLine") || "Let's learn together!"}</small>
          <button type="button" onClick={() => onNavigate(AI_TEACHER_PAGE)}>
            {t("side.meetTeacher") || "Meet your teacher"} <ChevronRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
