import { useCallback, useEffect, useMemo, useState } from "react";
import { WifiOff } from "lucide-react";

import AppFooter from "./components/layout/AppFooter";
import AppHeader from "./components/layout/AppHeader";
import AppSidebar from "./components/layout/AppSidebar";
import ContentToolbar from "./components/layout/ContentToolbar";
import ErrorBoundary from "./components/ui/ErrorBoundary";
import Notice from "./components/ui/Notice";
import { useBackendStatus } from "./hooks/useBackendStatus";
import { useHomeSummary } from "./hooks/useHomeSummary";
import { useLessons } from "./hooks/useLessons";
import { useSpeech } from "./hooks/useSpeech";
import { useStudent } from "./hooks/useStudent";
import { AI_TEACHER_PAGE, HOME_PAGE, MODULES, NAV_ITEMS, PROGRESS_PAGE, getModule } from "./modules/registry";
import { getStrings } from "./modules/i18n";
import AITeacherPage from "./pages/AITeacherPage";
import HomePage from "./pages/HomePage";
import ProgressPage from "./pages/ProgressPage";
import LessonPage from "./pages/LessonPage";
import OnboardingPage from "./pages/OnboardingPage";
import ParentPage from "./pages/ParentPage";
import { api } from "./services/api";

const PARENT_PAGE = "parent";
const LANGUAGE_KEY = "jifunzeai.language";

export default function App() {
  const { online, checked } = useBackendStatus();
  const { student, register, registering, error: registerError } = useStudent();
  const { speak } = useSpeech();

  const [page, setPage] = useState(HOME_PAGE);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState(null);
  const [summary, setSummary] = useState(null);
  const [categories, setCategories] = useState([]);
  const [savingProgress, setSavingProgress] = useState(false);
  const [focusLessonId, setFocusLessonId] = useState(null);
  const [language, setLanguage] = useState(() => localStorage.getItem(LANGUAGE_KEY) || "en");
  const t = getStrings(language);

  const activeModule = getModule(page);
  const { lessons, loading, error: lessonError } = useLessons(activeModule?.slug, Boolean(activeModule) && online);
  const { home, loading: homeLoading, refresh: refreshHome } = useHomeSummary(student?.id, online);

  useEffect(() => {
    if (!online) return;
    api.categories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, [online]);

  const loadSummary = useCallback(async (studentId) => {
    try {
      setSummary(await api.studentSummary(studentId));
    } catch {
      setSummary(null);
    }
  }, []);

  useEffect(() => {
    if (student?.id && online) loadSummary(student.id);
  }, [student?.id, online, loadSummary]);

  const categoryCounts = useMemo(
    () => Object.fromEntries(categories.map((category) => [category.slug, category.lessonCount])),
    [categories]
  );

  const filteredModules = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return MODULES;

    return MODULES.filter((module) =>
      `${module.name} ${module.navLabel} ${module.description}`.toLowerCase().includes(term)
    );
  }, [search]);

  const handleSpeak = useCallback(({ label, detail }, options) => {
    const spoken = detail ? `${label}. ${detail}` : label;
    if (!speak(spoken, { language, ...options })) {
      setNotice({
        message: t("notice.noSound"),
        tone: "warning"
      });
    }
  }, [speak, language, t]);

  const handleLanguage = useCallback((next) => {
    setLanguage(next);
    localStorage.setItem(LANGUAGE_KEY, next);
  }, []);

  const handleNavigate = useCallback((target, lessonId = null) => {
    setPage(target);
    setSearch("");
    setNotice(null);
    setFocusLessonId(lessonId);
  }, []);

  async function handleComplete(lesson, stars = 1) {
    if (!student) return;

    setSavingProgress(true);

    try {
      await api.recordProgress({
        studentId: student.id,
        lessonId: lesson.id,
        stars: Math.min(Math.max(stars, 1), 3),
        completed: true
      });
      setNotice({
        message: t(stars === 1 ? "notice.starsOne" : "notice.starsMany", {
          name: student.name,
          count: stars
        }),
        tone: "success"
      });
      await loadSummary(student.id);
      await refreshHome();
    } catch (apiError) {
      setNotice({ message: apiError.message, tone: "warning" });
    } finally {
      setSavingProgress(false);
    }
  }

  if (!student) {
    return (
      <OnboardingPage
        onRegister={register}
        registering={registering}
        error={registerError}
        t={t}
      />
    );
  }

  const pageLabel = t(`nav.${page}`) || NAV_ITEMS.find((item) => item.id === page)?.label || "Learning";
  const stars = summary?.stats?.stars ?? 0;

  if (page === PARENT_PAGE) {
    return (
      <div className="app parent-shell">
        <ParentPage onExit={() => handleNavigate(HOME_PAGE)} />
      </div>
    );
  }

  return (
    <div className="app">
      <AppHeader
        student={student}
        stars={stars}
        online={online}
        checked={checked}
        t={t}
        language={language}
        onLanguageChange={handleLanguage}
        onOpenParents={() => handleNavigate(PARENT_PAGE)}
      />

      <div className="layout">
        <AppSidebar page={page} onNavigate={handleNavigate} t={t} />

        <main className="main-content">
          <ContentToolbar
            pageLabel={pageLabel}
            search={search}
            t={t}
            onSearchChange={(value) => {
              setSearch(value);
              if (value.trim()) setPage(HOME_PAGE);
            }}
          />

          {checked && !online && (
            <div className="offline-banner" role="status">
              <WifiOff size={16} aria-hidden="true" />
              {t("notice.offline")}
            </div>
          )}

          <Notice message={notice?.message} tone={notice?.tone} onDismiss={() => setNotice(null)} />

          <ErrorBoundary key={page}>
            {page === HOME_PAGE && (
              <HomePage
                student={student}
                home={home}
                loading={homeLoading}
                modules={filteredModules}
                categoryCounts={categoryCounts}
                stars={stars}
                completedLessons={summary?.stats?.completedLessons ?? 0}
                searchActive={Boolean(search.trim())}
                onNavigate={handleNavigate}
                onSpeak={handleSpeak}
                onContinue={(entry) => handleNavigate(entry.category, entry.lessonId)}
                t={t}
              />
            )}

            {page === PROGRESS_PAGE && (
              <ProgressPage
                student={student}
                studentId={student.id}
                onNavigate={handleNavigate}
                t={t}
              />
            )}

            {page === AI_TEACHER_PAGE && (
              <AITeacherPage
                onNavigate={handleNavigate}
                onSpeak={handleSpeak}
                language={language}
                studentId={student.id}
                ai={home?.ai}
                t={t}
              />
            )}

            {activeModule && (
              <LessonPage
                module={activeModule}
                lessons={lessons}
                loading={loading}
                error={lessonError}
                completing={savingProgress}
                studentId={student.id}
                initialLessonId={focusLessonId}
                language={language}
                t={t}
                onSpeak={handleSpeak}
                onComplete={handleComplete}
              />
            )}
          </ErrorBoundary>

          <AppFooter t={t} />
        </main>
      </div>
    </div>
  );
}
