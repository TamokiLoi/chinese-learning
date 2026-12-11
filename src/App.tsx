import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  AudioLines,
  BarChart3,
  BookMarked,
  BookOpenText,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardCheck,
  ChevronRight,
  Download,
  Flame,
  Headphones,
  House,
  Layers3,
  Menu,
  Monitor,
  Moon,
  Search,
  RotateCcw,
  Sun,
  Upload,
  Volume2,
  Wrench
} from "lucide-react";
import { isQuizAnswerCorrect, lessonContent, lessons, tones, type LessonContent, type VocabularyItem } from "./data";
import { pronunciationLessons, type PronunciationLesson } from "./pronunciationCourse";
import volumeOneCover from "./assets/books/emotional-volume-1.png";
import volumeTwoCover from "./assets/books/emotional-volume-2.png";
import volumeThreeCover from "./assets/books/emotional-volume-3.png";
const appBrandMark = `${import.meta.env.BASE_URL}hanyu-nin-icon-192.png`;

const readingIllustrations = import.meta.glob("./assets/readings/{lesson,tang-toc,cat-canh}-*.jpg", {
  eager: true,
  import: "default"
}) as Record<string, string>;

type Page = "home" | "search" | "course" | "lesson" | "exercise" | "grammar" | "pronunciation" | "review" | "tools";
type BookId = "volume-1" | "volume-2" | "volume-3";
type LessonStep = "vocabulary" | "grammar" | "reading" | "exercise";
type ReviewMode = "due" | "new" | "hard" | "all";
type SavedReviewSession = {
  lessonNumber: number;
  mode: ReviewMode;
  cardIndex: number;
  revealed: boolean;
  seenWordIds: string[];
};

type Progress = {
  completedLessonIds: string[];
  knownWordIds: string[];
  hardWordIds: string[];
  answersByLesson: Record<string, Record<string, string>>;
};

const STORAGE_KEY = "chinese-learning.v1";
const REVIEW_SESSION_KEY = "chinese-learning.review-session.v1";
const SEARCH_HISTORY_KEY = "chinese-learning.search-history.v1";
const STUDY_DATES_KEY = "chinese-learning.study-dates.v1";
const SIDEBAR_COLLAPSED_KEY = "chinese-learning.sidebar-collapsed.v1";
const THEME_MODE_STORAGE_KEY = "chinese-learning.theme-mode.v1";
type ThemeMode = "system" | "light" | "dark";
const APP_NAME = "Hanyu Nin";
const APP_TAGLINE = "Học tiếng Trung mỗi ngày";
const lessonSteps: Array<{ id: LessonStep; label: string }> = [
  { id: "vocabulary", label: "Từ vựng" },
  { id: "grammar", label: "Ngữ pháp" },
  { id: "reading", label: "Bài khóa" },
  { id: "exercise", label: "Bài tập" }
];
const emptyProgress: Progress = {
  completedLessonIds: [],
  knownWordIds: [],
  hardWordIds: [],
  answersByLesson: {}
};

function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress;
    const parsed = JSON.parse(raw) as Partial<Progress>;
    const answersByLesson = parsed.answersByLesson && typeof parsed.answersByLesson === "object" && !Array.isArray(parsed.answersByLesson)
      ? parsed.answersByLesson as Record<string, Record<string, string>>
      : {};
    const storedCompletedLessonIds = Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [];
    const completedLessonIds = storedCompletedLessonIds.filter((lessonId) => {
      const lesson = Object.values(lessonContent).find((candidate) => candidate.id === lessonId);
      return !lesson || lesson.questions.every((question) => isQuizAnswerCorrect(question, answersByLesson[lessonId]?.[question.id]));
    });
    return {
      completedLessonIds,
      knownWordIds: Array.isArray(parsed.knownWordIds) ? parsed.knownWordIds : [],
      hardWordIds: Array.isArray(parsed.hardWordIds) ? parsed.hardWordIds : [],
      answersByLesson
    };
  } catch {
    return emptyProgress;
  }
}

function loadReviewSession(): SavedReviewSession | null {
  try {
    const parsed = JSON.parse(localStorage.getItem(REVIEW_SESSION_KEY) || "null") as Partial<SavedReviewSession> | null;
    if (!parsed || !Number.isInteger(parsed.lessonNumber) || !lessonContent[parsed.lessonNumber as number] || !Array.isArray(parsed.seenWordIds)) return null;
    const mode: ReviewMode = parsed.mode === "new" || parsed.mode === "hard" || parsed.mode === "all" ? parsed.mode : "due";
    return {
      lessonNumber: parsed.lessonNumber as number,
      mode,
      cardIndex: Number.isInteger(parsed.cardIndex) && (parsed.cardIndex as number) >= 0 ? parsed.cardIndex as number : 0,
      revealed: Boolean(parsed.revealed),
      seenWordIds: parsed.seenWordIds.filter((id): id is string => typeof id === "string")
    };
  } catch {
    return null;
  }
}

function sanitizeProgress(value: unknown): Progress | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const source = value as Record<string, unknown>;
  if (!Array.isArray(source.completedLessonIds) || !Array.isArray(source.knownWordIds) || !Array.isArray(source.hardWordIds) || !source.answersByLesson || typeof source.answersByLesson !== "object" || Array.isArray(source.answersByLesson)) return null;

  const allLessons = Object.values(lessonContent);
  const knownLessonIds = new Set(allLessons.map((lesson) => lesson.id));
  const knownWordIds = new Set(allLessons.flatMap((lesson) => lesson.vocabulary.map((word) => word.id)));
  const completedLessonIds = source.completedLessonIds.filter((id): id is string => typeof id === "string" && knownLessonIds.has(id));
  const cleanKnownWordIds = source.knownWordIds.filter((id): id is string => typeof id === "string" && knownWordIds.has(id));
  const cleanHardWordIds = source.hardWordIds.filter((id): id is string => typeof id === "string" && knownWordIds.has(id) && !cleanKnownWordIds.includes(id));
  const answersByLesson: Progress["answersByLesson"] = {};
  const rawAnswers = source.answersByLesson as Record<string, unknown>;

  for (const lesson of allLessons) {
    const candidate = rawAnswers[lesson.id];
    if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) continue;
    const selectedAnswers = candidate as Record<string, unknown>;
    const cleaned: Record<string, string> = {};
    for (const question of lesson.questions) {
      const answer = selectedAnswers[question.id];
      if (typeof answer !== "string") continue;
      if (question.kind === "pinyin" && answer.length <= 100) cleaned[question.id] = answer;
      else if (question.kind === "ordering" && answer.length <= 200 && answer.split("|").every((id) => question.orderTokens?.some((token) => token.id === id))) cleaned[question.id] = answer;
      else if (question.options.includes(answer)) cleaned[question.id] = answer;
    }
    if (Object.keys(cleaned).length) answersByLesson[lesson.id] = cleaned;
  }

  const actuallyCompleted = allLessons
    .filter((lesson) => lesson.questions.every((question) => isQuizAnswerCorrect(question, answersByLesson[lesson.id]?.[question.id])))
    .map((lesson) => lesson.id);
  return {
    completedLessonIds: [...new Set([...completedLessonIds.filter((id) => actuallyCompleted.includes(id)), ...actuallyCompleted])],
    knownWordIds: [...new Set(cleanKnownWordIds)],
    hardWordIds: [...new Set(cleanHardWordIds)],
    answersByLesson
  };
}

function mergeProgress(current: Progress, incoming: Progress): Progress {
  const answersByLesson = { ...current.answersByLesson };
  for (const [lessonId, answers] of Object.entries(incoming.answersByLesson)) {
    answersByLesson[lessonId] = { ...answersByLesson[lessonId], ...answers };
  }
  const knownWordIds = [...new Set([...current.knownWordIds, ...incoming.knownWordIds])];
  const hardWordIds = [...new Set([...current.hardWordIds, ...incoming.hardWordIds])].filter((id) => !knownWordIds.includes(id));
  const completedLessonIds = Object.values(lessonContent)
    .filter((lesson) => lesson.questions.every((question) => isQuizAnswerCorrect(question, answersByLesson[lesson.id]?.[question.id])))
    .map((lesson) => lesson.id);
  return { completedLessonIds, knownWordIds, hardWordIds, answersByLesson };
}

function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("vi").trim();
}

function loadSearchHistory(): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(SEARCH_HISTORY_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string").slice(0, 6) : [];
  } catch {
    return [];
  }
}

function localDateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function offsetDateKey(dayKey: string, offset: number) {
  const date = new Date(`${dayKey}T12:00:00`);
  date.setDate(date.getDate() + offset);
  return localDateKey(date);
}

function cleanStudyDates(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item): item is string => typeof item === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item)))].sort().slice(-365);
}

function loadStudyDates() {
  try {
    return cleanStudyDates(JSON.parse(localStorage.getItem(STUDY_DATES_KEY) || "[]"));
  } catch {
    return [];
  }
}

function loadSidebarCollapsed() {
  try {
    return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === "true";
  } catch {
    return false;
  }
}

function isThemeMode(value: unknown): value is ThemeMode {
  return value === "system" || value === "light" || value === "dark";
}

function loadThemeMode(): ThemeMode {
  try {
    const stored = localStorage.getItem(THEME_MODE_STORAGE_KEY);
    return isThemeMode(stored) ? stored : "system";
  } catch {
    return "system";
  }
}

function getCurrentStreak(studyDates: string[], today: string) {
  const dateSet = new Set(studyDates);
  let cursor = dateSet.has(today) ? today : offsetDateKey(today, -1);
  let streak = 0;
  while (dateSet.has(cursor)) {
    streak += 1;
    cursor = offsetDateKey(cursor, -1);
  }
  return streak;
}

function getBestStreak(studyDates: string[]) {
  let best = 0;
  let current = 0;
  let previous = "";
  for (const day of [...studyDates].sort()) {
    current = previous && offsetDateKey(previous, 1) === day ? current + 1 : 1;
    previous = day;
    best = Math.max(best, current);
  }
  return best;
}

function classNames(...values: Array<string | false>) {
  return values.filter(Boolean).join(" ");
}

function lessonBookId(lesson: LessonContent): BookId {
  return lesson.bookId ?? "volume-1";
}

function lessonBookNumber(lesson: LessonContent) {
  return lesson.bookNumber ?? lesson.number;
}

function bookTitle(bookId: BookId) {
  if (bookId === "volume-2") return "Tăng tốc · Tập 2";
  if (bookId === "volume-3") return "Cất cánh · Tập 3";
  return "Khởi động · Tập 1";
}

function bookVolumeLabel(bookId: BookId) {
  return bookId === "volume-1" ? "Tập 1 · Khởi động" : bookId === "volume-2" ? "Tập 2 · Tăng tốc" : "Tập 3 · Cất cánh";
}

function bookNumberLabel(bookId: BookId) {
  return bookId === "volume-3" ? "3" : bookId === "volume-2" ? "2" : "1";
}

function speakChinese(text: string): boolean {
  if (!("speechSynthesis" in window)) return false;
  const synthesis = window.speechSynthesis;
  const voice = synthesis.getVoices().find((candidate) => {
    const language = candidate.lang.toLowerCase();
    return language.startsWith("zh") || language.startsWith("cmn");
  });
  if (!voice) return false;
  synthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = 0.82;
  utterance.voice = voice;
  synthesis.speak(utterance);
  return true;
}

function IconButton({
  label,
  onClick,
  children,
  className = ""
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button className={classNames("icon-button", className)} type="button" aria-label={label} title={label} onClick={onClick}>
      {children}
    </button>
  );
}

function ThemeModeMenu({ value, onChange }: { value: ThemeMode; onChange: (mode: ThemeMode) => void }) {
  const [open, setOpen] = useState(false);
  const [systemPrefersDark, setSystemPrefersDark] = useState(() =>
    typeof window !== "undefined" && (window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false)
  );
  const menuRef = useRef<HTMLDivElement>(null);
  const options: Array<{ value: ThemeMode; label: string; Icon: typeof Monitor }> = [
    { value: "system", label: "Theo hệ thống", Icon: Monitor },
    { value: "light", label: "Sáng", Icon: Sun },
    { value: "dark", label: "Tối", Icon: Moon }
  ];
  const selected = options.find((option) => option.value === value) ?? options[0];
  const isDark = value === "dark" || (value === "system" && systemPrefersDark);
  const ThemeIcon = isDark ? Moon : Sun;

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!media) return;
    const onChangeSystemTheme = (event: MediaQueryListEvent) => setSystemPrefersDark(event.matches);
    if (typeof media.addEventListener === "function") media.addEventListener("change", onChangeSystemTheme);
    else media.addListener(onChangeSystemTheme);
    return () => {
      if (typeof media.removeEventListener === "function") media.removeEventListener("change", onChangeSystemTheme);
      else media.removeListener(onChangeSystemTheme);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="theme-mode-menu" ref={menuRef}>
      <button className="theme-mode-trigger" type="button" aria-label={`Giao diện: ${selected.label}`} title={`Giao diện: ${selected.label}`} aria-haspopup="true" aria-expanded={open} onClick={() => setOpen((current) => !current)}>
        <ThemeIcon size={17} />
      </button>
      {open && <div className="theme-mode-popover" role="group" aria-label="Chọn giao diện">
        <span className="theme-mode-title">Giao diện</span>
        {options.map(({ value: optionValue, label, Icon }) => (
          <button className={classNames("theme-mode-option", value === optionValue && "selected")} type="button" key={optionValue} aria-pressed={value === optionValue} onClick={() => { onChange(optionValue); setOpen(false); }}>
            <Icon size={15} /><span>{label}</span>{value === optionValue && <Check size={14} />}
          </button>
        ))}
      </div>}
    </div>
  );
}

function NavItem({
  active,
  label,
  onClick,
  children
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button className={classNames("nav-item", active && "active")} type="button" aria-label={label} title={label} aria-current={active ? "page" : undefined} onClick={onClick}>
      {children}<span>{label}</span>
    </button>
  );
}

function NavGroup({ label, children }: { label: string; children: ReactNode }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <section className="nav-group">
      <button className="nav-group-label" type="button" aria-expanded={expanded} onClick={() => setExpanded((current) => !current)}>
        <span>{label}</span><ChevronDown size={13} className={classNames("nav-group-chevron", !expanded && "collapsed")} />
      </button>
      {expanded && <div className="nav-group-items">{children}</div>}
    </section>
  );
}

function PageHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [lessonStep, setLessonStep] = useState<LessonStep>("vocabulary");
  const [focusExercise, setFocusExercise] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(loadSidebarCollapsed);
  const [themeMode, setThemeMode] = useState<ThemeMode>(loadThemeMode);
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [studyDates, setStudyDates] = useState<string[]>(loadStudyDates);
  const [initialReviewSession] = useState(loadReviewSession);
  const initialLessonNumber = initialReviewSession?.lessonNumber ?? 1;
  const [activeLessonNumber, setActiveLessonNumber] = useState(initialLessonNumber);
  const [selectedBookId, setSelectedBookId] = useState<BookId>(() => lessonBookId(lessonContent[initialLessonNumber] ?? lessonContent[1]));
  const [showPinyin, setShowPinyin] = useState(true);
  const [showMeaning, setShowMeaning] = useState(false);
  const [cardIndex, setCardIndex] = useState(initialReviewSession?.cardIndex ?? 0);
  const [cardRevealed, setCardRevealed] = useState(initialReviewSession?.revealed ?? false);
  const [reviewMode, setReviewMode] = useState<ReviewMode>(initialReviewSession?.mode ?? "due");
  const [sessionSeenWordIds, setSessionSeenWordIds] = useState<string[]>(initialReviewSession?.seenWordIds ?? []);
  const [voiceMessage, setVoiceMessage] = useState("");
  const activeLesson = lessonContent[activeLessonNumber];
  const answers = progress.answersByLesson[activeLesson.id] ?? {};
  const availableLessonNumbers = lessons
    .filter((lesson) => Boolean(lessonContent[lesson.number]))
    .map((lesson) => lesson.number);
  const courseLessons = availableLessonNumbers.map((lessonNumber) => lessonContent[lessonNumber]);
  const volumeOneLessons = courseLessons.filter((lesson) => lessonBookId(lesson) === "volume-1");
  const volumeTwoLessons = courseLessons.filter((lesson) => lessonBookId(lesson) === "volume-2");
  const volumeThreeLessons = courseLessons.filter((lesson) => lessonBookId(lesson) === "volume-3");
  const totalVocabularyCount = courseLessons.reduce((sum, lesson) => sum + lesson.vocabulary.length, 0);
  const completedLessonCount = courseLessons.filter((lesson) => progress.completedLessonIds.includes(lesson.id)).length;
  const volumeOneCompletedCount = volumeOneLessons.filter((lesson) => progress.completedLessonIds.includes(lesson.id)).length;
  const volumeTwoCompletedCount = volumeTwoLessons.filter((lesson) => progress.completedLessonIds.includes(lesson.id)).length;
  const volumeThreeCompletedCount = volumeThreeLessons.filter((lesson) => progress.completedLessonIds.includes(lesson.id)).length;
  const nextLessonNumber = availableLessonNumbers.find((lessonNumber) =>
    !progress.completedLessonIds.includes(lessonContent[lessonNumber].id)
  ) ?? availableLessonNumbers[availableLessonNumbers.length - 1] ?? 1;
  const nextLesson = lessonContent[nextLessonNumber];
  const nextBookId = lessonBookId(nextLesson);
  const nextBookLessons = nextBookId === "volume-3" ? volumeThreeLessons : nextBookId === "volume-2" ? volumeTwoLessons : volumeOneLessons;
  const nextBookCompletedCount = nextBookId === "volume-3" ? volumeThreeCompletedCount : nextBookId === "volume-2" ? volumeTwoCompletedCount : volumeOneCompletedCount;
  const today = localDateKey(new Date());
  const currentStreak = getCurrentStreak(studyDates, today);
  const bestStreak = getBestStreak(studyDates);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      return;
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(STUDY_DATES_KEY, JSON.stringify(studyDates));
    } catch {
      // Streak tracking remains available for this session if storage is blocked.
    }
  }, [studyDates]);

  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(sidebarCollapsed));
    } catch {
      // Keep the chosen width for the current session if storage is blocked.
    }
  }, [sidebarCollapsed]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_MODE_STORAGE_KEY, themeMode);
    } catch {
      // Keep the selected appearance for this session when storage is unavailable.
    }
  }, [themeMode]);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileNavOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileNavOpen]);

  useEffect(() => {
    const root = document.documentElement;
    const applyTheme = () => {
      const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
      const isDark = themeMode === "dark" || (themeMode === "system" && prefersDark);
      root.classList.toggle("dark", isDark);
      root.dataset.themeMode = themeMode;
      root.style.colorScheme = isDark ? "dark" : "light";
      const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      if (themeColor) themeColor.content = isDark ? "#15131c" : "#5b3abd";
    };
    applyTheme();
    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!media) return;
    const onSystemThemeChange = () => { if (themeMode === "system") applyTheme(); };
    if (typeof media.addEventListener === "function") media.addEventListener("change", onSystemThemeChange);
    else media.addListener(onSystemThemeChange);
    return () => {
      if (typeof media.removeEventListener === "function") media.removeEventListener("change", onSystemThemeChange);
      else media.removeListener(onSystemThemeChange);
    };
  }, [themeMode]);

  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key === THEME_MODE_STORAGE_KEY) setThemeMode(isThemeMode(event.newValue) ? event.newValue : "system");
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (page !== "exercise" || !focusExercise) return;
    const exercisePanel = document.getElementById("lesson-exercises");
    if (!exercisePanel) return;
    exercisePanel.scrollIntoView({ behavior: "smooth", block: "start" });
    exercisePanel.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
    setFocusExercise(false);
  }, [activeLessonNumber, focusExercise, page]);

  useEffect(() => {
    if (page !== "review") return;
    try {
      localStorage.setItem(REVIEW_SESSION_KEY, JSON.stringify({
        lessonNumber: activeLessonNumber,
        mode: reviewMode,
        cardIndex,
        revealed: cardRevealed,
        seenWordIds: sessionSeenWordIds
      } satisfies SavedReviewSession));
    } catch {
      // The learner can still use cards when storage is unavailable.
    }
  }, [activeLessonNumber, cardIndex, cardRevealed, page, reviewMode, sessionSeenWordIds]);

  const reviewWords = useMemo(() => {
    const unseen = activeLesson.vocabulary.filter((word) => !sessionSeenWordIds.includes(word.id));
    if (reviewMode === "all") return unseen;
    if (reviewMode === "hard") return unseen.filter((word) => progress.hardWordIds.includes(word.id));
    const newWords = unseen.filter((word) => !progress.knownWordIds.includes(word.id) && !progress.hardWordIds.includes(word.id));
    if (reviewMode === "new") return newWords;
    const hardWords = unseen.filter((word) => progress.hardWordIds.includes(word.id));
    return [...hardWords, ...newWords];
  }, [activeLesson.vocabulary, progress.hardWordIds, progress.knownWordIds, reviewMode, sessionSeenWordIds]);

  const currentCard = reviewWords[cardIndex % Math.max(reviewWords.length, 1)];
  const sessionSeenCount = activeLesson.vocabulary.filter((word) => sessionSeenWordIds.includes(word.id)).length;
  const reviewSessionTotal = sessionSeenCount + reviewWords.length;
  const reviewCounts = {
    due: activeLesson.vocabulary.filter((word) => !progress.knownWordIds.includes(word.id)).length,
    new: activeLesson.vocabulary.filter((word) => !progress.knownWordIds.includes(word.id) && !progress.hardWordIds.includes(word.id)).length,
    hard: activeLesson.vocabulary.filter((word) => progress.hardWordIds.includes(word.id)).length,
    all: activeLesson.vocabulary.length
  };
  const lessonCompleted = progress.completedLessonIds.includes(activeLesson.id);

  function changePage(nextPage: Page) {
    if (nextPage === "grammar" || nextPage === "pronunciation") recordStudyActivity();
    setMobileNavOpen(false);
    setPage(nextPage);
    setVoiceMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function recordStudyActivity() {
    const dateKey = localDateKey(new Date());
    setStudyDates((current) => current.includes(dateKey) ? current : [...current, dateKey].sort().slice(-365));
  }

  function openLesson(lessonNumber: number) {
    recordStudyActivity();
    setActiveLessonNumber(lessonNumber);
    setSelectedBookId(lessonBookId(lessonContent[lessonNumber]));
    setLessonStep("vocabulary");
    setCardIndex(0);
    setCardRevealed(false);
    setReviewMode("due");
    setSessionSeenWordIds([]);
    changePage("lesson");
  }

  function openReview(requestedLessonNumber?: number) {
    recordStudyActivity();
    const lessonNumber = typeof requestedLessonNumber === "number" && lessonContent[requestedLessonNumber]
      ? requestedLessonNumber
      : activeLessonNumber;
    const saved = loadReviewSession();
    const targetLesson = lessonContent[lessonNumber];
    setActiveLessonNumber(lessonNumber);
    setSelectedBookId(lessonBookId(targetLesson));
    if (saved?.lessonNumber === lessonNumber) {
      setReviewMode(saved.mode);
      setCardIndex(saved.cardIndex);
      setCardRevealed(saved.revealed);
      setSessionSeenWordIds(saved.seenWordIds.filter((wordId) => targetLesson.vocabulary.some((word) => word.id === wordId)));
    } else {
      setReviewMode("due");
      setCardIndex(0);
      setCardRevealed(false);
      setSessionSeenWordIds([]);
    }
    changePage("review");
  }

  function changeReviewMode(mode: ReviewMode) {
    setReviewMode(mode);
    setCardIndex(0);
    setCardRevealed(false);
    setSessionSeenWordIds([]);
  }

  function openExercise(lessonNumber: number) {
    recordStudyActivity();
    setActiveLessonNumber(lessonNumber);
    setSelectedBookId(lessonBookId(lessonContent[lessonNumber]));
    setLessonStep("exercise");
    setCardIndex(0);
    setCardRevealed(false);
    setReviewMode("due");
    setSessionSeenWordIds([]);
    setFocusExercise(true);
    changePage("exercise");
  }

  function changeLessonStep(step: LessonStep) {
    setLessonStep(step);
    setFocusExercise(step === "exercise");
    changePage(step === "exercise" ? "exercise" : "lesson");
  }

  function openRelevantExercise() {
    const lessonNumber = page === "lesson" || page === "exercise" ? activeLessonNumber : nextLessonNumber;
    openExercise(lessonNumber);
  }

  function openGrammar(lessonNumber = activeLessonNumber) {
    if (lessonContent[lessonNumber]) {
      setActiveLessonNumber(lessonNumber);
      setSelectedBookId(lessonBookId(lessonContent[lessonNumber]));
    }
    changePage("grammar");
  }

  function openCourse(bookId = selectedBookId) {
    setSelectedBookId(bookId);
    changePage("course");
  }

  function selectGrammarLesson(lessonNumber: number) {
    setActiveLessonNumber(lessonNumber);
    const lesson = lessonContent[lessonNumber];
    if (lesson) setSelectedBookId(lessonBookId(lesson));
  }

  function restoreProgress(imported: Progress) {
    setProgress((current) => mergeProgress(current, imported));
  }

  function announceSpeech(text: string) {
    recordStudyActivity();
    const started = speakChinese(text);
    setVoiceMessage(
      started
        ? "Đang phát bằng giọng tiếng Trung có sẵn trên thiết bị."
        : "Thiết bị chưa cung cấp giọng tiếng Trung. Bạn vẫn có thể luyện với pinyin."
    );
  }

  function announceDialogue(lines: string[]) {
    recordStudyActivity();
    const started = speakChinese(lines.join(" "));
    setVoiceMessage(
      started
        ? "Đang phát toàn bộ hội thoại bằng giọng tiếng Trung có sẵn trên thiết bị."
        : "Thiết bị chưa cung cấp giọng tiếng Trung. Bạn vẫn có thể đọc theo pinyin."
    );
  }

  function answerQuestion(questionId: string, choice: string) {
    recordStudyActivity();
    setProgress((current) => {
      const updatedAnswers = {
        ...(current.answersByLesson[activeLesson.id] ?? {}),
        [questionId]: choice
      };
      const completed = activeLesson.questions.every((question) => isQuizAnswerCorrect(question, updatedAnswers[question.id]));
      return {
        ...current,
        answersByLesson: { ...current.answersByLesson, [activeLesson.id]: updatedAnswers },
        completedLessonIds: completed
          ? current.completedLessonIds.includes(activeLesson.id)
            ? current.completedLessonIds
            : [...current.completedLessonIds, activeLesson.id]
          : current.completedLessonIds.filter((lessonId) => lessonId !== activeLesson.id)
      };
    });
  }

  function markWord(wordId: string, kind: "known" | "hard") {
    recordStudyActivity();
    setProgress((current) => {
      const withoutWord = (ids: string[]) => ids.filter((id) => id !== wordId);
      return {
        ...current,
        knownWordIds: kind === "known" ? [...withoutWord(current.knownWordIds), wordId] : withoutWord(current.knownWordIds),
        hardWordIds: kind === "hard"
          ? current.hardWordIds.includes(wordId) ? current.hardWordIds : [...current.hardWordIds, wordId]
          : withoutWord(current.hardWordIds)
      };
    });
    setSessionSeenWordIds((current) => current.includes(wordId) ? current : [...current, wordId]);
    setCardRevealed(false);
  }

  return (
    <div className={classNames("app-shell", sidebarCollapsed && "sidebar-collapsed")}>
      {mobileNavOpen && <button className="mobile-nav-backdrop" type="button" aria-label="Đóng menu" onClick={() => setMobileNavOpen(false)} />}
      <aside className={classNames("sidebar", mobileNavOpen && "mobile-open")}>
        <a className="brand" href="#home" onClick={(event) => { event.preventDefault(); changePage("home"); }}>
          <span className="brand-mark"><img src={appBrandMark} alt="" /></span>
          <span><strong>{APP_NAME}</strong><small>{APP_TAGLINE}</small></span>
        </a>
        <nav className="main-nav" aria-label="Điều hướng chính">
          <NavItem active={page === "home"} label="Trang chủ" onClick={() => changePage("home")}><House /></NavItem>
          <NavItem active={page === "search"} label="Tra cứu" onClick={() => changePage("search")}><Search /></NavItem>
          <NavGroup label="HỌC">
            <NavItem active={page === "course" || page === "lesson"} label="Bài học" onClick={() => openCourse()}><BookOpenText /></NavItem>
            <NavItem active={page === "grammar"} label="Ngữ pháp" onClick={() => openGrammar()}><BookMarked /></NavItem>
            <NavItem active={page === "review"} label="Flashcard" onClick={openReview}><Layers3 /></NavItem>
          </NavGroup>
          <NavGroup label="LUYỆN TẬP">
            <NavItem active={page === "exercise"} label="Bài tập" onClick={openRelevantExercise}><ClipboardCheck /></NavItem>
            <NavItem active={page === "pronunciation"} label="Phát âm" onClick={() => changePage("pronunciation")}><AudioLines /></NavItem>
          </NavGroup>
          <NavGroup label="CÔNG CỤ">
            <NavItem active={page === "tools"} label="Tiện ích học" onClick={() => changePage("tools")}><Wrench /></NavItem>
          </NavGroup>
        </nav>
        <div className="sidebar-bottom">
          <button className="sidebar-collapse-button" type="button" aria-label={sidebarCollapsed ? "Mở rộng sidebar" : "Thu gọn sidebar"} title={sidebarCollapsed ? "Mở rộng sidebar" : "Thu gọn sidebar"} aria-pressed={sidebarCollapsed} onClick={() => setSidebarCollapsed((current) => !current)}>
            <ChevronRight className={classNames("sidebar-collapse-icon", !sidebarCollapsed && "expanded" )} size={16} /><span>{sidebarCollapsed ? "Mở rộng sidebar" : "Thu gọn sidebar"}</span>
          </button>
          <p className="sidebar-copyright">© {new Date().getFullYear()} · {APP_NAME}</p>
        </div>
      </aside>

      <div className="main-frame">
        <header className="topbar">
          <button className="mobile-menu-trigger" type="button" aria-label={mobileNavOpen ? "Đóng menu" : "Mở menu"} aria-expanded={mobileNavOpen} onClick={() => setMobileNavOpen((current) => !current)}><Menu size={22} /></button>
          <a className="brand mobile-brand" href="#home" onClick={(event) => { event.preventDefault(); changePage("home"); }}>
            <span className="brand-mark"><img src={appBrandMark} alt="" /></span>
            <span><strong>{APP_NAME}</strong><small>{APP_TAGLINE}</small></span>
          </a>
          <div className="breadcrumbs"><span>Khóa học</span><ChevronRight size={15} /><strong>Emotional Chinese · {bookTitle(selectedBookId).split(" · ")[0]}</strong></div>
          <div className="topbar-meta">
            <ThemeModeMenu value={themeMode} onChange={setThemeMode} />
            {["course", "lesson", "exercise", "grammar", "pronunciation", "review"].includes(page) && <span className="level-pill">TẬP {bookNumberLabel(selectedBookId)}</span>}
            <a className="mobile-home-icon" href="#home" aria-label={`${APP_NAME} · Trang chủ`} onClick={(event) => { event.preventDefault(); changePage("home"); }}><img src={appBrandMark} alt="" /></a>
          </div>
        </header>

        <main className="content">
          {page === "home" && (
            <HomePage
              completedCount={completedLessonCount}
              totalLessons={courseLessons.length}
              volumeOneCount={volumeOneLessons.length}
              volumeOneCompleted={volumeOneCompletedCount}
              volumeTwoCount={volumeTwoLessons.length}
              volumeTwoCompleted={volumeTwoCompletedCount}
              volumeThreeCount={volumeThreeLessons.length}
              volumeThreeCompleted={volumeThreeCompletedCount}
              nextLesson={nextLesson}
              nextBookCompletedCount={nextBookCompletedCount}
              nextBookTotal={nextBookLessons.length}
              reviewLessonNumber={lessonBookNumber(activeLesson)}
              reviewed={progress.knownWordIds.length}
              difficult={progress.hardWordIds.length}
              studyDates={studyDates}
              today={today}
              currentStreak={currentStreak}
              bestStreak={bestStreak}
              onOpenLesson={() => openLesson(nextLessonNumber)}
              onOpenCourse={openCourse}
              onOpenReview={openReview}
              onOpenPractice={() => openExercise(nextLessonNumber)}
              onOpenPronunciation={() => changePage("pronunciation")}
            />
          )}
          {page === "search" && (
            <SearchPage
              courseLessons={courseLessons}
              onOpenLesson={openLesson}
              onOpenGrammar={openGrammar}
            />
          )}
          {page === "course" && (
            <CoursePage
              courseLessons={selectedBookId === "volume-3" ? volumeThreeLessons : selectedBookId === "volume-2" ? volumeTwoLessons : volumeOneLessons}
              completedLessonIds={progress.completedLessonIds}
              selectedBookId={selectedBookId}
              onSelectBook={setSelectedBookId}
              onSelectLesson={openLesson}
            />
          )}
          {page === "grammar" && (
            <GrammarPage
              courseLessons={courseLessons}
              selectedLessonNumber={activeLessonNumber}
              onSelectLesson={selectGrammarLesson}
            />
          )}
          {page === "tools" && (
            <ToolsPage
              progress={progress}
              studyDates={studyDates}
              totalLessons={courseLessons.length}
              totalVocabulary={totalVocabularyCount}
              onOpenSearch={() => changePage("search")}
              onOpenLesson={() => openLesson(nextLessonNumber)}
              onOpenGrammar={() => openGrammar()}
              onOpenExercise={() => openExercise(nextLessonNumber)}
              onOpenPronunciation={() => changePage("pronunciation")}
              onOpenReview={openReview}
              onRestore={restoreProgress}
              onRestoreStudyDates={(dates) => setStudyDates((current) => cleanStudyDates([...current, ...dates]))}
            />
          )}
          {(page === "lesson" || page === "exercise") && (
            <LessonPage
              lesson={activeLesson}
              step={lessonStep}
              completed={lessonCompleted}
              answers={answers}
              showPinyin={showPinyin}
              showMeaning={showMeaning}
              voiceMessage={voiceMessage}
              illustration={readingIllustrations[`./assets/readings/${lessonBookId(activeLesson) === "volume-3" ? "cat-canh" : lessonBookId(activeLesson) === "volume-2" ? "tang-toc" : "lesson"}-${String(lessonBookNumber(activeLesson)).padStart(2, "0")}.jpg`]}
              onTogglePinyin={() => setShowPinyin((current) => !current)}
              onToggleMeaning={() => setShowMeaning((current) => !current)}
              onAnswer={answerQuestion}
              onSpeak={announceSpeech}
              onReview={() => openReview(activeLessonNumber)}
              onOpenGrammar={() => changePage("grammar")}
              onSpeakDialogue={announceDialogue}
              onStepChange={changeLessonStep}
            />
          )}
          {page === "pronunciation" && <PronunciationPage onSpeak={announceSpeech} onStudyActivity={recordStudyActivity} voiceMessage={voiceMessage} />}
          {page === "review" && (
            <ReviewPage
              lesson={activeLesson}
              mode={reviewMode}
              modeCounts={reviewCounts}
              word={currentCard}
              current={reviewWords.length ? sessionSeenCount + 1 : reviewSessionTotal}
              total={reviewSessionTotal}
              revealed={cardRevealed}
              knownCount={activeLesson.vocabulary.filter((word) => progress.knownWordIds.includes(word.id)).length}
              hardCount={activeLesson.vocabulary.filter((word) => progress.hardWordIds.includes(word.id)).length}
              voiceMessage={voiceMessage}
              onReveal={() => setCardRevealed((current) => !current)}
              onKnown={() => currentCard && markWord(currentCard.id, "known")}
              onHard={() => currentCard && markWord(currentCard.id, "hard")}
              onSpeak={announceSpeech}
              onChangeMode={changeReviewMode}
              onRestart={() => changeReviewMode("all")}
            />
          )}
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Điều hướng chính">
        <NavItem active={page === "home"} label="Trang chủ" onClick={() => changePage("home")}><House /></NavItem>
        <NavItem active={page === "search"} label="Tra cứu" onClick={() => changePage("search")}><Search /></NavItem>
        <NavItem active={page === "course" || page === "lesson"} label="Bài học" onClick={() => changePage("course")}><BookOpenText /></NavItem>
        <NavItem active={page === "grammar"} label="Ngữ pháp" onClick={() => openGrammar()}><BookMarked /></NavItem>
        <NavItem active={page === "review"} label="Flashcard" onClick={openReview}><Layers3 /></NavItem>
        <NavItem active={page === "tools" || page === "exercise" || page === "pronunciation"} label="Công cụ" onClick={() => changePage("tools")}><Wrench /></NavItem>
      </nav>
    </div>
  );
}

function HomePage({
  completedCount,
  totalLessons,
  volumeOneCount,
  volumeOneCompleted,
  volumeTwoCount,
  volumeTwoCompleted,
  volumeThreeCount,
  volumeThreeCompleted,
  nextLesson,
  nextBookCompletedCount,
  nextBookTotal,
  reviewLessonNumber,
  reviewed,
  difficult,
  studyDates,
  today,
  currentStreak,
  bestStreak,
  onOpenLesson,
  onOpenCourse,
  onOpenReview,
  onOpenPractice,
  onOpenPronunciation
}: {
  completedCount: number;
  totalLessons: number;
  volumeOneCount: number;
  volumeOneCompleted: number;
  volumeTwoCount: number;
  volumeTwoCompleted: number;
  volumeThreeCount: number;
  volumeThreeCompleted: number;
  nextLesson: LessonContent;
  nextBookCompletedCount: number;
  nextBookTotal: number;
  reviewLessonNumber: number;
  reviewed: number;
  difficult: number;
  studyDates: string[];
  today: string;
  currentStreak: number;
  bestStreak: number;
  onOpenLesson: () => void;
  onOpenCourse: (bookId: BookId) => void;
  onOpenReview: () => void;
  onOpenPractice: () => void;
  onOpenPronunciation: () => void;
}) {
  const todayDate = new Date(`${today}T12:00:00`);
  const weekStart = new Date(todayDate);
  const mondayOffset = (todayDate.getDay() + 6) % 7;
  weekStart.setDate(todayDate.getDate() - mondayOffset);
  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);
    return {
      key: localDateKey(date),
      label: ["T2", "T3", "T4", "T5", "T6", "T7", "CN"][index],
      number: date.getDate()
    };
  });
  const studyDateSet = new Set(studyDates);

  return (
    <>
      <PageHeading eyebrow="CHÀO BẠN, AN" title="Mỗi ngày một chút." description="Bắt đầu với những câu tiếng Trung đầu tiên của bạn." />
      <section className="streak-card home-streak-card" aria-label="Chuỗi học liên tiếp">
        <div className="streak-overview">
          <div className="streak-card-heading"><span><Flame size={17} /> Chuỗi học liên tiếp</span><span className="streak-calendar-icon"><CalendarDays size={15} /></span></div>
          <div className="streak-count"><strong>{currentStreak}</strong><span>ngày</span></div>
          <p>{currentStreak ? "Tuyệt! Hãy giữ nhịp học hôm nay." : "Học một chút hôm nay để bắt đầu chuỗi."}</p>
        </div>
        <div className="streak-details">
          <div className="streak-week" aria-label="Hoạt động trong tuần">
            {weekDays.map((day) => <div className={classNames("streak-day", studyDateSet.has(day.key) && "studied", day.key === today && "today")} key={day.key}>
              <span>{day.label}</span><strong>{studyDateSet.has(day.key) ? <Check size={13} /> : day.number}</strong>
            </div>)}
          </div>
          <button className="primary-button streak-start-button" type="button" onClick={onOpenLesson}>{currentStreak ? "Học tiếp" : "Bắt đầu ngay"}<ArrowRight size={16} /></button>
          <div className="streak-best">Kỷ lục cá nhân <strong>{bestStreak} ngày</strong></div>
        </div>
      </section>
      <section className="book-shelf" aria-labelledby="book-shelf-title">
        <div className="section-heading book-shelf-heading">
          <div><p className="eyebrow">BỘ GIÁO TRÌNH</p><h2 id="book-shelf-title">Emotional Chinese</h2><p>Ba tập học từ chủ đề đời thường đến các chủ đề rộng hơn.</p></div>
          <span className="book-shelf-count">3 TẬP</span>
        </div>
        <div className="book-grid">
          <article className="book-card book-card-current">
            <div className="book-cover-wrap"><img src={volumeOneCover} alt="Bìa Emotional Chinese Tập 1: Khởi động" /><span className="book-status-pill">ĐANG HỌC</span></div>
            <div className="book-card-content">
              <p className="eyebrow book-volume-label">TẬP 1 · KHỞI ĐỘNG</p>
              <h3>Khởi động</h3>
              <p>Xây nền phát âm và giao tiếp qua những chủ đề đời thường.</p>
              <div className="book-progress-label"><span>{volumeOneCount} bài tương tác</span><strong>{volumeOneCompleted}/{volumeOneCount}</strong></div>
              <div className="progress-track book-progress"><span style={{ width: `${volumeOneCount ? Math.min(volumeOneCompleted / volumeOneCount * 100, 100) : 0}%` }} /></div>
              <button className="book-open-button" type="button" onClick={() => onOpenCourse("volume-1")}>Mở lộ trình <ArrowRight size={15} /></button>
            </div>
          </article>
          <article className="book-card book-card-current book-card-ready">
            <div className="book-cover-wrap"><img src={volumeTwoCover} alt="Bìa Emotional Chinese Tập 2: Tăng tốc" /><span className="book-status-pill">SẴN SÀNG</span></div>
            <div className="book-card-content">
              <p className="eyebrow book-volume-label">TẬP 2 · TĂNG TỐC</p>
              <h3>Tăng tốc</h3>
              <p>Chặng tiếp theo để mở rộng vốn từ và giao tiếp trong tình huống thực tế.</p>
              <div className="book-progress-label"><span>{volumeTwoCount} bài tương tác</span><strong>{volumeTwoCompleted}/{volumeTwoCount}</strong></div>
              <div className="progress-track book-progress"><span style={{ width: `${volumeTwoCount ? Math.min(volumeTwoCompleted / volumeTwoCount * 100, 100) : 0}%` }} /></div>
              <button className="book-open-button" type="button" onClick={() => onOpenCourse("volume-2")}>Mở lộ trình <ArrowRight size={15} /></button>
            </div>
          </article>
          <article className="book-card book-card-current book-card-ready">
            <div className="book-cover-wrap"><img src={volumeThreeCover} alt="Bìa Emotional Chinese Tập 3: Cất cánh" /><span className="book-status-pill">SẴN SÀNG</span></div>
            <div className="book-card-content">
              <p className="eyebrow book-volume-label">TẬP 3 · CẤT CÁNH</p>
              <h3>Cất cánh</h3>
              <p>Phát triển cách diễn đạt để xử lý các chủ đề rộng và phức tạp hơn.</p>
              <div className="book-progress-label"><span>{volumeThreeCount} bài tương tác</span><strong>{volumeThreeCompleted}/{volumeThreeCount}</strong></div>
              <div className="progress-track book-progress"><span style={{ width: `${volumeThreeCount ? Math.min(volumeThreeCompleted / volumeThreeCount * 100, 100) : 0}%` }} /></div>
              <button className="book-open-button" type="button" onClick={() => onOpenCourse("volume-3")}>Mở lộ trình <ArrowRight size={15} /></button>
            </div>
          </article>
        </div>
      </section>
      <div className="home-grid">
        <div className="home-main-column">
          <section className="welcome-card">
            <div className="welcome-copy">
              <div className="welcome-tag"><span className="tag-dot" />BÀI HỌC TIẾP THEO</div>
              <h2>{nextLesson.title}</h2>
              <p>{nextLesson.topic}</p>
              <button className="primary-button" type="button" onClick={onOpenLesson}>Tiếp tục học<ArrowRight size={17} /></button>
            </div>
            <div className="welcome-art" aria-hidden="true">
              <div className="art-sun" /><div className="art-card"><span className="hanzi" lang="zh-Hans">你好</span><small>Nǐ hǎo</small></div>
              <span className="art-flower flower-one">✳</span><span className="art-flower flower-two">✳</span>
            </div>
            <div className="welcome-footer"><span>{String(lessonBookNumber(nextLesson)).padStart(2, "0")} / {nextBookTotal}</span><div className="welcome-progress"><span style={{ width: `${nextBookTotal ? Math.min(nextBookCompletedCount / nextBookTotal * 100, 100) : 0}%` }} /></div><span>TẬP {bookNumberLabel(lessonBookId(nextLesson))}</span></div>
          </section>

          <div className="home-main-panels">
            <section className="panel stat-panel">
              <div className="section-heading"><div><p className="eyebrow">TIẾN ĐỘ TOÀN LỘ TRÌNH</p><h2>Tiến độ của bạn</h2></div><span className="stat-icon"><Flame size={17} /></span></div>
              <div className="stats-row"><strong>{completedCount}<small>/{totalLessons}</small></strong><span>bài học đã<br />hoàn thành</span><span className="stat-divider" /><strong>{reviewed}<small> từ</small></strong><span>đã đánh dấu<br />đã nhớ</span></div>
              <div className="progress-track"><span style={{ width: Math.min(completedCount / totalLessons * 100, 100) + "%" }} /></div>
              <div className="progress-caption"><span>Tập 1 + Tập 2 + Tập 3</span><strong>{completedCount}/{totalLessons} bài</strong></div>
            </section>
            <section className="practice-card">
              <span className="practice-icon"><Headphones size={19} /></span>
              <p className="eyebrow">KHỞI ĐỘNG</p>
              <h2>Làm quen với<br />4 thanh điệu</h2>
              <p>Nghe sự khác nhau của mā, má, mǎ và mà.</p>
              <button className="text-button" type="button" onClick={onOpenPronunciation}>Luyện phát âm <ArrowRight size={16} /></button>
              <span className="practice-hanzi hanzi" aria-hidden="true">声</span>
            </section>
          </div>
        </div>

        <aside className="home-side-column">
          <section className="panel exercise-summary">
            <div className="section-heading"><div><p className="eyebrow">LUYỆN TẬP TIẾP THEO</p><h2>{bookVolumeLabel(lessonBookId(nextLesson))} · Bài {lessonBookNumber(nextLesson)} · {nextLesson.questions.length} câu</h2></div><ClipboardCheck size={19} className="purple-icon" /></div>
            <p>Bài tập nằm cùng bài học; câu trả lời sẽ được lưu để bạn tiếp tục sau.</p>
            <button className="secondary-button full-button" type="button" onClick={onOpenPractice}>Luyện tập bài này <ArrowRight size={16} /></button>
          </section>

          <section className="panel review-summary">
            <div className="section-heading"><div><p className="eyebrow">GHI NHỚ</p><h2>Flashcard từ vựng</h2></div><Layers3 size={19} className="purple-icon" /></div>
            <p>{difficult ? difficult + " từ đang đánh dấu cần ôn" : `Bắt đầu ôn từ mới trong Bài ${reviewLessonNumber}.`}</p>
            <button className="secondary-button full-button" type="button" onClick={onOpenReview}>Học bằng flashcard <ArrowRight size={16} /></button>
          </section>
          <section className="home-slogan-card"><span className="slogan-mark">“</span><p className="hanzi" lang="zh-Hans">坚持就是力量。</p><span>Kiên trì mỗi ngày sẽ tạo nên sức mạnh.</span><b className="hanzi" lang="zh-Hans" aria-hidden="true">学</b></section>
        </aside>
      </div>

    </>
  );
}

function CoursePage({
  courseLessons,
  completedLessonIds,
  selectedBookId,
  onSelectBook,
  onSelectLesson
}: {
  courseLessons: LessonContent[];
  completedLessonIds: string[];
  selectedBookId: BookId;
  onSelectBook: (bookId: BookId) => void;
  onSelectLesson: (lessonNumber: number) => void;
}) {
  const completedCount = courseLessons.filter((lesson) => completedLessonIds.includes(lesson.id)).length;

  return (
    <>
      <PageHeading eyebrow={`LỘ TRÌNH · EMOTIONAL CHINESE · ${bookTitle(selectedBookId).toLocaleUpperCase("vi")}`} title="Chọn bài học" description="Mỗi bài gồm từ vựng, ngữ pháp, bài khóa minh hoạ, flashcard và bài tập." />
      <section className="panel course-panel practice-course">
        <div className="course-book-tabs" role="group" aria-label="Chọn tập giáo trình">
          <button className={classNames("course-book-tab", selectedBookId === "volume-1" && "selected")} type="button" onClick={() => onSelectBook("volume-1")} aria-pressed={selectedBookId === "volume-1"}>Tập 1 · Khởi động</button>
          <button className={classNames("course-book-tab", selectedBookId === "volume-2" && "selected")} type="button" onClick={() => onSelectBook("volume-2")} aria-pressed={selectedBookId === "volume-2"}>Tập 2 · Tăng tốc</button>
          <button className={classNames("course-book-tab", selectedBookId === "volume-3" && "selected")} type="button" onClick={() => onSelectBook("volume-3")} aria-pressed={selectedBookId === "volume-3"}>Tập 3 · Cất cánh</button>
        </div>
        <div className="section-heading"><div><p className="eyebrow">DANH SÁCH BÀI</p><h2>{courseLessons.length} bài học</h2></div><span className="muted-count">{completedCount}/{courseLessons.length} hoàn tất</span></div>
        <div className="lesson-list">
          {courseLessons.map((lesson) => {
            const completed = completedLessonIds.includes(lesson.id);

            return (
              <button className="lesson-row available practice-row" type="button" key={lesson.id} onClick={() => onSelectLesson(lesson.number)} aria-label={`Mở ${bookTitle(selectedBookId)}, bài ${lessonBookNumber(lesson)}: ${lesson.title}, gồm ${lesson.questions.length} câu bài tập`}>
                <span className={classNames("lesson-index", completed && "done")}>{completed ? <Check size={17} /> : String(lessonBookNumber(lesson)).padStart(2, "0")}</span>
                <span className="lesson-copy"><strong>{lesson.title}</strong><small>{lesson.topic} · {lesson.questions.length} câu bài tập</small></span>
                <span className={classNames("lesson-status", completed ? "practice-complete" : "current")}>{completed ? "Hoàn tất" : "Đang học"}</span>
                <ChevronRight className="row-arrow" size={17} />
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}

type SearchFilter = "all" | "vocabulary" | "grammar" | "lessons";

function SearchPage({ courseLessons, onOpenLesson, onOpenGrammar }: {
  courseLessons: LessonContent[];
  onOpenLesson: (lessonNumber: number) => void;
  onOpenGrammar: (lessonNumber: number) => void;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SearchFilter>("all");
  const [recentSearches, setRecentSearches] = useState<string[]>(loadSearchHistory);
  const term = normalizeSearch(query);
  const allVocabulary = courseLessons.flatMap((lesson) => lesson.vocabulary.map((word) => ({ lesson, word })));
  const allGrammar = courseLessons.flatMap((lesson) => lesson.grammar.map((point) => ({ lesson, point })));
  const vocabularyResults = term ? allVocabulary.filter(({ lesson, word }) => normalizeSearch([
    word.hanzi, word.pinyin, word.meaning, word.partOfSpeech, word.example, word.examplePinyin, word.exampleMeaning, lesson.title, lesson.topic
  ].join(" ")).includes(term)) : [];
  const grammarResults = term ? allGrammar.filter(({ lesson, point }) => normalizeSearch([
    point.title, point.pattern, point.explanation, point.example, point.examplePinyin, point.exampleMeaning, lesson.title, lesson.topic
  ].join(" ")).includes(term)) : [];
  const lessonResults = term ? courseLessons.filter((lesson) => normalizeSearch([
    lesson.title, lesson.topic, lesson.titleChinese, ...lesson.dialogue.flatMap((line) => [line.hanzi, line.pinyin, line.meaning])
  ].join(" ")).includes(term)) : [];
  const resultCounts: Record<SearchFilter, number> = {
    all: vocabularyResults.length + grammarResults.length + lessonResults.length,
    vocabulary: vocabularyResults.length,
    grammar: grammarResults.length,
    lessons: lessonResults.length
  };

  function saveRecent(value: string) {
    const clean = value.trim();
    if (!clean) return;
    const next = [clean, ...recentSearches.filter((item) => normalizeSearch(item) !== normalizeSearch(clean))].slice(0, 6);
    setRecentSearches(next);
    try { localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(next)); } catch { /* Search still works without storage. */ }
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveRecent(query);
  }

  const visibleWords = filter === "all" || filter === "vocabulary";
  const visibleGrammar = filter === "all" || filter === "grammar";
  const visibleLessons = filter === "all" || filter === "lessons";

  return (
    <>
      <PageHeading eyebrow="TRA CỨU · TẬP 1 + TẬP 2 + TẬP 3" title="Tìm từ, bài học, ngữ pháp." description="Tìm bằng chữ Hán, pinyin hoặc nghĩa tiếng Việt trong toàn bộ nội dung đã có." />
      <section className="panel catalog-search-panel" aria-label="Tìm kiếm nội dung học">
        <form className="catalog-search-form" onSubmit={submitSearch}>
          <label className="visually-hidden" htmlFor="catalog-search">Từ khóa cần tìm</label>
          <Search size={19} aria-hidden="true" />
          <input id="catalog-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ví dụ: 你好, nǐ hǎo, chào bạn, 吗…" autoComplete="off" />
          <button className="primary-button" type="submit">Tìm kiếm</button>
        </form>
        {term && <div className="search-filter-row" aria-label="Lọc loại kết quả">
          {([
            ["all", "Tất cả"], ["vocabulary", "Từ vựng"], ["grammar", "Ngữ pháp"], ["lessons", "Bài học"]
          ] as Array<[SearchFilter, string]>).map(([id, label]) => <button className={classNames("search-filter-chip", filter === id && "selected")} type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}<span>{resultCounts[id]}</span></button>)}
        </div>}
      </section>

      {!term && <div className="search-start-panel">
        {recentSearches.length > 0 && <section className="panel recent-search-panel"><div className="section-heading"><div><p className="eyebrow">TÌM GẦN ĐÂY</p><h2>Tra cứu tiếp</h2></div></div><div className="search-chip-list">{recentSearches.map((item) => <button className="recent-search-chip" type="button" key={item} onClick={() => setQuery(item)}>{item}</button>)}</div></section>}
        <section className="panel search-suggestions"><p className="eyebrow">GỢI Ý TỪ KHÓA</p><h2>Bắt đầu từ những mẫu quen thuộc</h2><p>Chọn một từ để xem nghĩa, ví dụ, bài liên quan và ngữ pháp đi cùng.</p><div className="search-chip-list">{["你好", "什么", "吗", "家", "时间"].map((item) => <button className="recent-search-chip suggestion-chip" type="button" key={item} onClick={() => setQuery(item)}>{item}<span className="hanzi" lang="zh-Hans">{item}</span></button>)}</div></section>
      </div>}

      {term && <div className="catalog-search-results">
        <div className="search-results-summary"><strong>{resultCounts[filter]}</strong> kết quả cho <span>“{query.trim()}”</span></div>
        {resultCounts[filter] === 0 && <section className="panel search-empty-state"><Search size={22} /><h2>Chưa tìm thấy nội dung phù hợp</h2><p>Thử chữ Hán, pinyin không dấu hoặc một từ tiếng Việt ngắn hơn.</p></section>}

        {visibleWords && vocabularyResults.length > 0 && <section className="search-result-section"><div className="search-section-heading"><h2>Từ vựng</h2><span>{vocabularyResults.length}</span></div><div className="catalog-result-grid">
          {vocabularyResults.slice(0, 30).map(({ lesson, word }) => <button className="catalog-result-card vocabulary-result-card" type="button" key={word.id} onClick={() => { saveRecent(query); onOpenLesson(lesson.number); }}>
            <div className="catalog-result-main"><span className="hanzi catalog-result-hanzi" lang="zh-Hans">{word.hanzi}</span><span className="catalog-result-pinyin">{word.pinyin}</span></div><p className="catalog-result-meaning">{word.meaning}<small>{word.partOfSpeech}</small></p><div className="catalog-result-example"><span className="hanzi" lang="zh-Hans">{word.example}</span><small>{word.examplePinyin}</small><small>{word.exampleMeaning}</small></div><span className="catalog-result-source">{bookVolumeLabel(lessonBookId(lesson))} · Bài {lessonBookNumber(lesson)} · {lesson.topic}<ArrowRight size={14} /></span>
          </button>)}
        </div>{vocabularyResults.length > 30 && <p className="search-more-note">Đang hiển thị 30 trong {vocabularyResults.length} từ. Hãy thu hẹp từ khóa để xem nhanh hơn.</p>}</section>}

        {visibleGrammar && grammarResults.length > 0 && <section className="search-result-section"><div className="search-section-heading"><h2>Ngữ pháp</h2><span>{grammarResults.length}</span></div><div className="catalog-result-grid">
          {grammarResults.slice(0, 24).map(({ lesson, point }, index) => <button className="catalog-result-card grammar-result-card" type="button" key={`${lesson.id}-${point.title}-${index}`} onClick={() => { saveRecent(query); onOpenGrammar(lesson.number); }}>
            <span className="grammar-result-title">{point.title}</span><span className="hanzi grammar-result-pattern" lang="zh-Hans">{point.pattern}</span><p>{point.explanation}</p><div className="catalog-result-example"><span className="hanzi" lang="zh-Hans">{point.example}</span><small>{point.examplePinyin}</small><small>{point.exampleMeaning}</small></div><span className="catalog-result-source">{bookVolumeLabel(lessonBookId(lesson))} · Bài {lessonBookNumber(lesson)} · {lesson.topic}<ArrowRight size={14} /></span>
          </button>)}
        </div></section>}

        {visibleLessons && lessonResults.length > 0 && <section className="search-result-section"><div className="search-section-heading"><h2>Bài học</h2><span>{lessonResults.length}</span></div><div className="lesson-search-results">
          {lessonResults.map((lesson) => <button className="lesson-search-result" type="button" key={lesson.id} onClick={() => { saveRecent(query); onOpenLesson(lesson.number); }}><span className="lesson-index">{String(lessonBookNumber(lesson)).padStart(2, "0")}</span><span className="lesson-copy"><strong>{lesson.title}</strong><small>{bookVolumeLabel(lessonBookId(lesson))} · {lesson.topic} · {lesson.titleChinese}</small></span><ChevronRight className="row-arrow" size={17} /></button>)}
        </div></section>}
      </div>}
    </>
  );
}

function ToolsPage({ progress, studyDates, totalLessons, totalVocabulary, onOpenSearch, onOpenLesson, onOpenGrammar, onOpenExercise, onOpenPronunciation, onOpenReview, onRestore, onRestoreStudyDates }: {
  progress: Progress;
  studyDates: string[];
  totalLessons: number;
  totalVocabulary: number;
  onOpenSearch: () => void;
  onOpenLesson: () => void;
  onOpenGrammar: () => void;
  onOpenExercise: () => void;
  onOpenPronunciation: () => void;
  onOpenReview: () => void;
  onRestore: (progress: Progress) => void;
  onRestoreStudyDates: (dates: string[]) => void;
}) {
  const [backupMessage, setBackupMessage] = useState("");
  const completed = progress.completedLessonIds.length;
  const savedWords = progress.knownWordIds.length;
  const hardWords = progress.hardWordIds.length;

  function downloadBackup() {
    const backup = { app: "chinese-learning", version: 2, exportedAt: new Date().toISOString(), progress, studyDates };
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `chinese-learning-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setBackupMessage("Đã tải bản sao lưu tiến độ xuống thiết bị.");
  }

  async function importBackup(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text()) as Record<string, unknown>;
      const supportedVersion = payload.version === 1 || payload.version === 2;
      const imported = payload.app === "chinese-learning" && supportedVersion ? sanitizeProgress(payload.progress) : null;
      if (!imported) throw new Error("wrong format");
      onRestore(imported);
      if (payload.version === 2) onRestoreStudyDates(cleanStudyDates(payload.studyDates));
      setBackupMessage("Đã gộp tiến độ hợp lệ từ bản sao lưu vào dữ liệu hiện tại.");
    } catch {
      setBackupMessage(`Tệp không đúng định dạng bản sao lưu của ${APP_NAME}.`);
    }
    event.target.value = "";
  }

  const toolCards: Array<{ title: string; description: string; icon: ReactNode; action: () => void; label: string }> = [
    { title: "Tra cứu nhanh", description: "Tìm từ vựng, mẫu câu và bài học bằng chữ Hán, pinyin hoặc tiếng Việt.", icon: <Search />, action: onOpenSearch, label: "Mở tra cứu" },
    { title: "Flashcard", description: "Ôn từ mới, từ khó hoặc toàn bộ từ trong bài đang học.", icon: <Layers3 />, action: onOpenReview, label: "Mở flashcard" },
    { title: "Ngữ pháp", description: "Xem mẫu câu, cách dùng và ví dụ được nhóm theo từng bài.", icon: <BookMarked />, action: onOpenGrammar, label: "Mở ngữ pháp" },
    { title: "Luyện phát âm", description: "Nghe mẫu, ôn thanh điệu và học các quy tắc phát âm.", icon: <AudioLines />, action: onOpenPronunciation, label: "Mở phát âm" },
    { title: "Bài tập", description: "Tiếp tục phần luyện tập của bài kế tiếp trong lộ trình.", icon: <ClipboardCheck />, action: onOpenExercise, label: "Làm bài tập" },
    { title: "Bắt đầu bài học", description: "Mở lại bước từ vựng của bài chưa hoàn thành tiếp theo.", icon: <BookOpenText />, action: onOpenLesson, label: "Tiếp tục học" }
  ];

  return (
    <>
      <PageHeading eyebrow="CÔNG CỤ HỌC TẬP · EMOTIONAL CHINESE" title="Học có nhịp, ôn có trọng tâm." description="Các tiện ích cho việc tra cứu, luyện tập và giữ an toàn tiến độ học của bạn." />
      <section className="tool-stat-grid" aria-label="Tóm tắt tiến độ học">
        <article className="tool-stat-card"><span className="tool-stat-icon lavender"><BookOpenText size={18} /></span><div><small>BÀI ĐÃ HOÀN THÀNH</small><strong>{completed}<span> / {totalLessons}</span></strong></div></article>
        <article className="tool-stat-card"><span className="tool-stat-icon mint"><Check size={18} /></span><div><small>TỪ ĐÃ NHỚ</small><strong>{savedWords}<span> / {totalVocabulary}</span></strong></div></article>
        <article className="tool-stat-card"><span className="tool-stat-icon peach"><RotateCcw size={18} /></span><div><small>TỪ CẦN ÔN</small><strong>{hardWords}<span> từ</span></strong></div></article>
      </section>

      <section className="tools-section">
        <div className="section-heading tools-section-heading"><div><p className="eyebrow">LỐI TẮT</p><h2>Công cụ học tập</h2></div></div>
        <div className="tools-card-grid">{toolCards.map((tool) => <button className="tools-action-card" type="button" key={tool.title} onClick={tool.action}><span className="tools-action-icon">{tool.icon}</span><span className="tools-action-copy"><strong>{tool.title}</strong><small>{tool.description}</small><b>{tool.label}<ArrowRight size={14} /></b></span></button>)}</div>
      </section>

      <div className="tools-lower-grid">
        <section className="panel study-guide-panel"><p className="eyebrow">GỢI Ý LỘ TRÌNH</p><h2>Mỗi bài đi qua 4 bước</h2><ol><li><strong>Từ vựng</strong><span>Học nghĩa, pinyin và câu ví dụ.</span></li><li><strong>Ngữ pháp</strong><span>Hiểu mẫu câu và cách dùng.</span></li><li><strong>Bài khóa</strong><span>Đọc hội thoại cùng minh hoạ trong sách.</span></li><li><strong>Bài tập</strong><span>Tự kiểm tra rồi xem lại đáp án.</span></li></ol><button className="secondary-button" type="button" onClick={onOpenLesson}>Mở bài đang học <ArrowRight size={15} /></button></section>
        <section className="panel backup-panel"><span className="backup-icon"><BarChart3 size={19} /></span><p className="eyebrow">TIẾN ĐỘ TRÊN THIẾT BỊ NÀY</p><h2>Sao lưu dữ liệu học</h2><p>Xuất hoặc nhập bản sao lưu tiến độ. Khi nhập, dữ liệu hợp lệ sẽ được gộp với dữ liệu đang có.</p><div className="backup-actions"><button className="primary-button" type="button" onClick={downloadBackup}><Download size={15} />Tải bản sao lưu</button><label className="secondary-button upload-backup-button" htmlFor="progress-backup-file"><Upload size={15} />Nhập bản sao lưu</label><input className="visually-hidden" id="progress-backup-file" type="file" accept="application/json,.json" aria-label="Chọn tệp bản sao lưu" onChange={importBackup} /></div>{backupMessage && <p className="backup-status" role="status">{backupMessage}</p>}</section>
      </div>
    </>
  );
}

function GrammarPage({
  courseLessons,
  selectedLessonNumber,
  onSelectLesson
}: {
  courseLessons: LessonContent[];
  selectedLessonNumber: number;
  onSelectLesson: (lessonNumber: number) => void;
}) {
  const [search, setSearch] = useState("");
  const selectedLesson = courseLessons.find((lesson) => lesson.number === selectedLessonNumber) ?? courseLessons[0];
  const query = search.trim().toLocaleLowerCase("vi");
  const matchesSearch = (lesson: LessonContent, term: string) =>
    [lesson.title, lesson.topic, ...lesson.grammar.flatMap((point) => [point.title, point.pattern, point.explanation, point.example, point.examplePinyin, point.exampleMeaning])]
      .some((value) => value.toLocaleLowerCase("vi").includes(term));
  const filteredLessons = courseLessons.filter((lesson) => matchesSearch(lesson, query));

  function updateSearch(value: string) {
    setSearch(value);
    const term = value.trim().toLocaleLowerCase("vi");
    if (!term) return;
    const firstMatch = courseLessons.find((lesson) => matchesSearch(lesson, term));
    if (firstMatch) onSelectLesson(firstMatch.number);
  }

  return (
    <>
      <PageHeading eyebrow="THƯ VIỆN · EMOTIONAL CHINESE" title="Ngữ pháp theo bài" description="Chọn bài để ôn lại mẫu câu, cách dùng và ví dụ tiếng Trung." />
      <div className="grammar-library-layout">
        <section className="panel grammar-lesson-picker" aria-label="Chọn bài ngữ pháp">
          <label htmlFor="grammar-search">Tìm bài hoặc mẫu ngữ pháp</label>
          <input id="grammar-search" className="grammar-search" type="search" value={search} onChange={(event) => updateSearch(event.target.value)} placeholder="Ví dụ: câu hỏi với 吗" />
          <div className="grammar-lesson-options">
            {filteredLessons.map((lesson) => (
              <button className={classNames("grammar-lesson-option", selectedLesson.number === lesson.number && "selected")} type="button" key={lesson.id} onClick={() => onSelectLesson(lesson.number)} aria-pressed={selectedLesson.number === lesson.number}>
                <span className="grammar-lesson-number">{String(lessonBookNumber(lesson)).padStart(2, "0")}</span>
                <span className="grammar-lesson-copy"><strong>{lesson.title}</strong><small>{bookVolumeLabel(lessonBookId(lesson))} · {lesson.grammar.length} điểm ngữ pháp</small></span>
                <ChevronRight size={16} />
              </button>
            ))}
            {!filteredLessons.length && <p className="grammar-no-results">Không tìm thấy bài hoặc mẫu ngữ pháp phù hợp.</p>}
          </div>
        </section>

        <section className="panel grammar-detail-panel" aria-live="polite">
          <div className="grammar-detail-heading"><p className="eyebrow">{bookTitle(lessonBookId(selectedLesson)).toLocaleUpperCase("vi")} · BÀI {lessonBookNumber(selectedLesson)} · {selectedLesson.topic}</p><h2>{selectedLesson.title}</h2><span>{selectedLesson.grammar.length} điểm ngữ pháp</span></div>
          <div className="grammar-review-list">
            {selectedLesson.grammar.map((point, index) => (
              <article className="grammar-review-point" key={`${selectedLesson.id}-${point.title}`}>
                <div className="grammar-review-title"><span>{String(index + 1).padStart(2, "0")}</span><h3>{point.title}</h3></div>
                <div className="grammar-review-pattern"><span className="grammar-review-label">MẪU CÂU</span><span className="hanzi" lang="zh-Hans">{point.pattern}</span></div>
                <p className="grammar-explanation">{point.explanation}</p>
                <div className="grammar-review-example"><span className="grammar-review-label">VÍ DỤ</span><span className="hanzi" lang="zh-Hans">{point.example}</span><span className="grammar-review-pinyin">{point.examplePinyin}</span><span>{point.exampleMeaning}</span></div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function LessonPage({
  lesson,
  step,
  completed,
  answers,
  showPinyin,
  showMeaning,
  voiceMessage,
  illustration,
  onTogglePinyin,
  onToggleMeaning,
  onAnswer,
  onSpeak,
  onReview,
  onOpenGrammar,
  onSpeakDialogue,
  onStepChange
}: {
  lesson: LessonContent;
  step: LessonStep;
  completed: boolean;
  answers: Record<string, string>;
  showPinyin: boolean;
  showMeaning: boolean;
  voiceMessage: string;
  illustration?: string;
  onTogglePinyin: () => void;
  onToggleMeaning: () => void;
  onAnswer: (questionId: string, choice: string) => void;
  onSpeak: (text: string) => void;
  onReview: () => void;
  onOpenGrammar: () => void;
  onSpeakDialogue: (lines: string[]) => void;
  onStepChange: (step: LessonStep) => void;
}) {
  const [exerciseDrafts, setExerciseDrafts] = useState<Record<string, string>>({});
  const correctQuestionCount = lesson.questions.filter((question) => isQuizAnswerCorrect(question, answers[question.id])).length;
  const currentStepIndex = lessonSteps.findIndex((item) => item.id === step);
  const currentStep = lessonSteps[currentStepIndex] ?? lessonSteps[0];
  const previousStep = lessonSteps[currentStepIndex - 1];
  const nextStep = lessonSteps[currentStepIndex + 1];

  const vocabularyContent = (
    <>
      <div className="section-heading lesson-step-heading"><div><p className="eyebrow">BƯỚC 1 · TỪ VỰNG</p><h2>{lesson.vocabulary.length} từ trọng tâm</h2><p>Học nghĩa và câu ví dụ, rồi đánh dấu từ cần ôn.</p></div><button className="inline-link" type="button" onClick={onReview}>Ôn bằng flashcard <ArrowRight size={15} /></button></div>
      <div className="vocabulary-grid">
        {lesson.vocabulary.map((word, index) => (
          <article className="word-card" key={word.id}>
            <div className={"word-number word-color-" + (index % 4)}>{String(index + 1).padStart(2, "0")}</div>
            <div className="word-main"><span className="hanzi word-hanzi" lang="zh-Hans">{word.hanzi}</span><span className="word-reading">{word.pinyin}</span></div>
            <p className="word-meaning">{word.meaning}</p><span className="part-of-speech">{word.partOfSpeech}</span>
            <div className="word-example"><span className="word-example-label">VÍ DỤ</span><p className="hanzi word-example-hanzi" lang="zh-Hans">{word.example}</p><p className="word-example-pinyin">{word.examplePinyin}</p><p className="word-example-meaning">{word.exampleMeaning}</p></div>
          </article>
        ))}
      </div>
    </>
  );

  const grammarContent = (
    <>
      <div className="section-heading lesson-step-heading"><div><p className="eyebrow">BƯỚC 2 · NGỮ PHÁP</p><h2>Điểm ngữ pháp của bài</h2><p>Đọc mẫu câu, cách dùng và ví dụ trước khi luyện đọc.</p></div><button className="inline-link" type="button" onClick={onOpenGrammar}>Mở thư viện <ArrowRight size={15} /></button></div>
      {lesson.grammar.length ? lesson.grammar.map((point, index) => (
        <article className="lesson-grammar-card" key={point.title}>
          <div className="grammar-review-title"><span>{String(index + 1).padStart(2, "0")}</span><h3>{point.title}</h3></div>
          <div className="grammar-pattern"><span className="hanzi" lang="zh-Hans">{point.pattern}</span><span className="pattern-translation">Mẫu câu</span></div>
          <p className="grammar-explanation">{point.explanation}</p>
          <div className="example-line"><span className="hanzi" lang="zh-Hans">{point.example}</span><span>{point.examplePinyin}</span><span>{point.exampleMeaning}</span></div>
        </article>
      )) : <p className="empty-step-note">Bài này chưa có điểm ngữ pháp được nhập.</p>}
    </>
  );

  const readingContent = (
    <>
      <div className="section-heading lesson-step-heading"><div><p className="eyebrow">BƯỚC 3 · BÀI KHÓA</p><h2>{lesson.titleChinese}</h2><p>Đọc theo ngữ cảnh trong giáo trình, nghe từng câu và xem nghĩa khi cần.</p></div><div className="reading-header-actions"><span className="dialogue-badge">{lesson.dialogue.length} câu</span><button className="secondary-button dialogue-play-all" type="button" onClick={() => onSpeakDialogue(lesson.dialogue.map((line) => line.hanzi))}><Volume2 size={16} />Nghe toàn bài</button></div></div>
      <figure className="reading-illustration">
        {illustration ? <img src={illustration} alt={`Minh hoạ bài ${lessonBookNumber(lesson)}: ${lesson.topic}`} loading="lazy" /> : <div className="reading-image-fallback"><BookOpenText size={28} /><span>Minh hoạ bài đọc</span></div>}
        <figcaption>Minh hoạ từ giáo trình Emotional Chinese · {bookTitle(lessonBookId(lesson))} · Bài {lessonBookNumber(lesson)}{lesson.theoryPageRange ? ` · trang in ${lesson.theoryPageRange}` : ""}</figcaption>
      </figure>
      <div className="reading-controls"><span className="reading-controls-label">Hiển thị</span><button className={classNames("toggle-chip", showPinyin && "selected")} type="button" aria-pressed={showPinyin} onClick={onTogglePinyin}>Pinyin</button><button className={classNames("toggle-chip", showMeaning && "selected")} type="button" aria-pressed={showMeaning} onClick={onToggleMeaning}>Nghĩa Việt</button></div>
      <div className="dialogue-list reading-dialogue-list">
        {lesson.dialogue.map((line, index) => (
          <div className="dialogue-row" key={line.speaker + "-" + index}>
            <span className={classNames("speaker", "speaker-" + line.speaker.toLowerCase())}>{line.speaker}</span>
            <div className="dialogue-text"><p className="hanzi dialogue-hanzi" lang="zh-Hans">{line.hanzi}</p>{showPinyin && <p className="pinyin">{line.pinyin}</p>}{showMeaning && <p className="translation">{line.meaning}</p>}</div>
            <IconButton label={"Nghe câu " + (index + 1)} onClick={() => onSpeak(line.hanzi)}><Volume2 size={18} /></IconButton>
          </div>
        ))}
      </div>
      {voiceMessage && <p className="voice-message" role="status">{voiceMessage}</p>}
    </>
  );

  const exerciseContent = (
    <>
      <div className="exercise-heading"><div><p className="eyebrow">BƯỚC 4 · BÀI TẬP</p><h2 id="lesson-exercises-title" tabIndex={-1}>Kiểm tra nhanh</h2></div><span className="exercise-count">{correctQuestionCount}/{lesson.questions.length} đúng</span></div>
      <p className="exercise-intro">Luyện nghe, nhập pinyin, sắp xếp câu và chọn đáp án. Bài học hoàn thành khi bạn làm đúng tất cả câu.</p>
      {lesson.questions.map((question, questionIndex) => {
        const answer = answers[question.id];
        const correct = isQuizAnswerCorrect(question, answer);
        return (
          <div className="quiz-question" key={question.id}>
            <p className="exercise-question"><small>Câu {questionIndex + 1} · {question.kind === "listening" ? "NGHE" : question.kind === "pinyin" ? "NHẬP PINYIN" : question.kind === "ordering" ? "SẮP XẾP CÂU" : "CHỌN ĐÁP ÁN"}</small><span className="hanzi" lang="zh-Hans">{question.kind === "pinyin" ? question.targetHanzi : question.prompt}</span>{question.pinyin && <small>{question.pinyin}</small>}</p>
            {question.kind === "listening" && <div className="listening-prompt"><button className="secondary-button" type="button" onClick={() => onSpeak(question.audioText ?? "")}><Volume2 size={16} />Nghe câu tiếng Trung</button>{voiceMessage && <small className="voice-message" role="status">{voiceMessage}</small>}</div>}
            {question.kind === "pinyin" ? <form className="pinyin-answer-form" onSubmit={(event) => { event.preventDefault(); onAnswer(question.id, (exerciseDrafts[question.id] ?? answer ?? "").trim()); }}>
              <label className="visually-hidden" htmlFor={`pinyin-${question.id}`}>Nhập pinyin cho {question.targetHanzi}</label>
              <input id={`pinyin-${question.id}`} autoComplete="off" autoCapitalize="none" spellCheck={false} value={exerciseDrafts[question.id] ?? answer ?? ""} placeholder="Ví dụ: ni3 hao3" onChange={(event) => { setExerciseDrafts((current) => ({ ...current, [question.id]: event.target.value })); if (answer) onAnswer(question.id, ""); }} />
              <button className="secondary-button" type="submit">Kiểm tra</button>
              <small>Có thể gõ dấu thanh (nǐ) hoặc số thanh (ni3). Nếu chưa tiện, có thể bỏ dấu.</small>
            </form> : question.kind === "ordering" && question.orderTokens ? (() => {
              const selectedIds = (exerciseDrafts[question.id] ?? answer ?? "").split("|").filter((id) => question.orderTokens?.some((token) => token.id === id));
              const selectedTokens = selectedIds.map((id) => question.orderTokens?.find((token) => token.id === id)).filter((token): token is { id: string; text: string } => Boolean(token));
              const availableTokens = question.orderTokens.filter((token) => !selectedIds.includes(token.id));
              const updateOrder = (nextIds: string[]) => { setExerciseDrafts((current) => ({ ...current, [question.id]: nextIds.join("|") })); if (answer) onAnswer(question.id, ""); };
              return <div className="sentence-ordering">
                <div className="sentence-answer-zone" aria-label="Câu bạn đang sắp xếp">{selectedTokens.length ? selectedTokens.map((token) => <button type="button" className="sentence-token selected" key={token.id} onClick={() => updateOrder(selectedIds.filter((id) => id !== token.id))} aria-label={`Bỏ ${token.text} khỏi câu`}>{token.text}</button>) : <span className="sentence-order-placeholder">Chạm các cụm từ bên dưới theo đúng thứ tự</span>}</div>
                <div className="sentence-token-bank" aria-label="Các cụm từ có thể chọn">{availableTokens.map((token) => <button type="button" className="sentence-token" key={token.id} onClick={() => updateOrder([...selectedIds, token.id])}>{token.text}</button>)}</div>
                <button className="secondary-button" type="button" onClick={() => onAnswer(question.id, selectedIds.join("|"))}>Kiểm tra câu</button>
              </div>;
            })() : null}
            {(question.kind === undefined || question.kind === "choice" || question.kind === "listening") && <div className="answer-options">{question.options.map((choice) => {
              const selected = answer === choice;
              return <button className={classNames("answer-option", selected && (correct ? "correct" : "incorrect"))} type="button" key={choice} onClick={() => onAnswer(question.id, choice)}><span className="hanzi" lang="zh-Hans">{choice}</span>{selected && (correct ? <Check size={16} /> : <RotateCcw size={15} />)}</button>;
            })}</div>}
            <p className={classNames("answer-feedback", correct && "success", Boolean(answer && !correct) && "retry")} aria-live="polite">{correct ? question.feedback : answer ? question.kind === "pinyin" ? "Chưa đúng. Kiểm tra âm tiết và thanh điệu rồi thử lại." : question.kind === "ordering" ? "Chưa đúng. Chạm các cụm từ để đổi thứ tự rồi thử lại." : "Chưa đúng. Hãy thử đáp án khác." : question.kind === "pinyin" ? "Nhập pinyin rồi kiểm tra." : question.kind === "ordering" ? "Chọn các cụm từ bên dưới để bắt đầu." : question.kind === "listening" ? "Nghe câu rồi chọn đáp án." : "Chọn một đáp án để kiểm tra."}</p>
          </div>
        );
      })}
      <button className="secondary-button full-button" type="button" onClick={onReview}>Ôn từ vựng bằng flashcard <ArrowRight size={16} /></button>
    </>
  );

  return (
    <>
      <PageHeading eyebrow={`EMOTIONAL CHINESE · ${bookTitle(lessonBookId(lesson)).toLocaleUpperCase("vi")} · BÀI ${lessonBookNumber(lesson)}`} title={lesson.title} description={lesson.topic} />
      <nav className="lesson-stepper" aria-label="Các bước học trong bài">
        {lessonSteps.map((item, index) => (
          <button className={classNames("lesson-step-tab", item.id === step && "active", index < currentStepIndex && "passed")} type="button" key={item.id} onClick={() => onStepChange(item.id)} aria-current={item.id === step ? "step" : undefined}>
            <span className="lesson-step-number">{index < currentStepIndex ? <Check size={14} /> : String(index + 1).padStart(2, "0")}</span><span>{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="lesson-layout">
        <section className="panel lesson-step-panel" id={step === "exercise" ? "lesson-exercises" : undefined} aria-labelledby={step === "exercise" ? "lesson-exercises-title" : undefined}>
          {step === "vocabulary" && vocabularyContent}
          {step === "grammar" && grammarContent}
          {step === "reading" && readingContent}
          {step === "exercise" && exerciseContent}
          <div className="lesson-step-navigation">
            {previousStep ? <button className="secondary-button" type="button" onClick={() => onStepChange(previousStep.id)}>← {previousStep.label}</button> : <span />}
            {nextStep ? <button className="primary-button" type="button" onClick={() => onStepChange(nextStep.id)}>Tiếp: {nextStep.label} <ArrowRight size={15} /></button> : completed ? <span className="completed-pill"><Check size={14} />Đã hoàn thành bài</span> : <span className="step-hint">Trả lời đúng tất cả câu để hoàn tất bài.</span>}
          </div>
        </section>

        <aside className="lesson-side-column">
          <section className="panel lesson-check">
            <div className="lesson-check-icon"><Check size={18} /></div><p className="eyebrow">MỤC TIÊU BÀI</p><h2>Sau bài này,<br />bạn có thể…</h2>
            <ul>{lesson.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
            <div className="lesson-divider" /><span className="completion-label">Bước {currentStepIndex + 1}/4 · {currentStep.label}</span>
            <div className="lesson-mini-progress" aria-label={`Đã qua ${currentStepIndex + 1} trên 4 bước`}><span style={{ width: `${(currentStepIndex + 1) * 25}%` }} /></div>
            <span className="completion-label">{completed ? "Đã hoàn thành bài luyện" : `Bài luyện · ${lesson.questions.length} câu`}</span>
            {completed && <span className="completed-pill"><Check size={14} />Hoàn thành</span>}
          </section>
        </aside>
      </div>
    </>
  );
}

const PRONUNCIATION_PROGRESS_KEY = "chinese-learning.pronunciation.v1";

function loadPronunciationAnswers(): Record<string, Record<number, string>> {
  try {
    const parsed = JSON.parse(localStorage.getItem(PRONUNCIATION_PROGRESS_KEY) || "{}");
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function PronunciationPage({ onSpeak, onStudyActivity, voiceMessage }: { onSpeak: (text: string) => void; onStudyActivity: () => void; voiceMessage: string }) {
  const [activeLessonNumber, setActiveLessonNumber] = useState(1);
  const [answers, setAnswers] = useState<Record<string, Record<number, string>>>(loadPronunciationAnswers);
  const lesson = pronunciationLessons.find((item) => item.number === activeLessonNumber) ?? pronunciationLessons[0];
  const lessonAnswers = answers[String(lesson.number)] ?? {};
  const completedLessons = pronunciationLessons.filter((item) => item.quiz.every((question, index) => answers[String(item.number)]?.[index] === question.answer)).length;

  useEffect(() => {
    try {
      localStorage.setItem(PRONUNCIATION_PROGRESS_KEY, JSON.stringify(answers));
    } catch {
      // The course remains usable if this browser blocks local storage.
    }
  }, [answers]);

  function answerQuestion(questionIndex: number, option: string) {
    onStudyActivity();
    setAnswers((current) => ({
      ...current,
      [String(lesson.number)]: { ...current[String(lesson.number)], [questionIndex]: option }
    }));
  }

  return (
    <>
      <PageHeading eyebrow="EMOTIONAL CHINESE · SÁCH PHÁT ÂM" title="Học phát âm theo từng bài." description="Tám bài đi từ âm đầu và thanh điệu đến vận mẫu ghép, biến điệu và quy tắc ghi pinyin." />
      <section className="panel pronunciation-roadmap" aria-label="Lộ trình sách phát âm">
        <div className="section-heading roadmap-heading"><div><p className="eyebrow">LỘ TRÌNH GIÁO TRÌNH</p><h2>Chọn bài để luyện</h2></div><span className="roadmap-progress">{completedLessons} / {pronunciationLessons.length} bài hoàn thành</span></div>
        <div className="pronunciation-lesson-grid">
          {pronunciationLessons.map((item) => {
            const done = item.quiz.every((question, index) => answers[String(item.number)]?.[index] === question.answer);
            return <button className={classNames("pronunciation-lesson-tab", activeLessonNumber === item.number && "active", done && "done")} type="button" key={item.number} onClick={() => setActiveLessonNumber(item.number)} aria-pressed={activeLessonNumber === item.number}>
              <span className="pronunciation-lesson-number">{done ? <Check size={15} /> : String(item.number).padStart(2, "0")}</span>
              <span className="pronunciation-tab-copy"><strong>Bài {item.number}</strong><small>{item.title}</small></span><ChevronRight size={15} />
            </button>;
          })}
        </div>
      </section>

      <div className="pronunciation-course-layout">
        <div className="pronunciation-course-main">
          <PronunciationLessonContent lesson={lesson} answers={lessonAnswers} onAnswer={answerQuestion} onSpeak={onSpeak} voiceMessage={voiceMessage} />
        </div>
        <aside className="pronunciation-course-aside">
          <section className="panel pronunciation-progress-panel">
            <p className="eyebrow">TIẾN ĐỘ PHÁT ÂM</p><h2>Bài {lesson.number} / {pronunciationLessons.length}</h2>
            <div className="progress-track"><span style={{ width: `${completedLessons / pronunciationLessons.length * 100}%` }} /></div>
            <p>{completedLessons} bài đã vượt qua phần tự kiểm tra. Câu trả lời được lưu trên thiết bị.</p>
            <div className="source-page-label">Nguồn sách · trang {lesson.pages}</div>
          </section>
          <section className="tone-note pronunciation-note">
            <span className="tone-note-icon"><AudioLines size={18} /></span><p className="eyebrow">CÁCH LUYỆN</p><h2>Nghe, bắt chước, rồi tự đọc.</h2>
            <p>Nút loa dùng giọng tiếng Trung có trên thiết bị. Đọc mẫu trước, sau đó lặp lại và chú ý vị trí lưỡi cùng đường đi của thanh.</p>
            <div className="note-example"><span className="hanzi" lang="zh-Hans">妈 · 麻 · 马 · 骂</span><small>mā · má · mǎ · mà</small></div>
          </section>
        </aside>
      </div>
    </>
  );
}

function PronunciationLessonContent({ lesson, answers, onAnswer, onSpeak, voiceMessage }: {
  lesson: PronunciationLesson;
  answers: Record<number, string>;
  onAnswer: (questionIndex: number, option: string) => void;
  onSpeak: (text: string) => void;
  voiceMessage: string;
}) {
  return <>
    <section className="panel pronunciation-lesson-panel">
      <div className="section-heading pronunciation-lesson-heading"><div><p className="eyebrow">BÀI {lesson.number} · PHÁT ÂM CƠ BẢN</p><h2>{lesson.title}</h2></div><span className="source-page-label">Trang {lesson.pages}</span></div>
      <p className="pronunciation-summary">{lesson.summary}</p>

      {(lesson.initialGroups || lesson.finalGroups) && <div className="pronunciation-sound-groups">
        {lesson.initialGroups?.map((group) => <div className="sound-group" key={group.label}><p>{group.label}</p><div>{group.sounds.map((sound) => <span className="sound-symbol" key={sound}>{sound}</span>)}</div></div>)}
        {lesson.finalGroups?.map((group) => <div className="sound-group" key={group.label}><p>{group.label}</p><div>{group.sounds.map((sound) => <span className="sound-symbol" key={sound}>{sound}</span>)}</div></div>)}
      </div>}

      {lesson.number === 1 && <div className="lesson-tone-section"><div className="section-heading"><div><p className="eyebrow">THỬ NGHE</p><h3>Bốn thanh và thanh nhẹ</h3></div><span className="tone-helper">Chạm thẻ để nghe</span></div><div className="tone-grid">
        {tones.map((tone) => <button className="tone-card" type="button" key={tone.tone} onClick={() => onSpeak(tone.hanzi)}><span className={"tone-contour " + tone.contour}><i /></span><span className="tone-name">{tone.tone}</span><span className="hanzi tone-hanzi" lang="zh-Hans">{tone.hanzi}</span><span className="tone-pinyin">{tone.pinyin}</span><span className="tone-meaning">{tone.meaning}</span><span className="tone-play"><Volume2 size={16} /></span></button>)}
      </div></div>}

      <div className="pronunciation-rule-section"><div className="section-heading"><div><p className="eyebrow">NỘI DUNG TRỌNG TÂM</p><h3>Nghe và ghi nhớ</h3></div></div><div className="pronunciation-rule-grid">
        {lesson.rules.map((rule, index) => <article className="pronunciation-rule-card" key={rule.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h4>{rule.title}</h4><p>{rule.body}</p>{rule.examples && <small>{rule.examples}</small>}</div></article>)}
      </div></div>

      <div className="pronunciation-examples-section"><div className="section-heading"><div><p className="eyebrow">NGHE MẪU</p><h3>Chạm để nghe, tự đọc lại</h3></div></div><div className="pronunciation-example-grid">
        {lesson.examples.map((item) => <button className="pronunciation-example-card" type="button" key={`${item.hanzi}-${item.pinyin}`} onClick={() => onSpeak(item.hanzi)} aria-label={`Nghe ${item.pinyin}, ${item.meaning}`}><span className="hanzi pronunciation-example-hanzi" lang="zh-Hans">{item.hanzi}</span><span className="pronunciation-example-pinyin">{item.pinyin}</span><span className="pronunciation-example-meaning">{item.meaning}</span><Volume2 size={15} /></button>)}
      </div>{voiceMessage && <p className="voice-message" role="status">{voiceMessage}</p>}</div>

      <section className="pronunciation-quiz-section"><div className="section-heading"><div><p className="eyebrow">TỰ KIỂM TRA</p><h3>Nhớ được điểm nào?</h3></div><span className="tone-helper">Đúng cả {lesson.quiz.length} câu để hoàn thành bài</span></div>
        {lesson.quiz.map((question, questionIndex) => {
          const answer = answers[questionIndex];
          const correct = answer === question.answer;
          return <div className="pronunciation-quiz-question" key={`${lesson.number}-${questionIndex}`}><p><small>Câu {questionIndex + 1}</small>{question.prompt}</p><div className="pronunciation-quiz-options">{question.options.map((option) => <button className={classNames("answer-option", answer === option && (correct ? "correct" : "incorrect"))} type="button" key={option} onClick={() => onAnswer(questionIndex, option)}>{option}{answer === option && correct && <Check size={15} />}</button>)}</div><p className={classNames("answer-feedback", correct && "success", Boolean(answer && !correct) && "retry")} aria-live="polite">{correct ? question.feedback : answer ? "Chưa đúng. Hãy thử đáp án khác." : "Chọn một đáp án để kiểm tra."}</p></div>;
        })}
      </section>
    </section>
  </>;
}

function ReviewPage({
  lesson,
  mode,
  modeCounts,
  word,
  current,
  total,
  revealed,
  knownCount,
  hardCount,
  voiceMessage,
  onReveal,
  onKnown,
  onHard,
  onSpeak,
  onChangeMode,
  onRestart
}: {
  lesson: LessonContent;
  mode: ReviewMode;
  modeCounts: Record<ReviewMode, number>;
  word: VocabularyItem | undefined;
  current: number;
  total: number;
  revealed: boolean;
  knownCount: number;
  hardCount: number;
  voiceMessage: string;
  onReveal: () => void;
  onKnown: () => void;
  onHard: () => void;
  onSpeak: (text: string) => void;
  onChangeMode: (mode: ReviewMode) => void;
  onRestart: () => void;
}) {
  const modeOptions: Array<{ id: ReviewMode; label: string }> = [
    { id: "due", label: "Cần ôn" },
    { id: "new", label: "Từ mới" },
    { id: "hard", label: "Từ khó" },
    { id: "all", label: "Tất cả" }
  ];
  const emptyTitle: Record<ReviewMode, string> = {
    due: "Đã ôn xong lượt này!",
    new: "Đã xem hết từ mới!",
    hard: "Đã ôn hết từ khó!",
    all: "Đã xem hết bộ thẻ!"
  };

  return (
    <>
      <PageHeading eyebrow={`ÔN TẬP · ${bookTitle(lessonBookId(lesson)).toLocaleUpperCase("vi")} · BÀI ${lessonBookNumber(lesson)}`} title="Nhớ được bao nhiêu?" description={`Flashcard từ vựng: ${lesson.title}.`} />
      <div className="review-layout">
        <section className="panel flashcard-panel">
          <div className="flashcard-top"><span className="eyebrow">FLASHCARD</span><span className="card-counter">{current} / {total}</span></div>
          <div className="review-mode-switch" role="group" aria-label="Chọn nhóm từ để ôn">
            {modeOptions.map((option) => <button className={classNames("review-mode-button", mode === option.id && "selected")} type="button" key={option.id} aria-pressed={mode === option.id} onClick={() => onChangeMode(option.id)}>{option.label}<span>{modeCounts[option.id]}</span></button>)}
          </div>
          {word ? (
            <>
              <button className="flashcard" type="button" onClick={onReveal} aria-label={revealed ? "Ẩn nghĩa của từ" : "Lật thẻ để xem nghĩa"}>
                <span className="flashcard-dots"><i /><i /><i /></span>
                <span className="hanzi flashcard-hanzi" lang="zh-Hans">{word.hanzi}</span>
                {revealed ? (
                  <span className="flashcard-answer">
                    <span className="pinyin">{word.pinyin}</span>
                    <strong>{word.meaning}</strong>
                    <small>{word.partOfSpeech}</small>
                    <span className="flashcard-example">
                      <small>VÍ DỤ</small>
                      <span className="hanzi flashcard-example-hanzi" lang="zh-Hans">{word.example}</span>
                      <span className="flashcard-example-pinyin">{word.examplePinyin}</span>
                      <span className="flashcard-example-meaning">{word.exampleMeaning}</span>
                    </span>
                  </span>
                ) : <span className="tap-hint">Chạm để xem nghĩa</span>}
              </button>
              {voiceMessage && <p className="voice-message center-message" role="status">{voiceMessage}</p>}
              <div className="flashcard-actions">
                <button className="secondary-button" type="button" onClick={onHard}><RotateCcw size={16} />Cần ôn thêm</button>
                <IconButton label="Nghe cách đọc" onClick={() => onSpeak(word.hanzi)}><Volume2 size={18} /></IconButton>
                <button className="primary-button" type="button" onClick={onKnown}><Check size={16} />Đã nhớ</button>
              </div>
            </>
          ) : (
            <div className="empty-review"><span className="empty-review-icon"><Check size={22} /></span><h2>{emptyTitle[mode]}</h2><p>Đổi nhóm từ ở trên để tiếp tục ôn hoặc xem lại toàn bộ bộ từ của bài này.</p><button className="secondary-button" type="button" onClick={onRestart}><RotateCcw size={15} />Xem lại toàn bộ {lesson.vocabulary.length} từ</button></div>
          )}
        </section>
        <aside className="review-side-column">
          <section className="panel review-stat-card"><p className="eyebrow">{bookTitle(lessonBookId(lesson)).toLocaleUpperCase("vi")} · BÀI {lessonBookNumber(lesson)}</p><h2>Từ vựng của bạn</h2><div className="review-stat-row"><span>Đã nhớ</span><strong>{knownCount}<small> / {lesson.vocabulary.length}</small></strong></div><div className="review-stat-row"><span>Cần ôn</span><strong className="hard-count">{hardCount}<small> từ</small></strong></div><div className="progress-track"><span style={{ width: Math.min(knownCount / lesson.vocabulary.length * 100, 100) + "%" }} /></div><p className="review-mode-label">Đang ôn: {modeOptions.find((option) => option.id === mode)?.label.toLowerCase()}</p></section>
          <section className="review-tip"><span className="tip-icon">✳</span><p className="eyebrow">GỢI Ý</p><h2>Hãy đọc thành tiếng.</h2><p>Nói pinyin trước khi lật thẻ để luyện nhớ âm và dấu thanh.</p></section>
        </aside>
      </div>
    </>
  );
}
