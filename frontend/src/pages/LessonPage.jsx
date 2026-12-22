import { ArrowLeft, Headphones, MapPin, Play, Star, WifiOff, Wifi } from "lucide-react";
import { useEffect, useState } from "react";

import LessonPlayer from "../components/player/LessonPlayer";
import PracticePaper from "../components/practice/PracticePaper";
import LearningCard from "../components/ui/LearningCard";
import LessonImage from "../components/ui/LessonImage";
import PageIntro from "../components/ui/PageIntro";
import { getLessonGroups, normaliseGroups } from "../modules/content";
import { getLessonImage, getMapLink } from "../modules/images";
import { useLessonContent } from "../hooks/useLessonContent";

// Learning areas that need a blank writing sheet next to the lesson cards.
const PRACTICE_SLUGS = new Set(["writing", "mathematics"]);

const PRACTICE_CAPTION_KEYS = {
  writing: "lesson.practiceWriting",
  mathematics: "lesson.practiceMaths"
};

export default function LessonPage({
  module,
  lessons,
  loading,
  error,
  onSpeak,
  onComplete,
  completing,
  studentId,
  initialLessonId,
  language = "en",
  t = () => ""
}) {
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [guideIndex, setGuideIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const remoteContent = useLessonContent(selectedLesson?.id, language);

  useEffect(() => {
    setSelectedLesson(null);
    setPlaying(false);
  }, [module?.slug]);

  useEffect(() => {
    setGuideIndex(0);
  }, [selectedLesson?.id]);

  // "Continue learning" on the home screen opens the exact lesson.
  useEffect(() => {
    if (!initialLessonId) return;
    const match = lessons.find((lesson) => lesson.id === initialLessonId);
    if (match) setSelectedLesson(match);
  }, [initialLessonId, lessons]);

  if (!module) return null;

  const groups = selectedLesson
    ? (remoteContent?.content
        ? normaliseGroups(remoteContent.content)
        : getLessonGroups(selectedLesson.slug))
    : [];
  const content = groups.flatMap((group) => group.items);
  const languageNote = remoteContent?.fallback ? t("content.englishFallback") : "";
  const showPractice = Boolean(selectedLesson) && PRACTICE_SLUGS.has(module.slug);
  const guides = content.length > 0
    ? content.map((item) => item[0])
    : selectedLesson ? [selectedLesson.title] : [];
  const activeGuide = guides[guideIndex] || guides[0] || "Aa";
  const mapLink = selectedLesson ? getMapLink(selectedLesson.slug) : null;

  if (selectedLesson && playing) {
    return (
      <LessonPlayer
        lesson={selectedLesson}
        items={content}
        category={module.slug}
        studentId={studentId}
        speak={(text, options) => onSpeak({ label: text }, options)}
        onExit={() => setPlaying(false)}
        t={t}
        onFinish={(stars) => {
          setPlaying(false);
          onComplete(selectedLesson, stars);
        }}
      />
    );
  }

  return (
    <section>
      {selectedLesson ? (
        <>
          <button type="button" className="back-btn" onClick={() => setSelectedLesson(null)}>
            <ArrowLeft size={16} aria-hidden="true" /> {t("lesson.backTo", { name: module.name })}
          </button>

          <PageIntro
            eyebrow={t("lesson.eyebrow")}
            title={`${selectedLesson.icon} ${selectedLesson.title}`}
            description={selectedLesson.description}
          />

          {languageNote && (
            <p className="language-note" role="status">{languageNote}</p>
          )}

          <LessonImage
            className="lesson-hero"
            src={getLessonImage(selectedLesson.slug)}
            alt={selectedLesson.title}
            emoji={selectedLesson.icon}
          />

          <div className="lesson-meta">
            <span className="meta-chip age">
              {t("lesson.ages", { min: selectedLesson.ageMin, max: selectedLesson.ageMax })}
            </span>
            <span className="meta-chip">{t("lesson.levelChip", { level: selectedLesson.difficulty })}</span>
            <span className="meta-chip">{t("lesson.minutes", { count: selectedLesson.durationMinutes })}</span>
            <span className={`meta-chip ${selectedLesson.isOfflineReady ? "offline" : "online"}`}>
              {selectedLesson.isOfflineReady
                ? <><WifiOff size={13} aria-hidden="true" /> {t("lesson.offline")}</>
                : <><Wifi size={13} aria-hidden="true" /> {t("lesson.needsDownload")}</>}
            </span>
            {mapLink && (
              <a className="meta-chip map-chip" href={mapLink.url} target="_blank" rel="noreferrer">
                <MapPin size={13} aria-hidden="true" /> {t("lesson.mapChip", { place: mapLink.place })}
              </a>
            )}
          </div>

          <button type="button" className="primary-btn start-btn" onClick={() => setPlaying(true)}>
            <Play size={17} aria-hidden="true" /> {t("lesson.start")}
          </button>

          {showPractice && (
            <>
              <div className="guide-row" role="group" aria-label={t("lesson.chooseTrace")}>
                <span className="guide-row-label">
                  {module.slug === "mathematics" ? t("lesson.practise") : t("lesson.trace")}
                </span>
                {guides.map((guide, index) => (
                  <button
                    key={guide}
                    type="button"
                    className={`guide-chip ${index === guideIndex ? "active" : ""}`}
                    onClick={() => {
                      setGuideIndex(index);
                      onSpeak({ label: guide });
                    }}
                  >
                    {guide}
                  </button>
                ))}
              </div>

              <PracticePaper guide={activeGuide} caption={t(PRACTICE_CAPTION_KEYS[module.slug])} />
            </>
          )}

          {content.length > 0 ? (
            groups.map((group) => (
              <section className="lesson-group" key={group.title || "all"}>
                {group.title && (
                  <div className="group-head">
                    <h2>
                      <span aria-hidden="true">{group.emoji}</span> {group.title}
                      <span className="group-count">{group.items.length}</span>
                    </h2>
                    {group.description && <p>{group.description}</p>}
                  </div>
                )}
                <div className="learning-grid">
                  {group.items.map((item) => (
                    <LearningCard key={item[0]} item={item} onSpeak={onSpeak} />
                  ))}
                </div>
              </section>
            ))
          ) : (
            <p className="empty-state">{t("lesson.empty")}</p>
          )}

          <button
            type="button"
            className="primary-btn complete-btn"
            disabled={completing}
            onClick={() => onComplete(selectedLesson)}
          >
            <Star size={17} aria-hidden="true" />
            {completing ? t("lesson.saving") : t("lesson.finish")}
          </button>
        </>
      ) : (
        <>
          <PageIntro
            eyebrow={t("lesson.eyebrow")}
            title={`${module.name} ${module.emoji}`}
            description={module.description}
          />

          <div className="tip">
            <Headphones size={16} aria-hidden="true" /> {t("lesson.tapTip")}
          </div>

          {loading && <p className="empty-state">{t("lesson.loading")}</p>}

          {!loading && error && (
            <p className="empty-state error" role="alert">{error}</p>
          )}

          {!loading && !error && lessons.length === 0 && (
            <p className="empty-state">{t("lesson.none")}</p>
          )}

          {!loading && !error && lessons.length > 0 && (
            <div className="learning-grid">
              {lessons.map((lesson) => (
                <button
                  type="button"
                  key={lesson.id}
                  className="lesson-card"
                  onClick={() => {
                    setSelectedLesson(lesson);
                    onSpeak({ label: lesson.title, detail: lesson.description });
                  }}
                >
                  <span className="lesson-card-level">
                    {t("lesson.levelChip", { level: lesson.difficulty })}
                  </span>
                  <LessonImage
                    className="card-photo"
                    src={getLessonImage(lesson.slug)}
                    alt={lesson.title}
                    emoji={lesson.icon}
                  />
                  <h3>{lesson.title}</h3>
                  <p>{lesson.description}</p>
                  <span className="lesson-card-meta">
                    {t("lesson.ages", { min: lesson.ageMin, max: lesson.ageMax })} ·{" "}
                    {t("lesson.minutes", { count: lesson.durationMinutes })}
                  </span>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
