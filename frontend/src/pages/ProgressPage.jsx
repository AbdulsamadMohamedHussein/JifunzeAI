import { ArrowLeft, Flame, Sparkles, Trophy } from "lucide-react";
import { useEffect, useState } from "react";

import { HOME_PAGE } from "../modules/registry";
import { api } from "../services/api";

/**
 * The child's own view of what they have achieved. Every badge is computed from
 * progress the app already recorded, so nothing here can claim something that
 * did not happen.
 */
export default function ProgressPage({ student, studentId, t = () => "", onNavigate }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    api
      .studentAchievements(studentId)
      .then((value) => {
        if (!cancelled) setData(value);
      })
      .catch((problem) => {
        if (!cancelled) setError(problem.message);
      });

    return () => {
      cancelled = true;
    };
  }, [studentId]);

  const name = student?.name || t("progress.friend");

  return (
    <section className="progress-page">
      <header className="progress-head">
        <div>
          <h1>{t("progress.title")}</h1>
          <p>{t("progress.subtitle", { name })}</p>
        </div>
        <button type="button" className="back-btn" onClick={() => onNavigate(HOME_PAGE)}>
          <ArrowLeft size={15} aria-hidden="true" /> {t("progress.back")}
        </button>
      </header>

      {error && <p className="progress-error">{t("progress.error")}</p>}

      {!data && !error && <p className="progress-loading">{t("progress.loading")}</p>}

      {data && (
        <>
          <div className="progress-stats">
            <div className="progress-stat">
              <Sparkles size={18} aria-hidden="true" />
              <b>{data.stars}</b>
              <small>{t("progress.stars")}</small>
            </div>
            <div className="progress-stat">
              <Trophy size={18} aria-hidden="true" />
              <b>{data.completed}</b>
              <small>{t("progress.lessons")}</small>
            </div>
            <div className="progress-stat">
              <Flame size={18} aria-hidden="true" />
              <b>{data.streak}</b>
              <small>{t("progress.streak")}</small>
            </div>
            <div className="progress-stat">
              <span aria-hidden="true">🏅</span>
              <b>
                {data.earnedCount}/{data.badges.length}
              </b>
              <small>{t("progress.badges")}</small>
            </div>
          </div>

          {data.nextBadge ? (
            <p className="progress-next">
              {t("progress.next", {
                title: t(`badge.${data.nextBadge.code}`) || data.nextBadge.title,
                value: data.nextBadge.value,
                target: data.nextBadge.target
              })}
            </p>
          ) : (
            <p className="progress-next">{t("progress.all")}</p>
          )}

          <div className="badge-grid">
            {data.badges.map((badge) => (
              <article
                key={badge.code}
                className={`badge-card ${badge.earned ? "earned" : "locked"}`}
                aria-label={`${t(`badge.${badge.code}`) || badge.title} — ${
                  badge.earned ? t("progress.earned") : `${badge.value}/${badge.target}`
                }`}
              >
                <span className="badge-emoji" aria-hidden="true">
                  {badge.earned ? badge.emoji : "🔒"}
                </span>
                <strong>{t(`badge.${badge.code}`) || badge.title}</strong>

                {badge.earned ? (
                  <small className="badge-state">{t("progress.earned")}</small>
                ) : (
                  <>
                    <div className="badge-bar" aria-hidden="true">
                      <span style={{ width: `${Math.round((badge.value / badge.target) * 100)}%` }} />
                    </div>
                    <small className="badge-state">
                      {badge.value}/{badge.target}
                    </small>
                  </>
                )}
              </article>
            ))}
          </div>

          {data.completed === 0 && <p className="progress-hint">{t("progress.empty")}</p>}
        </>
      )}
    </section>
  );
}
