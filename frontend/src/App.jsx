import { useCallback, useEffect, useMemo, useState } from "react";
import { WifiOff } from "lucide-react";

import AppFooter from "./components/layout/AppFooter";
import AppHeader from "./components/layout/AppHeader";
import AppSidebar from "./components/layout/AppSidebar";
import ContentToolbar from "./components/layout/ContentToolbar";
import Notice from "./components/ui/Notice";
import { useBackendStatus } from "./hooks/useBackendStatus";
import { useLessons } from "./hooks/useLessons";
import { useSpeech } from "./hooks/useSpeech";
import { useStudent } from "./hooks/useStudent";
import { AI_TEACHER_PAGE, HOME_PAGE, MODULES, NAV_ITEMS, getModule } from "./modules/registry";
import AITeacherPage from "./pages/AITeacherPage";
import HomePage from "./pages/HomePage";
import LessonPage from "./pages/LessonPage";
import OnboardingPage from "./pages/OnboardingPage";
import { api } from "./services/api";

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

  const activeModule = getModule(page);
  const { lessons, loading, error: lessonError } = useLessons(activeModule?.slug, Boolean(activeModule) && online);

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

  const handleSpeak = useCallback(({ label, detail }) => {
    const spoken = detail ? `${label}. ${detail}` : label;
    if (!speak(spoken)) {
      setNotice({
        message: "This device cannot play sounds. Please read the words together with an adult.",
        tone: "warning"
      });
    }
  }, [speak]);

  const handleNavigate = useCallback((target) => {
    setPage(target);
    setSearch("");
    setNotice(null);
  }, []);

  async function handleComplete(lesson) {
    if (!student) return;

    setSavingProgress(true);

    try {
      await api.recordProgress({
        studentId: student.id,
        lessonId: lesson.id,
        stars: 1,
        completed: true
      });
      setNotice({ message: `Wonderful work, ${student.name}! You earned a star ⭐`, tone: "success" });
      await loadSummary(student.id);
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
      />
    );
  }

  const pageLabel = NAV_ITEMS.find((item) => item.id === page)?.label || "Learning";
  const stars = summary?.stats?.stars ?? 0;

  return (
    <div className="app">
      <AppHeader student={student} stars={stars} online={online} checked={checked} />

      <div className="layout">
        <AppSidebar page={page} onNavigate={handleNavigate} />

        <main className="main-content">
          <ContentToolbar
            pageLabel={pageLabel}
            search={search}
            onSearchChange={(value) => {
              setSearch(value);
              if (value.trim()) setPage(HOME_PAGE);
            }}
          />

          {checked && !online && (
            <div className="offline-banner" role="status">
              <WifiOff size={16} aria-hidden="true" />
              The learning server is offline. Saved lessons still work, but progress cannot be
              stored until JifunzeAI is restarted.
            </div>
          )}

          <Notice message={notice?.message} tone={notice?.tone} onDismiss={() => setNotice(null)} />

          {page === HOME_PAGE && (
            <HomePage
              student={student}
              modules={filteredModules}
              categoryCounts={categoryCounts}
              stars={stars}
              completedLessons={summary?.stats?.completedLessons ?? 0}
              searchActive={Boolean(search.trim())}
              onNavigate={handleNavigate}
              onSpeak={handleSpeak}
            />
          )}

          {page === AI_TEACHER_PAGE && (
            <AITeacherPage onNavigate={handleNavigate} onSpeak={handleSpeak} />
          )}

          {activeModule && (
            <LessonPage
              module={activeModule}
              lessons={lessons}
              loading={loading}
              error={lessonError}
              completing={savingProgress}
              onSpeak={handleSpeak}
              onComplete={handleComplete}
            />
          )}

          <AppFooter />
        </main>
      </div>
    </div>
  );
}
