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
  Wrench,
  X
} from "lucide-react";
import { isQuizAnswerCorrect, lessonContent, lessons, tones, type LessonContent, type VocabularyItem } from "./data";
import { hsk3Level1Vocabulary } from "./hskLevel1";
import { pronunciationLessons, type PronunciationLesson } from "./pronunciationCourse";
import { HanziText, isSupportedHanziCharacter } from "./HanziText";
import { HanziCharacterPage } from "./HanziCharacterPage";
import volumeOneCover from "./assets/books/emotional-volume-1.png";
import volumeTwoCover from "./assets/books/emotional-volume-2.png";
import volumeThreeCover from "./assets/books/emotional-volume-3.png";
const appBrandMark = `${import.meta.env.BASE_URL}hanyu-nin-icon-192.png`;

const readingIllustrations = import.meta.glob("./assets/readings/{lesson,tang-toc,cat-canh,new-hsk-course-*,standard-hsk-*}-*.jpg", {
  eager: true,
  import: "default"
}) as Record<string, string>;

type Page = "home" | "search" | "course" | "lesson" | "exercise" | "grammar" | "pronunciation" | "review" | "saved-review" | "hsk3-review" | "tools" | "character";
type BookId = NonNullable<LessonContent["bookId"]>;
type BookProgress = { total: number; completed: number };
type LessonStep = "vocabulary" | "grammar" | "reading" | "exercise";
type ReviewMode = "due" | "new" | "hard" | "all";
type AppRoute = {
  page: Page;
  bookId: BookId;
  lessonNumber: number;
  step: LessonStep;
  reviewMode: ReviewMode;
  query: string;
  hskWordId?: string;
  character?: string;
};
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
  savedWordIds: string[];
  reviewSchedule: Record<string, ReviewScheduleEntry>;
  answersByLesson: Record<string, Record<string, string>>;
};
type ReviewScheduleEntry = { dueAt: number; intervalDays: number; repetitions: number };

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
const standardHskLevels = [
  { level: 1, vocabulary: 149, lessons: 15 },
  { level: 2, vocabulary: 150, lessons: 15 },
  { level: 3, vocabulary: 295, lessons: 20 },
  { level: 4, vocabulary: 600, lessons: 20 },
  { level: 5, vocabulary: 1295, lessons: 36 },
  { level: 6, vocabulary: 2513, lessons: 40 }
];
const routeBookIds: BookId[] = ["volume-1", "volume-2", "volume-3", "hsk-course-1", "hsk-course-2", "hsk-course-3", "standard-hsk-1", "standard-hsk-2", "standard-hsk-3", "standard-hsk-4", "standard-hsk-5", "standard-hsk-6"];

function routeFromHash(): AppRoute {
  const fallback: AppRoute = { page: "home", bookId: "volume-1", lessonNumber: 1, step: "vocabulary", reviewMode: "due", query: "" };
  const rawRoute = window.location.hash.slice(1);
  if (!rawRoute) return fallback;
  try {
    const routeUrl = new URL(rawRoute, window.location.origin);
    const segments = routeUrl.pathname.split("/").filter(Boolean);
    const params = routeUrl.searchParams;
    const requestedBook = segments[1] ?? params.get("book") ?? "";
    const bookId = routeBookIds.includes(requestedBook as BookId) ? requestedBook as BookId : fallback.bookId;
    const requestedStep = params.get("step");
    const step: LessonStep = requestedStep === "grammar" || requestedStep === "reading" || requestedStep === "exercise" ? requestedStep : "vocabulary";
    const requestedMode = params.get("mode");
    const reviewMode: ReviewMode = requestedMode === "new" || requestedMode === "hard" || requestedMode === "all" ? requestedMode : "due";
    const localLesson = Number(segments[2] ?? params.get("lesson") ?? 0);
    const selectedLesson = localLesson
      ? Object.values(lessonContent).find((lesson) => lessonBookId(lesson) === bookId && lessonBookNumber(lesson) === localLesson)
      : segments[0] === "flashcards" && bookId === "standard-hsk-1"
        ? Object.values(lessonContent).find((lesson) => lessonBookId(lesson) === bookId && lessonBookNumber(lesson) === 1)
      : undefined;
    const requestedPage = segments[0];
    const page: Page =
      requestedPage === "characters" ? "character" :
      requestedPage === "courses" ? "course" :
      requestedPage === "lessons" ? "lesson" :
      requestedPage === "exercises" ? "exercise" :
      requestedPage === "grammar" ? "grammar" :
      requestedPage === "flashcards" && segments[1] === "hsk3-level1" ? "hsk3-review" :
      requestedPage === "flashcards" && (segments[1] === "saved" || segments[1] === "standard-hsk-1") ? "saved-review" :
      requestedPage === "flashcards" ? "review" :
      requestedPage === "pronunciation" ? "pronunciation" :
      requestedPage === "tools" ? "tools" :
      requestedPage === "search" ? "search" :
      requestedPage === "home" || !requestedPage ? "home" : "home";
    const character = page === "character" ? decodeURIComponent(segments[1] ?? "") : undefined;
    if (page === "character" && (!character || Array.from(character).length !== 1 || !isSupportedHanziCharacter(character))) return fallback;
    if ((page === "lesson" || page === "exercise" || page === "review") && !selectedLesson) return fallback;
    return {
      page,
      bookId: selectedLesson ? lessonBookId(selectedLesson) : bookId,
      lessonNumber: selectedLesson?.number ?? fallback.lessonNumber,
      step: page === "exercise" ? "exercise" : step,
      reviewMode,
      query: params.get("q") ?? "",
      hskWordId: page === "hsk3-review" ? params.get("word") ?? undefined : undefined,
      character
    };
  } catch {
    return fallback;
  }
}

function routeHash(page: Page, bookId: BookId, lessonNumber: number, step: LessonStep, reviewMode: ReviewMode, hskWordId?: string, query = "", character?: string) {
  if (page === "character") return `#/characters/${encodeURIComponent(character ?? "")}`;
  if (page === "hsk3-review") return `#/flashcards/hsk3-level1?mode=${reviewMode}${hskWordId ? `&word=${encodeURIComponent(hskWordId)}` : ""}`;
  if (page === "saved-review") return `#/flashcards/saved?mode=${reviewMode}`;
  const lesson = lessonContent[lessonNumber];
  const localLesson = lessonBookNumber(lesson).toString().padStart(2, "0");
  if (page === "course") return `#/courses/${bookId}`;
  if (page === "lesson") return `#/lessons/${bookId}/${localLesson}?step=${step}`;
  if (page === "exercise") return `#/exercises/${bookId}/${localLesson}`;
  if (page === "grammar") return `#/grammar/${bookId}?lesson=${localLesson}`;
  if (page === "review") return `#/flashcards/${bookId}/${localLesson}?mode=${reviewMode}`;
  if (page === "search") return `#/search${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`;
  return `#/${page === "home" ? "home" : page}`;
}
const emptyProgress: Progress = {
  completedLessonIds: [],
  knownWordIds: [],
  hardWordIds: [],
  savedWordIds: [],
  reviewSchedule: {},
  answersByLesson: {}
};

const allLessonWords = Object.values(lessonContent).flatMap((lesson) => lesson.vocabulary);
const allLessonWordIds = new Set(allLessonWords.map((word) => word.id));
const lookupVocabularyByBook = Object.fromEntries(routeBookIds.map((bookId) => {
  const lessonWords = Object.values(lessonContent)
    .filter((lesson) => (lesson.bookId ?? "volume-1") === bookId)
    .flatMap((lesson) => lesson.vocabulary);
  const lessonWordIds = new Set(lessonWords.map((word) => word.id));
  return [bookId, [...lessonWords, ...allLessonWords.filter((word) => !lessonWordIds.has(word.id))]];
})) as Record<BookId, VocabularyItem[]>;

function cleanReviewSchedule(value: unknown, savedWordIds: string[]): Record<string, ReviewScheduleEntry> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const source = value as Record<string, unknown>;
  const schedule: Record<string, ReviewScheduleEntry> = {};
  for (const wordId of savedWordIds) {
    const entry = source[wordId];
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      schedule[wordId] = { dueAt: Date.now(), intervalDays: 0, repetitions: 0 };
      continue;
    }
    const candidate = entry as Record<string, unknown>;
    schedule[wordId] = {
      dueAt: typeof candidate.dueAt === "number" && Number.isFinite(candidate.dueAt) ? candidate.dueAt : Date.now(),
      intervalDays: typeof candidate.intervalDays === "number" && Number.isFinite(candidate.intervalDays) ? Math.max(0, candidate.intervalDays) : 0,
      repetitions: typeof candidate.repetitions === "number" && Number.isInteger(candidate.repetitions) ? Math.max(0, candidate.repetitions) : 0
    };
  }
  return schedule;
}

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
      savedWordIds: Array.isArray(parsed.savedWordIds) ? [...new Set(parsed.savedWordIds.filter((id): id is string => typeof id === "string" && allLessonWordIds.has(id)))] : [],
      reviewSchedule: cleanReviewSchedule(parsed.reviewSchedule, Array.isArray(parsed.savedWordIds) ? [...new Set(parsed.savedWordIds.filter((id): id is string => typeof id === "string" && allLessonWordIds.has(id)))] : []),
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
  const knownWordIds = new Set([
    ...allLessons.flatMap((lesson) => lesson.vocabulary.map((word) => word.id)),
    ...hsk3Level1Vocabulary.map((word) => word.id)
  ]);
  const completedLessonIds = source.completedLessonIds.filter((id): id is string => typeof id === "string" && knownLessonIds.has(id));
  const cleanKnownWordIds = source.knownWordIds.filter((id): id is string => typeof id === "string" && knownWordIds.has(id));
  const cleanHardWordIds = source.hardWordIds.filter((id): id is string => typeof id === "string" && knownWordIds.has(id) && !cleanKnownWordIds.includes(id));
  const savedWordIds = Array.isArray(source.savedWordIds)
    ? [...new Set(source.savedWordIds.filter((id): id is string => typeof id === "string" && allLessonWordIds.has(id)))]
    : [];
  const reviewSchedule = cleanReviewSchedule(source.reviewSchedule, savedWordIds);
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
    savedWordIds,
    reviewSchedule,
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
  const savedWordIds = [...new Set([...current.savedWordIds, ...incoming.savedWordIds])];
  const reviewSchedule = cleanReviewSchedule({ ...current.reviewSchedule, ...incoming.reviewSchedule }, savedWordIds);
  const completedLessonIds = Object.values(lessonContent)
    .filter((lesson) => lesson.questions.every((question) => isQuizAnswerCorrect(question, answersByLesson[lesson.id]?.[question.id])))
    .map((lesson) => lesson.id);
  return { completedLessonIds, knownWordIds, hardWordIds, savedWordIds, reviewSchedule, answersByLesson };
}

function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("vi").trim();
}

function pinyinLookupKey(value: string) {
  return value.normalize("NFC").toLocaleLowerCase("vi").replace(/\s+/g, "");
}

function vocabularyExamples(word: VocabularyItem) {
  if (word.examples?.length) return word.examples;
  return word.example ? [{ hanzi: word.example, pinyin: word.examplePinyin, meaning: word.exampleMeaning, kind: "usage" as const }] : [];
}

function segmentDialogueWords(text: string, vocabulary: VocabularyItem[], fallbackVocabulary: VocabularyItem[] = []) {
  const characters = Array.from(text);
  const primaryByHanzi = new Map(vocabulary.filter((word) => word.hanzi.trim()).map((word) => [word.hanzi, word]));
  const fallbackByHanzi = new Map<string, VocabularyItem>();
  for (const word of fallbackVocabulary) {
    if (Array.from(word.hanzi).length < 2 || fallbackByHanzi.has(word.hanzi)) continue;
    fallbackByHanzi.set(word.hanzi, word);
  }
  const maxWordLength = Math.max(1, ...[...primaryByHanzi.keys(), ...fallbackByHanzi.keys()].map((hanzi) => Array.from(hanzi).length));
  const tokens: Array<{ text: string; word?: VocabularyItem }> = [];
  for (let index = 0; index < characters.length;) {
    let matchedWord: VocabularyItem | undefined;
    let matchedLength = 0;
    for (let length = Math.min(maxWordLength, characters.length - index); length > 0; length -= 1) {
      const hanzi = characters.slice(index, index + length).join("");
      matchedWord = primaryByHanzi.get(hanzi) ?? (length >= 2 ? fallbackByHanzi.get(hanzi) : undefined);
      if (matchedWord) {
        matchedLength = length;
        break;
      }
    }
    if (matchedWord) {
      tokens.push({ text: matchedWord.hanzi, word: matchedWord });
      index += matchedLength;
      continue;
    }
    const previous = tokens[tokens.length - 1];
    if (previous && !previous.word) previous.text += characters[index];
    else tokens.push({ text: characters[index] });
    index += 1;
  }
  return tokens;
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
  if (bookId.startsWith("standard-hsk-")) return `HSK ${bookId.slice(-1)}`;
  if (bookId === "volume-2") return "Tăng tốc · Tập 2";
  if (bookId === "volume-3") return "Cất cánh · Tập 3";
  if (bookId === "hsk-course-1") return "Course 1";
  if (bookId === "hsk-course-2") return "Course 2";
  if (bookId === "hsk-course-3") return "Course 3";
  return "Khởi động · Tập 1";
}

function grammarSourceLabel(point: LessonContent["grammar"][number]) {
  if (point.sourceKind === "textbook" && point.explanationSourceKind === "app-authored-practice") {
    return "TIÊU ĐỀ THEO SÁCH · MẪU, GIẢI THÍCH & VÍ DỤ DO APP SOẠN";
  }
  return point.sourceKind === "textbook" ? "THEO SÁCH" : "NGỮ PHÁP DO APP BIÊN SOẠN";
}

function vocabularyExampleLabel(example: NonNullable<VocabularyItem["examples"]>[number], index: number, count: number) {
  if (example.kind === "pattern-practice") return "CÂU LUYỆN MẪU · APP BIÊN SOẠN";
  if (example.sourceKind === "workbook") return "VÍ DỤ TỪ NGUỒN TỪ VỰNG";
  if (example.sourceKind === "textbook") return "VÍ DỤ THEO SÁCH";
  if (example.sourceKind === "app-authored") return "VÍ DỤ DO APP BIÊN SOẠN";
  return count > 1 ? `VÍ DỤ DÙNG TỪ ${index + 1}` : "VÍ DỤ DÙNG TỪ";
}

function bookVolumeLabel(bookId: BookId) {
  if (bookId.startsWith("standard-hsk-")) return `Giáo trình chuẩn HSK ${bookId.slice(-1)}`;
  if (bookId === "hsk-course-1") return "New HSK Course 1";
  if (bookId === "hsk-course-2") return "New HSK Course 2";
  if (bookId === "hsk-course-3") return "New HSK Course 3";
  return bookId === "volume-1" ? "Tập 1 · Khởi động" : bookId === "volume-2" ? "Tập 2 · Tăng tốc" : "Tập 3 · Cất cánh";
}

function bookNumberLabel(bookId: BookId) {
  if (bookId.startsWith("standard-hsk-")) return `HSK ${bookId.slice(-1)}`;
  if (bookId.startsWith("hsk-course-")) return `HSK ${bookId.slice(-1)}`;
  return bookId === "volume-3" ? "3" : bookId === "volume-2" ? "2" : "1";
}

function bookFamilyLabel(bookId: BookId) {
  if (bookId.startsWith("standard-hsk-")) return "Giáo trình chuẩn HSK";
  return bookId.startsWith("hsk-course-") ? "New HSK Course" : "Emotional Chinese";
}

function bookCompactLabel(bookId: BookId) {
  if (bookId.startsWith("standard-hsk-")) return bookNumberLabel(bookId);
  return bookId.startsWith("hsk-course-") ? bookNumberLabel(bookId) : `TẬP ${bookNumberLabel(bookId)}`;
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
  const [initialRoute] = useState(routeFromHash);
  const [page, setPage] = useState<Page>(initialRoute.page);
  const [hskStartWordId, setHskStartWordId] = useState(initialRoute.hskWordId ?? "");
  const [activeCharacter, setActiveCharacter] = useState(initialRoute.character ?? "");
  const [searchQuery, setSearchQuery] = useState(initialRoute.query);
  const [hskWorkbookVocabulary, setHskWorkbookVocabulary] = useState<VocabularyItem[] | null>(null);
  const [standardHskVocabulary, setStandardHskVocabulary] = useState<VocabularyItem[] | null>(null);
  const [lessonStep, setLessonStep] = useState<LessonStep>(initialRoute.step);
  const [focusExercise, setFocusExercise] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(loadSidebarCollapsed);
  const [themeMode, setThemeMode] = useState<ThemeMode>(loadThemeMode);
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [studyDates, setStudyDates] = useState<string[]>(loadStudyDates);
  const [initialReviewSession] = useState(loadReviewSession);
  const initialLessonNumber = initialRoute.page === "saved-review"
    ? initialRoute.lessonNumber
    : initialRoute.lessonNumber !== 1 ? initialRoute.lessonNumber : initialReviewSession?.lessonNumber ?? 1;
  const [activeLessonNumber, setActiveLessonNumber] = useState(initialLessonNumber);
  const [selectedBookId, setSelectedBookId] = useState<BookId>(() => initialRoute.page !== "home" ? initialRoute.bookId : lessonBookId(lessonContent[initialLessonNumber] ?? lessonContent[1]));
  const [showPinyin, setShowPinyin] = useState(true);
  const [showMeaning, setShowMeaning] = useState(false);
  const [cardIndex, setCardIndex] = useState(initialRoute.page === "review" ? initialReviewSession?.cardIndex ?? 0 : 0);
  const [cardRevealed, setCardRevealed] = useState(initialRoute.page === "review" && (initialReviewSession?.revealed ?? false));
  const [reviewMode, setReviewMode] = useState<ReviewMode>(initialRoute.page === "review" || initialRoute.page === "saved-review" ? initialRoute.reviewMode : initialReviewSession?.mode ?? "due");
  const [sessionSeenWordIds, setSessionSeenWordIds] = useState<string[]>(
    initialReviewSession && initialRoute.page === "review" &&
    initialReviewSession.lessonNumber === initialRoute.lessonNumber && initialReviewSession.mode === initialRoute.reviewMode
      ? initialReviewSession.seenWordIds
      : []
  );
  const [voiceMessage, setVoiceMessage] = useState("");
  const activeLesson = lessonContent[activeLessonNumber];
  const answers = progress.answersByLesson[activeLesson.id] ?? {};
  const availableLessonNumbers = lessons
    .filter((lesson) => Boolean(lessonContent[lesson.number]))
    .map((lesson) => lesson.number);
  const courseLessons = availableLessonNumbers.map((lessonNumber) => lessonContent[lessonNumber]);
  const bookIds: BookId[] = ["volume-1", "volume-2", "volume-3", "hsk-course-1", "hsk-course-2", "hsk-course-3", "standard-hsk-1", "standard-hsk-2", "standard-hsk-3", "standard-hsk-4", "standard-hsk-5", "standard-hsk-6"];
  const lessonsByBook = Object.fromEntries(bookIds.map((bookId) => [bookId, courseLessons.filter((lesson) => lessonBookId(lesson) === bookId)])) as Record<BookId, LessonContent[]>;
  const bookProgress = Object.fromEntries(bookIds.map((bookId) => [bookId, {
    total: lessonsByBook[bookId].length,
    completed: lessonsByBook[bookId].filter((lesson) => progress.completedLessonIds.includes(lesson.id)).length
  }])) as Record<BookId, BookProgress>;
  const totalVocabularyCount = courseLessons.reduce((sum, lesson) => sum + lesson.vocabulary.length, 0);
  const totalGrammarCount = courseLessons.reduce((sum, lesson) => sum + lesson.grammar.length, 0);
  const completedLessonCount = courseLessons.filter((lesson) => progress.completedLessonIds.includes(lesson.id)).length;
  const grammarLessonCount = courseLessons.filter((lesson) => lesson.grammar.length > 0).length;
  const totalQuestionCount = courseLessons.reduce((sum, lesson) => sum + lesson.questions.length, 0);
  const answeredQuestionCount = Object.values(progress.answersByLesson).reduce((sum, answersForLesson) =>
    sum + Object.values(answersForLesson).filter(Boolean).length, 0
  );
  const nextLessonNumber = availableLessonNumbers.find((lessonNumber) =>
    !progress.completedLessonIds.includes(lessonContent[lessonNumber].id)
  ) ?? availableLessonNumbers[availableLessonNumbers.length - 1] ?? 1;
  const nextLesson = lessonContent[nextLessonNumber];
  const nextBookId = lessonBookId(nextLesson);
  const nextBookProgress = bookProgress[nextBookId];
  const selectedCourseLessons = lessonsByBook[selectedBookId];
  const today = localDateKey(new Date());
  const currentStreak = getCurrentStreak(studyDates, today);
  const bestStreak = getBestStreak(studyDates);
  const savedFlashcardWords = allLessonWords.filter((word) => progress.savedWordIds.includes(word.id));
  const savedFlashcardDueWords = savedFlashcardWords.filter((word) =>
    (progress.reviewSchedule[word.id]?.dueAt ?? 0) <= Date.now()
  );

  useEffect(() => {
    function restoreRoute() {
      const route = routeFromHash();
      setPage(route.page);
      setSearchQuery(route.query);
      setSelectedBookId(route.bookId);
      setActiveLessonNumber(route.lessonNumber);
      setLessonStep(route.step);
      setReviewMode(route.reviewMode);
      setHskStartWordId(route.hskWordId ?? "");
      setActiveCharacter(route.character ?? "");
      setMobileNavOpen(false);
      window.scrollTo({ top: 0 });
    }
    window.addEventListener("popstate", restoreRoute);
    window.addEventListener("hashchange", restoreRoute);
    return () => {
      window.removeEventListener("popstate", restoreRoute);
      window.removeEventListener("hashchange", restoreRoute);
    };
  }, []);

  useEffect(() => {
    if ((page !== "search" && page !== "character") || (hskWorkbookVocabulary !== null && standardHskVocabulary !== null)) return;
    let cancelled = false;
    Promise.all([import("./hskWorkbookVocabulary"), import("./standardHskVocabulary")])
      .then(([workbook, standard]) => {
        if (cancelled) return;
        setHskWorkbookVocabulary(workbook.hskWorkbookVocabulary);
        setStandardHskVocabulary(standard.standardHskVocabulary);
      })
      .catch(() => {
        if (cancelled) return;
        setHskWorkbookVocabulary([]);
        setStandardHskVocabulary([]);
      });
    return () => { cancelled = true; };
  }, [page, hskWorkbookVocabulary, standardHskVocabulary]);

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

  const reviewSourceWords = page === "saved-review" ? savedFlashcardWords : activeLesson.vocabulary;
  const reviewWords = useMemo(() => {
    if (page === "saved-review") {
      const savedWords = savedFlashcardWords;
      const candidates = reviewMode === "all"
        ? savedWords
        : reviewMode === "hard"
          ? savedWords.filter((word) => progress.hardWordIds.includes(word.id))
          : reviewMode === "new"
            ? savedWords.filter((word) => (progress.reviewSchedule[word.id]?.repetitions ?? 0) === 0 && !progress.hardWordIds.includes(word.id))
            : savedWords.filter((word) => (progress.reviewSchedule[word.id]?.dueAt ?? 0) <= Date.now());
      return candidates
        .filter((word) => !sessionSeenWordIds.includes(word.id))
        .sort((left, right) => (progress.reviewSchedule[left.id]?.dueAt ?? 0) - (progress.reviewSchedule[right.id]?.dueAt ?? 0));
    }
    const unseen = activeLesson.vocabulary.filter((word) => !sessionSeenWordIds.includes(word.id));
    if (reviewMode === "all") return unseen;
    if (reviewMode === "hard") return unseen.filter((word) => progress.hardWordIds.includes(word.id));
    const newWords = unseen.filter((word) => !progress.knownWordIds.includes(word.id) && !progress.hardWordIds.includes(word.id));
    if (reviewMode === "new") return newWords;
    const hardWords = unseen.filter((word) => progress.hardWordIds.includes(word.id));
    return [...hardWords, ...newWords];
  }, [activeLesson.vocabulary, page, progress.hardWordIds, progress.knownWordIds, progress.reviewSchedule, progress.savedWordIds, reviewMode, savedFlashcardWords, sessionSeenWordIds]);

  const currentCard = reviewWords[cardIndex % Math.max(reviewWords.length, 1)];
  const sessionSeenCount = reviewSourceWords.filter((word) => sessionSeenWordIds.includes(word.id)).length;
  const reviewSessionTotal = sessionSeenCount + reviewWords.length;
  const reviewCounts = page === "saved-review" ? {
    due: savedFlashcardDueWords.length,
    new: savedFlashcardWords.filter((word) => (progress.reviewSchedule[word.id]?.repetitions ?? 0) === 0 && !progress.hardWordIds.includes(word.id)).length,
    hard: savedFlashcardWords.filter((word) => progress.hardWordIds.includes(word.id)).length,
    all: savedFlashcardWords.length
  } : {
    due: activeLesson.vocabulary.filter((word) => !progress.knownWordIds.includes(word.id)).length,
    new: activeLesson.vocabulary.filter((word) => !progress.knownWordIds.includes(word.id) && !progress.hardWordIds.includes(word.id)).length,
    hard: activeLesson.vocabulary.filter((word) => progress.hardWordIds.includes(word.id)).length,
    all: activeLesson.vocabulary.length
  };
  const lessonCompleted = progress.completedLessonIds.includes(activeLesson.id);

  function changePage(nextPage: Page, routeState: Partial<Pick<AppRoute, "bookId" | "lessonNumber" | "step" | "reviewMode" | "hskWordId" | "query" | "character">> = {}) {
    if (nextPage === "grammar" || nextPage === "pronunciation") recordStudyActivity();
    setMobileNavOpen(false);
    setPage(nextPage);
    setVoiceMessage("");
    const routeBook = routeState.bookId ?? selectedBookId;
    const routeLesson = routeState.lessonNumber ?? activeLessonNumber;
    const routeStep = routeState.step ?? lessonStep;
    const routeMode = routeState.reviewMode ?? reviewMode;
    if (nextPage === "character") setActiveCharacter(routeState.character ?? "");
    const nextHash = routeHash(nextPage, routeBook, routeLesson, routeStep, routeMode, routeState.hskWordId, routeState.query ?? (nextPage === "search" ? searchQuery : ""), routeState.character);
    if (window.location.hash !== nextHash) window.history.pushState({ page: nextPage }, "", nextHash);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateSearchQuery(query: string) {
    setSearchQuery(query);
    if (page !== "search") return;
    const suffix = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
    window.history.replaceState({ page: "search" }, "", `#/search${suffix}`);
  }

  function openSearch(query = "") {
    setSearchQuery(query);
    changePage("search", { query });
  }

  function openCharacter(character: string) {
    if (!isSupportedHanziCharacter(character)) return;
    changePage("character", { character });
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
    changePage("lesson", { bookId: lessonBookId(lessonContent[lessonNumber]), lessonNumber, step: "vocabulary" });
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
    changePage("review", { bookId: lessonBookId(targetLesson), lessonNumber, reviewMode: saved?.lessonNumber === lessonNumber ? saved.mode : "due" });
  }

  function openSavedFlashcardReview() {
    const firstLesson = courseLessons[0];
    if (!firstLesson) return;
    recordStudyActivity();
    setActiveLessonNumber(firstLesson.number);
    setSelectedBookId(lessonBookId(firstLesson));
    setReviewMode("due");
    setCardIndex(0);
    setCardRevealed(false);
    setSessionSeenWordIds([]);
    changePage("saved-review", { bookId: lessonBookId(firstLesson), lessonNumber: firstLesson.number, reviewMode: "due" });
  }

  function openHsk3Review(wordId?: string) {
    recordStudyActivity();
    const mode: ReviewMode = wordId ? "all" : "new";
    setHskStartWordId(wordId ?? "");
    setReviewMode(mode);
    changePage("hsk3-review", { reviewMode: mode, hskWordId: wordId });
  }

  function changeHskReviewMode(mode: ReviewMode) {
    setReviewMode(mode);
    window.history.replaceState({ page: "hsk3-review" }, "", routeHash("hsk3-review", selectedBookId, activeLessonNumber, lessonStep, mode, hskStartWordId || undefined));
  }

  function changeReviewMode(mode: ReviewMode) {
    setReviewMode(mode);
    setCardIndex(0);
    setCardRevealed(false);
    setSessionSeenWordIds([]);
    const nextPage = page === "saved-review" ? "saved-review" : "review";
    const nextHash = routeHash(nextPage, selectedBookId, activeLessonNumber, lessonStep, mode);
    window.history.replaceState({ page: nextPage }, "", nextHash);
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
    changePage("exercise", { bookId: lessonBookId(lessonContent[lessonNumber]), lessonNumber, step: "exercise" });
  }

  function changeLessonStep(step: LessonStep) {
    setLessonStep(step);
    setFocusExercise(step === "exercise");
    changePage(step === "exercise" ? "exercise" : "lesson", { bookId: selectedBookId, lessonNumber: activeLessonNumber, step });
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
    changePage("grammar", { bookId: lessonContent[lessonNumber] ? lessonBookId(lessonContent[lessonNumber]) : selectedBookId, lessonNumber });
  }

  function openCourse(bookId = selectedBookId) {
    setSelectedBookId(bookId);
    changePage("course", { bookId });
  }

  function selectGrammarLesson(lessonNumber: number) {
    setActiveLessonNumber(lessonNumber);
    const lesson = lessonContent[lessonNumber];
    if (lesson) {
      setSelectedBookId(lessonBookId(lesson));
      const nextHash = routeHash("grammar", lessonBookId(lesson), lessonNumber, lessonStep, reviewMode);
      window.history.pushState({ page: "grammar" }, "", nextHash);
    }
  }

  function restoreProgress(imported: Progress) {
    setProgress((current) => mergeProgress(current, imported));
  }

  function saveFlashcard(wordId: string) {
    if (!allLessonWordIds.has(wordId)) return;
    recordStudyActivity();
    setProgress((current) => {
      if (current.savedWordIds.includes(wordId)) return current;
      return {
        ...current,
        savedWordIds: [...current.savedWordIds, wordId],
        reviewSchedule: { ...current.reviewSchedule, [wordId]: { dueAt: Date.now(), intervalDays: 0, repetitions: 0 } },
        knownWordIds: current.knownWordIds.filter((id) => id !== wordId),
        hardWordIds: current.hardWordIds.filter((id) => id !== wordId)
      };
    });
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
      let reviewSchedule = current.reviewSchedule;
      if (current.savedWordIds.includes(wordId)) {
        const previous = current.reviewSchedule[wordId] ?? { dueAt: Date.now(), intervalDays: 0, repetitions: 0 };
        const intervalDays = [1, 3, 7, 14, 30][Math.min(previous.repetitions, 4)];
        reviewSchedule = {
          ...current.reviewSchedule,
          [wordId]: kind === "known"
            ? { dueAt: Date.now() + intervalDays * 24 * 60 * 60 * 1000, intervalDays, repetitions: previous.repetitions + 1 }
            : { ...previous, dueAt: Date.now() + 10 * 60 * 1000 }
        };
      }
      return {
        ...current,
        reviewSchedule,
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
          <NavItem active={page === "review" || page === "saved-review" || page === "hsk3-review"} label="Flashcard" onClick={page === "saved-review" ? openSavedFlashcardReview : openReview}><Layers3 /></NavItem>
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
          <div className="breadcrumbs"><span>Khóa học</span><ChevronRight size={15} /><strong>{page === "character" ? `Hán tự · ${activeCharacter}` : page === "hsk3-review" ? "HSK 3.0 · Cấp 1" : `${bookFamilyLabel(selectedBookId)} · ${bookTitle(selectedBookId).split(" · ")[0]}`}</strong></div>
          <div className="topbar-meta">
            <ThemeModeMenu value={themeMode} onChange={setThemeMode} />
              {page === "character" ? <span className="level-pill">HÁN TỰ</span> : page === "hsk3-review" ? <span className="level-pill">HSK 3.0 · CẤP 1</span> : ["course", "lesson", "exercise", "grammar", "pronunciation", "review"].includes(page) && <span className="level-pill">{bookCompactLabel(selectedBookId)}</span>}
            <a className="mobile-home-icon" href="#home" aria-label={`${APP_NAME} · Trang chủ`} onClick={(event) => { event.preventDefault(); changePage("home"); }}><img src={appBrandMark} alt="" /></a>
          </div>
        </header>

        <main className="content">
          {page === "home" && (
            <HomePage
              completedCount={completedLessonCount}
              totalLessons={courseLessons.length}
              bookProgress={bookProgress}
              nextLesson={nextLesson}
              nextBookCompletedCount={nextBookProgress.completed}
              nextBookTotal={nextBookProgress.total}
              totalVocabulary={totalVocabularyCount}
              grammarLessonCount={grammarLessonCount}
              totalGrammarCount={totalGrammarCount}
              answeredQuestionCount={answeredQuestionCount}
              totalQuestionCount={totalQuestionCount}
              reviewLessonNumber={lessonBookNumber(activeLesson)}
              reviewed={progress.knownWordIds.length}
              difficult={progress.hardWordIds.length}
              studyDates={studyDates}
              today={today}
              currentStreak={currentStreak}
              bestStreak={bestStreak}
              savedFlashcardDueCount={savedFlashcardDueWords.length}
              savedFlashcardCount={progress.savedWordIds.length}
              onOpenLesson={() => openLesson(nextLessonNumber)}
              onOpenCourse={openCourse}
              onOpenSearch={openSearch}
              onOpenGrammar={() => openGrammar()}
              onOpenReview={openReview}
              onOpenPractice={() => openExercise(nextLessonNumber)}
              onOpenPronunciation={() => changePage("pronunciation")}
              onOpenSavedReview={openSavedFlashcardReview}
            />
          )}
          {page === "search" && (
            <SearchPage
              courseLessons={courseLessons}
              hskVocabulary={hsk3Level1Vocabulary}
              workbookVocabulary={hskWorkbookVocabulary}
              standardVocabulary={standardHskVocabulary}
              initialQuery={searchQuery}
              onQueryChange={updateSearchQuery}
              onOpenLesson={openLesson}
              onOpenGrammar={openGrammar}
              onOpenHskReview={openHsk3Review}
              onOpenCharacter={openCharacter}
            />
          )}
          {page === "character" && <HanziCharacterPage
            character={activeCharacter}
            standardVocabulary={standardHskVocabulary ?? []}
            workbookVocabulary={hskWorkbookVocabulary ?? []}
            hskVocabulary={hsk3Level1Vocabulary}
            lessons={Object.values(lessonContent)}
            onOpenSearch={openSearch}
            onOpenLesson={openLesson}
            onBack={() => openSearch(activeCharacter)}
          />}
          {page === "course" && (
            <CoursePage
              courseLessons={selectedCourseLessons}
              completedLessonIds={progress.completedLessonIds}
              selectedBookId={selectedBookId}
              onSelectBook={openCourse}
              onSelectLesson={openLesson}
              onOpenSearch={openSearch}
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
              illustration={lessonBookId(activeLesson).startsWith("hsk-course-")
                ? readingIllustrations[`./assets/readings/new-hsk-course-${lessonBookId(activeLesson).slice(-1)}-${String(lessonBookNumber(activeLesson)).padStart(2, "0")}.jpg`]
                : lessonBookId(activeLesson).startsWith("standard-hsk-")
                  ? readingIllustrations[`./assets/readings/${lessonBookId(activeLesson)}-${String(lessonBookNumber(activeLesson)).padStart(2, "0")}.jpg`]
                  : readingIllustrations[`./assets/readings/${lessonBookId(activeLesson) === "volume-3" ? "cat-canh" : lessonBookId(activeLesson) === "volume-2" ? "tang-toc" : "lesson"}-${String(lessonBookNumber(activeLesson)).padStart(2, "0")}.jpg`]}
              onTogglePinyin={() => setShowPinyin((current) => !current)}
              onToggleMeaning={() => setShowMeaning((current) => !current)}
              onAnswer={answerQuestion}
              onSpeak={announceSpeech}
              onReview={() => openReview(activeLessonNumber)}
              lookupVocabulary={lookupVocabularyByBook[lessonBookId(activeLesson)]}
              allowWordLookup
              savedWordIds={progress.savedWordIds}
              onSaveFlashcard={saveFlashcard}
              onOpenCharacter={openCharacter}
              onOpenGrammar={() => changePage("grammar")}
              onSpeakDialogue={announceDialogue}
              onStepChange={changeLessonStep}
            />
          )}
          {page === "pronunciation" && <PronunciationPage onSpeak={announceSpeech} onStudyActivity={recordStudyActivity} voiceMessage={voiceMessage} />}
          {(page === "review" || page === "saved-review") && (
            <ReviewPage
              lesson={activeLesson}
              words={reviewSourceWords}
              courseWide={page === "saved-review"}
              mode={reviewMode}
              modeCounts={reviewCounts}
              word={currentCard}
              current={reviewWords.length ? sessionSeenCount + 1 : reviewSessionTotal}
              total={reviewSessionTotal}
              revealed={cardRevealed}
              knownCount={reviewSourceWords.filter((word) => progress.knownWordIds.includes(word.id)).length}
              hardCount={page === "saved-review" ? reviewCounts.due : reviewSourceWords.filter((word) => progress.hardWordIds.includes(word.id)).length}
              voiceMessage={voiceMessage}
              onReveal={() => setCardRevealed((current) => !current)}
              onKnown={() => currentCard && markWord(currentCard.id, "known")}
              onHard={() => currentCard && markWord(currentCard.id, "hard")}
              onSpeak={announceSpeech}
              onChangeMode={changeReviewMode}
              onRestart={() => changeReviewMode("all")}
              onOpenHskReview={openHsk3Review}
              onOpenCharacter={openCharacter}
            />
          )}
          {page === "hsk3-review" && (
            <HskLevel1FlashcardPage
              words={hsk3Level1Vocabulary}
              initialWordId={hskStartWordId}
              mode={reviewMode}
              knownWordIds={progress.knownWordIds}
              hardWordIds={progress.hardWordIds}
              onMarkWord={markWord}
              onSpeak={announceSpeech}
              onChangeMode={changeHskReviewMode}
              onOpenLessonFlashcards={openReview}
            />
          )}
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Điều hướng chính">
        <NavItem active={page === "home"} label="Trang chủ" onClick={() => changePage("home")}><House /></NavItem>
        <NavItem active={page === "search"} label="Tra cứu" onClick={() => changePage("search")}><Search /></NavItem>
        <NavItem active={page === "course" || page === "lesson"} label="Bài học" onClick={() => changePage("course")}><BookOpenText /></NavItem>
        <NavItem active={page === "grammar"} label="Ngữ pháp" onClick={() => openGrammar()}><BookMarked /></NavItem>
        <NavItem active={page === "review" || page === "saved-review" || page === "hsk3-review"} label="Flashcard" onClick={page === "saved-review" ? openSavedFlashcardReview : openReview}><Layers3 /></NavItem>
        <NavItem active={page === "tools" || page === "exercise" || page === "pronunciation"} label="Công cụ" onClick={() => changePage("tools")}><Wrench /></NavItem>
      </nav>
    </div>
  );
}

function HomePage({
  completedCount,
  totalLessons,
  bookProgress,
  nextLesson,
  nextBookCompletedCount,
  nextBookTotal,
  totalVocabulary,
  grammarLessonCount,
  totalGrammarCount,
  answeredQuestionCount,
  totalQuestionCount,
  reviewLessonNumber,
  reviewed,
  difficult,
  savedFlashcardDueCount,
  savedFlashcardCount,
  studyDates,
  today,
  currentStreak,
  bestStreak,
  onOpenLesson,
  onOpenCourse,
  onOpenSearch,
  onOpenGrammar,
  onOpenReview,
  onOpenSavedReview,
  onOpenPractice,
  onOpenPronunciation
}: {
  completedCount: number;
  totalLessons: number;
  bookProgress: Record<BookId, BookProgress>;
  nextLesson: LessonContent;
  nextBookCompletedCount: number;
  nextBookTotal: number;
  totalVocabulary: number;
  grammarLessonCount: number;
  totalGrammarCount: number;
  answeredQuestionCount: number;
  totalQuestionCount: number;
  reviewLessonNumber: number;
  reviewed: number;
  difficult: number;
  savedFlashcardDueCount: number;
  savedFlashcardCount: number;
  studyDates: string[];
  today: string;
  currentStreak: number;
  bestStreak: number;
  onOpenLesson: () => void;
  onOpenCourse: (bookId: BookId) => void;
  onOpenSearch: (query?: string) => void;
  onOpenGrammar: () => void;
  onOpenReview: () => void;
  onOpenSavedReview: () => void;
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
  const todayStudied = studyDateSet.has(today);
  const hour = new Date().getHours();
  const greeting = hour < 11 ? "Chào buổi sáng!" : hour < 18 ? "Chào buổi chiều!" : "Chào buổi tối!";
  const ratio = (value: number, total: number) => total ? Math.min(value / total * 100, 100) : 0;
  const progressCards: Array<{ title: string; detail: string; metric: string; progress?: number; accent: string; icon: ReactNode; action: () => void }> = [
    { title: "Bài học", detail: "Theo 3 lộ trình học", metric: String(completedCount) + "/" + totalLessons, progress: ratio(completedCount, totalLessons), accent: "lavender", icon: <BookOpenText size={20} />, action: onOpenLesson },
    { title: "Từ vựng", detail: "Từ đã đánh dấu ghi nhớ", metric: String(reviewed) + "/" + totalVocabulary, progress: ratio(reviewed, totalVocabulary), accent: "mint", icon: <Layers3 size={20} />, action: onOpenReview },
    { title: "Ngữ pháp", detail: "Có nội dung trong " + grammarLessonCount + " bài", metric: totalGrammarCount + " điểm", progress: ratio(grammarLessonCount, totalLessons), accent: "peach", icon: <BookMarked size={20} />, action: onOpenGrammar },
    { title: "Bài tập", detail: "Câu đã được trả lời", metric: String(answeredQuestionCount) + "/" + totalQuestionCount, progress: ratio(answeredQuestionCount, totalQuestionCount), accent: "blue", icon: <ClipboardCheck size={20} />, action: onOpenPractice },
    { title: "Phát âm", detail: "Thanh điệu và pinyin", metric: pronunciationLessons.length + " bài", accent: "pink", icon: <AudioLines size={20} />, action: onOpenPronunciation },
    { title: "Tra cứu", detail: "Từ · ngữ pháp · bài học", metric: "Mở thư viện", accent: "violet", icon: <Search size={20} />, action: onOpenSearch }
  ];
  const courseTracks: Array<{ title: string; description: string; books?: BookId[]; standard?: boolean }> = [
    { title: "Emotional Chinese", description: "Giao tiếp đời thường qua 3 tập.", books: ["volume-1", "volume-2", "volume-3"] },
    { title: "New HSK Course", description: "Lộ trình bổ sung gồm 48 bài từ ba sách Course.", books: ["hsk-course-1", "hsk-course-2", "hsk-course-3"] },
    { title: "Giáo trình chuẩn HSK", description: "146 bài theo HSK 1–6, có từ vựng, ngữ pháp, bài đọc và bài luyện tập.", standard: true }
  ];
  const coverByBook: Partial<Record<BookId, string>> = { "volume-1": volumeOneCover, "volume-2": volumeTwoCover, "volume-3": volumeThreeCover };

  return (
    <div className="home-page">
      <PageHeading eyebrow="HANYU NIN · HỌC TIẾNG TRUNG MỖI NGÀY" title={greeting + " 🌸"} description="Hôm nay học tiếp một chút nhé. Kiên trì mỗi ngày, tiến bộ sẽ đến." />
      <div className="home-top-grid">
        <section className="welcome-card home-continue-card">
          <div className="welcome-copy">
            <div className="welcome-tag"><span className="tag-dot" />TIẾP TỤC HỌC · {bookVolumeLabel(lessonBookId(nextLesson)).toLocaleUpperCase("vi")}</div>
            <h2>{nextLesson.title}</h2><p>{nextLesson.topic}</p>
            <button className="primary-button" type="button" onClick={onOpenLesson}>Tiếp tục học <ArrowRight size={17} /></button>
          </div>
          <div className="welcome-art" aria-hidden="true"><div className="art-sun" /><div className="art-card"><span className="hanzi" lang="zh-Hans">{nextLesson.dialogue[0]?.hanzi.slice(0, 2) || "你好"}</span><small>{nextLesson.dialogue[0]?.pinyin.split(" ").slice(0, 2).join(" ") || "Nǐ hǎo"}</small></div><span className="art-flower flower-one">✳</span><span className="art-flower flower-two">✳</span></div>
          <div className="welcome-footer"><span>Bài {String(lessonBookNumber(nextLesson)).padStart(2, "0")} / {nextBookTotal}</span><div className="welcome-progress"><span style={{ width: ratio(nextBookCompletedCount, nextBookTotal) + "%" }} /></div><span>{bookCompactLabel(lessonBookId(nextLesson))}</span></div>
        </section>
        <section className="streak-card home-streak-card" aria-label="Chuỗi học liên tiếp">
          <div className="streak-overview">
            <div className="streak-card-heading"><span><Flame size={17} /> Chuỗi học liên tiếp</span><span className="streak-calendar-icon"><CalendarDays size={15} /></span></div>
            <div className="streak-count"><strong>{currentStreak}</strong><span>ngày</span></div>
            <p>{currentStreak ? "Tuyệt! Hãy giữ nhịp học hôm nay." : "Học một chút hôm nay để bắt đầu chuỗi."}</p>
          </div>
          <div className="streak-details">
            <div className="streak-week" aria-label="Hoạt động trong tuần">{weekDays.map((day) => <div className={classNames("streak-day", studyDateSet.has(day.key) && "studied", day.key === today && "today")} key={day.key}><span>{day.label}</span><strong>{studyDateSet.has(day.key) ? <Check size={13} /> : day.number}</strong></div>)}</div>
            <button className="primary-button streak-start-button" type="button" onClick={onOpenLesson}>{currentStreak ? "Học tiếp" : "Bắt đầu ngay"}<ArrowRight size={16} /></button>
            <div className="streak-best">Kỷ lục cá nhân <strong>{bestStreak} ngày</strong></div>
          </div>
        </section>
      </div>

      <div className="home-dashboard-grid">
        <div className="home-dashboard-main">
          <section className="home-progress-section" aria-labelledby="home-progress-title">
            <div className="home-section-heading"><div><p className="eyebrow">TIẾN ĐỘ HỌC TẬP</p><h2 id="home-progress-title">Học tập của bạn</h2></div><button className="home-section-link" type="button" onClick={() => onOpenCourse("volume-1")}>Xem lộ trình <ArrowRight size={14} /></button></div>
            <div className="home-feature-grid">{progressCards.map((card) => <button className={"home-feature-card accent-" + card.accent} type="button" key={card.title} onClick={card.action}>
              <span className="home-feature-icon">{card.icon}</span><span className="home-feature-copy"><strong>{card.title}</strong><b>{card.metric}</b><small>{card.detail}</small>{card.progress !== undefined && <span className="progress-track"><span style={{ width: card.progress + "%" }} /></span>}</span>
            </button>)}</div>
          </section>

          <section className="home-course-section" aria-labelledby="home-course-title">
            <div className="home-section-heading"><div><p className="eyebrow">LỘ TRÌNH CỦA BẠN</p><h2 id="home-course-title">Bộ giáo trình</h2></div><span className="book-shelf-count">3 LỘ TRÌNH</span></div>
            <div className="home-track-grid">{courseTracks.map((track) => {
              if (track.standard) return <article className="panel home-track-card standard-hsk-home-card" key={track.title}>
                <div className="home-track-heading"><div><h3>{track.title}</h3><p>{track.description}</p></div><span>4.964 từ tra cứu</span></div>
                <div className="standard-level-grid">{standardHskLevels.map(({ level, vocabulary, lessons }) => <button className="standard-level-button" type="button" key={level} onClick={() => lessons ? onOpenCourse(`standard-hsk-${level}` as BookId) : onOpenSearch(`Giáo trình chuẩn HSK HSK ${level}`)}><strong>HSK {level}</strong><small>{lessons ? `${lessons} bài · ${vocabulary} từ` : `${vocabulary.toLocaleString("vi-VN")} từ tra cứu`}</small><ChevronRight size={14} /></button>)}</div>
              </article>;
              const books = track.books ?? [];
              const total = books.reduce((sum, id) => sum + bookProgress[id].total, 0);
              const completed = books.reduce((sum, id) => sum + bookProgress[id].completed, 0);
              return <article className="panel home-track-card" key={track.title}>
                <div className="home-track-heading"><div><h3>{track.title}</h3><p>{track.description}</p></div><span>{completed}/{total}</span></div>
                <div className="home-book-list">{books.map((bookId) => {
                  const stats = bookProgress[bookId];
                  const cover = coverByBook[bookId];
                  return <button className="home-book-row" type="button" key={bookId} onClick={() => onOpenCourse(bookId)}>
                    {cover ? <img className="home-book-thumb" src={cover} alt="" /> : <span className={"home-book-thumb hsk-thumb hsk-thumb-" + bookNumberLabel(bookId).slice(-1)}>HSK<b>{bookNumberLabel(bookId).slice(-1)}</b></span>}
                    <span className="home-book-copy"><strong>{bookTitle(bookId)}</strong><small>{stats.total} bài · {stats.completed} hoàn thành</small><span className="progress-track"><span style={{ width: ratio(stats.completed, stats.total) + "%" }} /></span></span><ChevronRight size={16} />
                  </button>;
                })}</div>
              </article>;
            })}</div>
          </section>

          <section className="home-quick-stats" aria-label="Thống kê nhanh">
            <article><span className="quick-stat-icon lavender"><BookOpenText size={17} /></span><small>BÀI ĐÃ HỌC</small><strong>{completedCount}<span> / {totalLessons}</span></strong></article>
            <article><span className="quick-stat-icon mint"><Check size={17} /></span><small>TỪ ĐÃ NHỚ</small><strong>{reviewed}<span> từ</span></strong></article>
            <article><span className="quick-stat-icon peach"><RotateCcw size={17} /></span><small>TỪ KHÓ</small><strong>{difficult}<span> từ</span></strong></article>
            <article><span className="quick-stat-icon blue"><ClipboardCheck size={17} /></span><small>CÂU ĐÃ TRẢ LỜI</small><strong>{answeredQuestionCount}<span> câu</span></strong></article>
          </section>
        </div>

        <aside className="home-dashboard-aside">
          <section className="panel home-activity-card">
            <div className="section-heading"><div><p className="eyebrow">HOẠT ĐỘNG HỌC HÔM NAY</p><h2>{todayStudied ? "Bạn đã học hôm nay" : "Bắt đầu một phiên học"}</h2></div><span className="home-activity-icon"><Flame size={18} /></span></div>
            <p>{todayStudied ? "Tiến độ hôm nay đã được ghi nhận trên thiết bị." : "Một bài ngắn cũng đủ để bắt đầu chuỗi học."}</p>
            <div className="home-activity-row"><span>Chuỗi hiện tại</span><strong>{currentStreak} ngày</strong></div><div className="home-activity-row"><span>Kỷ lục cá nhân</span><strong>{bestStreak} ngày</strong></div>
            <button className="secondary-button full-button" type="button" onClick={onOpenLesson}>{todayStudied ? "Học tiếp hôm nay" : "Bắt đầu học"} <ArrowRight size={15} /></button>
          </section>
          <section className="panel exercise-summary">
            <div className="section-heading"><div><p className="eyebrow">LUYỆN TẬP TIẾP THEO</p><h2>{bookVolumeLabel(lessonBookId(nextLesson))} · Bài {lessonBookNumber(nextLesson)} · {nextLesson.questions.length} câu</h2></div><ClipboardCheck size={19} className="purple-icon" /></div>
            <p>Bài tập lưu lại câu trả lời để bạn tiếp tục sau.</p><button className="secondary-button full-button" type="button" onClick={onOpenPractice}>Luyện tập bài này <ArrowRight size={16} /></button>
          </section>
          <section className="panel review-summary">
            <div className="section-heading"><div><p className="eyebrow">GHI NHỚ</p><h2>Flashcard từ vựng</h2></div><Layers3 size={19} className="purple-icon" /></div>
            <p>{difficult ? difficult + " từ đã đánh dấu khó" : "Bắt đầu ôn từ mới trong Bài " + reviewLessonNumber + "."}</p><button className="secondary-button full-button" type="button" onClick={onOpenReview}>Học bằng flashcard <ArrowRight size={16} /></button>
          </section>
          <section className="panel review-summary saved-flashcard-summary">
            <div className="section-heading"><div><p className="eyebrow">FLASHCARD ĐÃ LƯU</p><h2>Thẻ đến hạn · {savedFlashcardDueCount}</h2></div><Layers3 size={19} className="purple-icon" /></div>
            <p>{savedFlashcardCount ? `${savedFlashcardCount} thẻ từ các giáo trình · ôn theo lịch nhắc cách quãng.` : "Chạm một từ trong bài khóa rồi lưu để bắt đầu bộ flashcard."}</p>
            <button className="primary-button full-button" type="button" onClick={onOpenSavedReview}>{savedFlashcardDueCount ? "Ôn thẻ đến hạn" : "Mở bộ flashcard"} <ArrowRight size={16} /></button>
          </section>
          <section className="home-slogan-card"><span className="slogan-mark">“</span><p className="hanzi" lang="zh-Hans">坚持就是力量。</p><span>Kiên trì mỗi ngày sẽ tạo nên sức mạnh.</span><b className="hanzi" lang="zh-Hans" aria-hidden="true">学</b></section>
        </aside>
      </div>
    </div>
  );
}

function CoursePage({
  courseLessons,
  completedLessonIds,
  selectedBookId,
  onSelectBook,
  onSelectLesson,
  onOpenSearch
}: {
  courseLessons: LessonContent[];
  completedLessonIds: string[];
  selectedBookId: BookId;
  onSelectBook: (bookId: BookId) => void;
  onSelectLesson: (lessonNumber: number) => void;
  onOpenSearch: (query?: string) => void;
}) {
  const completedCount = courseLessons.filter((lesson) => completedLessonIds.includes(lesson.id)).length;
  const bookOptions: Array<{ id: BookId; label: string }> = [
    { id: "volume-1", label: "Tập 1 · Khởi động" },
    { id: "volume-2", label: "Tập 2 · Tăng tốc" },
    { id: "volume-3", label: "Tập 3 · Cất cánh" },
    { id: "hsk-course-1", label: "Course 1" },
    { id: "hsk-course-2", label: "Course 2" },
    { id: "hsk-course-3", label: "Course 3" }
  ];

  return (
    <>
      <PageHeading eyebrow={`LỘ TRÌNH · ${bookFamilyLabel(selectedBookId).toLocaleUpperCase("vi")} · ${bookTitle(selectedBookId).toLocaleUpperCase("vi")}`} title="Chọn bài học" description="Mỗi bài gồm từ vựng, ngữ pháp, hội thoại luyện đọc, flashcard và bài tập." />
      <section className="panel course-panel practice-course">
        <div className="course-track-switcher">
          <section className="course-track-group" aria-label="Emotional Chinese">
            <p>EMOTIONAL CHINESE</p>
            <div className="course-book-tabs" role="group" aria-label="Chọn tập Emotional Chinese">
              {bookOptions.slice(0, 3).map((book) => <button className={classNames("course-book-tab", selectedBookId === book.id && "selected")} type="button" key={book.id} onClick={() => onSelectBook(book.id)} aria-pressed={selectedBookId === book.id}>{book.label}</button>)}
            </div>
          </section>
          <section className="course-track-group" aria-label="New HSK Course">
            <p>NEW HSK COURSE</p>
            <div className="course-book-tabs" role="group" aria-label="Chọn sách New HSK Course">
              {bookOptions.slice(3).map((book) => <button className={classNames("course-book-tab", selectedBookId === book.id && "selected")} type="button" key={book.id} onClick={() => onSelectBook(book.id)} aria-pressed={selectedBookId === book.id}>{book.label}</button>)}
            </div>
          </section>
          <section className="course-track-group standard-hsk-track-group" aria-label="Giáo trình chuẩn HSK">
            <p>GIÁO TRÌNH CHUẨN HSK · BÀI HỌC VÀ TRA CỨU</p>
            <div className="course-book-tabs" role="group" aria-label="Chọn cấp HSK chuẩn">
              {standardHskLevels.map(({ level, lessons }) => <button className={classNames("course-book-tab", lessons > 0 && selectedBookId === (`standard-hsk-${level}` as BookId) && "selected")} type="button" key={level} onClick={() => lessons > 0 ? onSelectBook(`standard-hsk-${level}` as BookId) : onOpenSearch(`Giáo trình chuẩn HSK HSK ${level}`)} aria-pressed={lessons > 0 && selectedBookId === (`standard-hsk-${level}` as BookId)}>{`HSK ${level}`}</button>)}
            </div>
            <small className="standard-hsk-status">{standardHskLevels.some(({ level, lessons }) => lessons > 0 && selectedBookId === (`standard-hsk-${level}` as BookId)) ? `HSK ${selectedBookId.slice(-1)}: lộ trình theo bài gồm từ vựng, ngữ pháp, bài đọc luyện tập và bài tập tương tác.` : `Lộ trình bài học đã có ở HSK ${standardHskLevels.filter(({ lessons }) => lessons > 0).map(({ level }) => level).join(", HSK ")}. Các cấp còn lại hiện có từ vựng tra cứu; nội dung bài học sẽ được bổ sung tiếp.`}</small>
          </section>
        </div>
        <div className="section-heading"><div><p className="eyebrow">DANH SÁCH BÀI</p><h2>{courseLessons.length} bài học</h2></div><span className="muted-count">{completedCount}/{courseLessons.length} hoàn tất</span></div>
        <div className="lesson-list">
          {courseLessons.map((lesson) => {
            const completed = completedLessonIds.includes(lesson.id);
            const lessonVocabularyCount = lesson.vocabulary.filter((word) => word.sourceKind !== "syllabus-supplement").length;

            return (
              <button className="lesson-row available practice-row" type="button" key={lesson.id} onClick={() => onSelectLesson(lesson.number)} aria-label={`Mở ${bookTitle(selectedBookId)}, bài ${lessonBookNumber(lesson)}: ${lesson.title}, gồm ${lesson.questions.length} câu bài tập`}>
                <span className={classNames("lesson-index", completed && "done")}>{completed ? <Check size={17} /> : String(lessonBookNumber(lesson)).padStart(2, "0")}</span>
                <span className="lesson-copy"><strong>{lesson.title}</strong><small>{lesson.topic} · {lessonVocabularyCount} từ · {lesson.grammar.length} điểm ngữ pháp · {lesson.questions.length} câu luyện tập</small></span>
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

function SearchPage({ courseLessons, hskVocabulary, workbookVocabulary, standardVocabulary, initialQuery, onQueryChange, onOpenLesson, onOpenGrammar, onOpenHskReview, onOpenCharacter }: {
  courseLessons: LessonContent[];
  hskVocabulary: VocabularyItem[];
  workbookVocabulary: VocabularyItem[] | null;
  standardVocabulary: VocabularyItem[] | null;
  initialQuery: string;
  onQueryChange: (query: string) => void;
  onOpenLesson: (lessonNumber: number) => void;
  onOpenGrammar: (lessonNumber: number) => void;
  onOpenHskReview: (wordId?: string) => void;
  onOpenCharacter: (character: string) => void;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<SearchFilter>("all");
  const [recentSearches, setRecentSearches] = useState<string[]>(loadSearchHistory);
  const term = normalizeSearch(query);
  const characterQuery = Array.from(query.trim()).length === 1 && isSupportedHanziCharacter(query.trim()) ? query.trim() : "";
  const allVocabulary = courseLessons.flatMap((lesson) => lesson.vocabulary.map((word) => ({ lesson, word })));
  const allGrammar = courseLessons.flatMap((lesson) => lesson.grammar.map((point) => ({ lesson, point })));
  const vocabularyResults = term ? allVocabulary.filter(({ lesson, word }) => normalizeSearch([
    word.hanzi, word.pinyin, word.meaning, word.partOfSpeech, ...vocabularyExamples(word).flatMap((example) => [example.hanzi, example.pinyin, example.meaning]), lesson.title, lesson.topic
  ].join(" ")).includes(term)) : [];
  const hskVocabularyResults = term ? hskVocabulary.filter((word) => normalizeSearch([
    word.hanzi, word.pinyin, word.meaning, word.partOfSpeech, ...vocabularyExamples(word).flatMap((example) => [example.hanzi, example.pinyin, example.meaning])
  ].join(" ")).includes(term)) : [];
  const existingVocabularyKeys = new Set([
    ...allVocabulary.map(({ word }) => [word.hanzi, pinyinLookupKey(word.pinyin), normalizeSearch(word.meaning)].join("|")),
    ...hskVocabulary.map((word) => [word.hanzi, pinyinLookupKey(word.pinyin), normalizeSearch(word.meaning)].join("|"))
  ]);
  const workbookEntryByKey = new Map((workbookVocabulary ?? []).map((word) => [
    [word.hanzi, pinyinLookupKey(word.pinyin), normalizeSearch(word.meaning)].join("|"), word
  ]));
  const workbookEntriesByHanziPinyin = new Map<string, VocabularyItem[]>();
  for (const word of workbookVocabulary ?? []) {
    const key = [word.hanzi, pinyinLookupKey(word.pinyin)].join("|");
    const matches = workbookEntriesByHanziPinyin.get(key) ?? [];
    matches.push(word);
    workbookEntriesByHanziPinyin.set(key, matches);
  }
  function workbookSourcesFor(word: VocabularyItem) {
    return workbookEntryByKey.get([word.hanzi, pinyinLookupKey(word.pinyin), normalizeSearch(word.meaning)].join("|"))?.sourceLevels ?? [];
  }
  function lookupExamplesFor(word: VocabularyItem) {
    const exactSource = workbookEntryByKey.get([word.hanzi, pinyinLookupKey(word.pinyin), normalizeSearch(word.meaning)].join("|"));
    const relatedSources = workbookEntriesByHanziPinyin.get([word.hanzi, pinyinLookupKey(word.pinyin)].join("|")) ?? [];
    const sourceExamples = [exactSource, ...relatedSources].filter((source, index, sources): source is VocabularyItem => Boolean(source) && sources.findIndex((candidate) => candidate?.id === source?.id) === index);
    const examples = [...sourceExamples.flatMap(vocabularyExamples), ...vocabularyExamples(word)];
    return examples.filter((example, index) => examples.findIndex((candidate) => candidate.hanzi === example.hanzi && candidate.pinyin === example.pinyin && candidate.meaning === example.meaning) === index).slice(0, 2);
  }
  const workbookVocabularyResults = term && workbookVocabulary ? workbookVocabulary.filter((word) => {
    const key = [word.hanzi, pinyinLookupKey(word.pinyin), normalizeSearch(word.meaning)].join("|");
    return !existingVocabularyKeys.has(key) && normalizeSearch([
      word.hanzi, word.pinyin, word.meaning, word.hanviet, word.englishMeaning, ...(word.sourceLevels ?? []),
      ...vocabularyExamples(word).flatMap((example) => [example.hanzi, example.pinyin, example.meaning])
    ].join(" ")).includes(term);
  }) : [];
  const standardVocabularyResults = term && standardVocabulary ? standardVocabulary.filter((word) => normalizeSearch([
    word.hanzi, word.pinyin, word.meaning, word.hanviet, "Giáo trình chuẩn HSK", ...(word.sourceLevels ?? []),
    ...vocabularyExamples(word).flatMap((example) => [example.hanzi, example.pinyin, example.meaning])
  ].join(" ")).includes(term)) : [];
  const grammarResults = term ? allGrammar.filter(({ lesson, point }) => normalizeSearch([
    point.title, point.pattern, point.explanation, point.example, point.examplePinyin, point.exampleMeaning, lesson.title, lesson.topic
  ].join(" ")).includes(term)) : [];
  const lessonResults = term ? courseLessons.filter((lesson) => normalizeSearch([
    lesson.title, lesson.topic, lesson.titleChinese, ...lesson.dialogue.flatMap((line) => [line.hanzi, line.pinyin, line.meaning])
  ].join(" ")).includes(term)) : [];
  const resultCounts: Record<SearchFilter, number> = {
    all: vocabularyResults.length + hskVocabularyResults.length + workbookVocabularyResults.length + standardVocabularyResults.length + grammarResults.length + lessonResults.length,
    vocabulary: vocabularyResults.length + hskVocabularyResults.length + workbookVocabularyResults.length + standardVocabularyResults.length,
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
  const isLoadingVocabulary = workbookVocabulary === null || standardVocabulary === null;

  return (
    <>
      <PageHeading eyebrow="TRA CỨU · 3 GIÁO TRÌNH · HSK" title="Tìm từ, bài học, ngữ pháp." description="Tra cứu từ vựng trong Emotional Chinese, New HSK Course, Giáo trình chuẩn HSK và đề cương HSK 3.0." />
      <section className="panel catalog-search-panel" aria-label="Tìm kiếm nội dung học">
        <form className="catalog-search-form" onSubmit={submitSearch}>
          <label className="visually-hidden" htmlFor="catalog-search">Từ khóa cần tìm</label>
          <Search size={19} aria-hidden="true" />
          <input id="catalog-search" type="search" value={query} onChange={(event) => { setQuery(event.target.value); onQueryChange(event.target.value); }} placeholder="Ví dụ: 你好, nǐ hǎo, chào bạn, 吗…" autoComplete="off" />
          <button className="primary-button" type="submit">Tìm kiếm</button>
        </form>
        {term && <div className="search-filter-row" aria-label="Lọc loại kết quả">
          {([
            ["all", "Tất cả"], ["vocabulary", "Từ vựng"], ["grammar", "Ngữ pháp"], ["lessons", "Bài học"]
          ] as Array<[SearchFilter, string]>).map(([id, label]) => <button className={classNames("search-filter-chip", filter === id && "selected")} type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}<span>{resultCounts[id]}</span></button>)}
        </div>}
      </section>

      {term && isLoadingVocabulary && <p className="workbook-loading-note" role="status">Đang nạp kho từ vựng HSK lần đầu…</p>}
      {!term && <div className="search-start-panel">
        {recentSearches.length > 0 && <section className="panel recent-search-panel"><div className="section-heading"><div><p className="eyebrow">TÌM GẦN ĐÂY</p><h2>Tra cứu tiếp</h2></div></div><div className="search-chip-list">{recentSearches.map((item) => <button className="recent-search-chip" type="button" key={item} onClick={() => setQuery(item)}>{item}</button>)}</div></section>}
        <section className="panel search-suggestions"><p className="eyebrow">GỢI Ý TỪ KHÓA</p><h2>Bắt đầu từ những mẫu quen thuộc</h2><p>Tra cứu giáo trình, đề cương HSK 3.0 và danh sách từ Giáo trình chuẩn HSK 1–6.</p>{isLoadingVocabulary ? <p className="workbook-loading-note" role="status">Đang chuẩn bị kho từ vựng…</p> : <p className="workbook-ready-note">Đã nạp {(workbookVocabulary.length + standardVocabulary.length).toLocaleString("vi-VN")} mục tra cứu từ các file Excel.</p>}<div className="search-chip-list">{["你好", "什么", "吗", "家", "时间"].map((item) => <button className="recent-search-chip suggestion-chip" type="button" key={item} onClick={() => setQuery(item)}>{item}<span className="hanzi" lang="zh-Hans">{item}</span></button>)}</div><button className="secondary-button hsk-vocabulary-link" type="button" onClick={() => onOpenHskReview()}><Layers3 size={16} />Ôn bộ 300 từ HSK 3.0 cấp 1<ArrowRight size={15} /></button></section>
      </div>}

      {term && <div className="catalog-search-results">
        <div className="search-results-summary">{isLoadingVocabulary ? <span role="status">Đang nạp kho từ vựng…</span> : <><strong>{resultCounts[filter]}</strong> kết quả cho <span>“{query.trim()}”</span></>}</div>
        {characterQuery && <section className="panel character-search-result"><div><p className="eyebrow">HÁN TỰ · TẤT CẢ GIÁO TRÌNH</p><h2><HanziText text={characterQuery} /> <span>Xem bộ thủ và thứ tự nét</span></h2></div><button className="primary-button" type="button" onClick={() => onOpenCharacter(characterQuery)}>Mở chi tiết chữ <ArrowRight size={15} /></button></section>}
        {resultCounts[filter] === 0 && !isLoadingVocabulary && <section className="panel search-empty-state"><Search size={22} /><h2>Chưa tìm thấy nội dung phù hợp</h2><p>Thử chữ Hán, pinyin không dấu hoặc một từ tiếng Việt ngắn hơn.</p></section>}

        {visibleWords && vocabularyResults.length > 0 && <section className="search-result-section"><div className="search-section-heading"><h2>Từ vựng trong bài học</h2><span>{vocabularyResults.length}</span></div><div className="catalog-result-grid">
          {vocabularyResults.slice(0, 30).map(({ lesson, word }) => <button className="catalog-result-card vocabulary-result-card" type="button" key={word.id} onClick={() => { saveRecent(query); onOpenLesson(lesson.number); }}>
            <div className="catalog-result-main"><span className="hanzi catalog-result-hanzi" lang="zh-Hans">{word.hanzi}</span><span className="catalog-result-pinyin">{word.pinyin}</span></div><p className="catalog-result-meaning">{word.meaning}<small>{word.partOfSpeech}</small></p>{lookupExamplesFor(word).map((example, index) => <div className="catalog-result-example" key={`${word.id}-example-${index}`}><small className="catalog-example-type">{vocabularyExampleLabel(example, index, lookupExamplesFor(word).length)}</small><span className="hanzi" lang="zh-Hans">{example.hanzi}</span>{example.pinyin && <small>{example.pinyin}</small>}{example.meaning && <small>{example.meaning}</small>}</div>)}<span className="catalog-result-source">{bookVolumeLabel(lessonBookId(lesson))} · Bài {lessonBookNumber(lesson)} · {lesson.topic}{workbookSourcesFor(word).length > 0 && ` · Excel ${workbookSourcesFor(word).join(", ")}`}<ArrowRight size={14} /></span>
          </button>)}
        </div>{vocabularyResults.length > 30 && <p className="search-more-note">Đang hiển thị 30 trong {vocabularyResults.length} từ. Hãy thu hẹp từ khóa để xem nhanh hơn.</p>}</section>}

        {visibleWords && hskVocabularyResults.length > 0 && <section className="search-result-section"><div className="search-section-heading"><h2>Từ vựng HSK 3.0 · Cấp 1</h2><span>{hskVocabularyResults.length}</span></div><div className="catalog-result-grid">
          {hskVocabularyResults.slice(0, 30).map((word) => <button className="catalog-result-card vocabulary-result-card" type="button" key={word.id} onClick={() => { saveRecent(query); onOpenHskReview(word.id); }}>
            <div className="catalog-result-main"><span className="hanzi catalog-result-hanzi" lang="zh-Hans">{word.hanzi}</span><span className="catalog-result-pinyin">{word.pinyin}</span></div><p className="catalog-result-meaning">{word.meaning}<small>{word.partOfSpeech}</small></p>{lookupExamplesFor(word).map((example, index) => <div className="catalog-result-example" key={`${word.id}-example-${index}`}><span className="hanzi" lang="zh-Hans">{example.hanzi}</span>{example.pinyin && <small>{example.pinyin}</small>}{example.meaning && <small>{example.meaning}</small>}</div>)}<span className="catalog-result-source">Đề cương HSK 3.0 · Cấp 1 · {word.id.slice(-3)} / 300{workbookSourcesFor(word).length > 0 && ` · Excel ${workbookSourcesFor(word).join(", ")}`}<ArrowRight size={14} /></span>
          </button>)}
        </div>{hskVocabularyResults.length > 30 && <p className="search-more-note">Đang hiển thị 30 trong {hskVocabularyResults.length} từ HSK cấp 1. Hãy thu hẹp từ khóa để xem nhanh hơn.</p>}</section>}

        {visibleWords && workbookVocabularyResults.length > 0 && <section className="search-result-section"><div className="search-section-heading"><h2>Kho từ vựng Excel · HSK 1–6+</h2><span>{workbookVocabularyResults.length}</span></div><div className="catalog-result-grid">
          {workbookVocabularyResults.slice(0, 30).map((word) => <article className="catalog-result-card workbook-vocabulary-card" key={word.id}>
            <div className="catalog-result-main"><span className="hanzi catalog-result-hanzi" lang="zh-Hans">{word.hanzi}</span><span className="catalog-result-pinyin">{word.pinyin}</span></div><p className="catalog-result-meaning">{word.meaning}{word.hanviet && <small>Hán Việt: {word.hanviet}</small>}</p>{word.englishMeaning && <p className="workbook-english-meaning">{word.englishMeaning}</p>}{vocabularyExamples(word).slice(0, 2).map((example, index) => <div className="catalog-result-example" key={`${word.id}-example-${index}`}><span className="hanzi" lang="zh-Hans">{example.hanzi}</span>{example.pinyin && <small>{example.pinyin}</small>}{example.meaning && <small>{example.meaning}</small>}</div>)}<span className="catalog-result-source">File Excel · {(word.sourceLevels ?? []).join(", ") || "HSK"}</span>
          </article>)}
        </div>{workbookVocabularyResults.length > 30 && <p className="search-more-note">Đang hiển thị 30 trong {workbookVocabularyResults.length} từ; hãy thu hẹp từ khóa để xem nhanh hơn.</p>}</section>}

        {visibleWords && standardVocabularyResults.length > 0 && <section className="search-result-section"><div className="search-section-heading"><h2>Giáo trình chuẩn HSK · Từ vựng theo cấp</h2><span>{standardVocabularyResults.length}</span></div><div className="catalog-result-grid">
          {standardVocabularyResults.slice(0, 30).map((word) => <article className="catalog-result-card workbook-vocabulary-card" key={word.id}>
            <div className="catalog-result-main"><span className="hanzi catalog-result-hanzi" lang="zh-Hans">{word.hanzi}</span><span className="catalog-result-pinyin">{word.pinyin}</span></div><p className="catalog-result-meaning">{word.meaning}{word.hanviet && <small>Hán Việt: {word.hanviet}</small>}</p>{lookupExamplesFor(word).map((example, index) => <div className="catalog-result-example" key={`${word.id}-example-${index}`}><small className="catalog-example-type">{vocabularyExampleLabel(example, index, lookupExamplesFor(word).length)}</small><span className="hanzi" lang="zh-Hans">{example.hanzi}</span>{example.pinyin && <small>{example.pinyin}</small>}{example.meaning && <small>{example.meaning}</small>}</div>)}<span className="catalog-result-source">Danh sách Excel · {(word.sourceLevels ?? []).join(", ")} · Giáo trình chuẩn HSK</span>
          </article>)}
        </div>{standardVocabularyResults.length > 30 && <p className="search-more-note">Đang hiển thị 30 trong {standardVocabularyResults.length} từ; hãy thu hẹp từ khóa để xem nhanh hơn.</p>}</section>}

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
      <PageHeading eyebrow="CÔNG CỤ HỌC TẬP · HANYU NIN" title="Học có nhịp, ôn có trọng tâm." description="Các tiện ích cho việc tra cứu, luyện tập và giữ an toàn tiến độ học của bạn." />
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
    [lesson.title, lesson.topic, ...lesson.grammar.flatMap((point) => [point.title, point.pattern, point.explanation, point.example, point.examplePinyin, point.exampleMeaning]), ...(lesson.bookNotes ?? []).flatMap((note) => [note.title, note.explanation, note.example ?? "", note.examplePinyin ?? "", note.exampleMeaning ?? ""])]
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
      <PageHeading eyebrow="THƯ VIỆN · CÁC GIÁO TRÌNH" title="Ngữ pháp theo bài" description="Ôn điểm ngữ pháp, ghi chú cách dùng từ trong sách và các mẫu luyện thêm theo từng bài." />
      <div className="grammar-library-layout">
        <section className="panel grammar-lesson-picker" aria-label="Chọn bài ngữ pháp">
          <label htmlFor="grammar-search">Tìm bài hoặc mẫu ngữ pháp</label>
          <input id="grammar-search" className="grammar-search" type="search" value={search} onChange={(event) => updateSearch(event.target.value)} placeholder="Ví dụ: câu hỏi với 吗" />
          <div className="grammar-lesson-options">
            {filteredLessons.map((lesson) => (
              <button className={classNames("grammar-lesson-option", selectedLesson.number === lesson.number && "selected")} type="button" key={lesson.id} onClick={() => onSelectLesson(lesson.number)} aria-pressed={selectedLesson.number === lesson.number}>
                <span className="grammar-lesson-number">{String(lessonBookNumber(lesson)).padStart(2, "0")}</span>
                <span className="grammar-lesson-copy"><strong>{lesson.title}</strong><small>{bookVolumeLabel(lessonBookId(lesson))} · {lesson.grammar.length} điểm ngữ pháp{lesson.theoryPageRange ? ` · trang in ${lesson.theoryPageRange}` : " · chưa gắn trang nguồn"}{lesson.bookNotes?.length ? ` · ${lesson.bookNotes.length} ghi chú sách` : ""}</small></span>
                <ChevronRight size={16} />
              </button>
            ))}
            {!filteredLessons.length && <p className="grammar-no-results">Không tìm thấy bài hoặc mẫu ngữ pháp phù hợp.</p>}
          </div>
        </section>

        <section className="panel grammar-detail-panel" aria-live="polite">
          <div className="grammar-detail-heading"><p className="eyebrow">{bookFamilyLabel(lessonBookId(selectedLesson)).toLocaleUpperCase("vi")} · {bookTitle(lessonBookId(selectedLesson)).toLocaleUpperCase("vi")} · BÀI {lessonBookNumber(selectedLesson)} · {selectedLesson.topic}</p><h2>{selectedLesson.title}</h2><span>{selectedLesson.grammar.length} điểm ngữ pháp{selectedLesson.theoryPageRange ? ` · trang in ${selectedLesson.theoryPageRange}` : " · chưa gắn trang nguồn"}{selectedLesson.bookNotes?.length ? ` · ${selectedLesson.bookNotes.length} ghi chú sách` : ""}</span></div>
          {selectedLesson.bookNotes?.length ? <section className="book-notes-list" aria-label="Ghi chú từ sách"><h3>Ghi chú cách dùng trong sách</h3>{selectedLesson.bookNotes.map((note, index) => <article className="book-note-card" key={`${selectedLesson.id}-note-${index}`}><div className="grammar-review-title"><span>{String(index + 1).padStart(2, "0")}</span><h3>{note.title}</h3></div><span className="book-note-kind">{note.kind === "word-usage" ? "CÁCH DÙNG TỪ" : note.kind === "collocation" ? "KẾT HỢP TỪ" : "PHÂN BIỆT TỪ"}</span><p>{note.explanation}</p>{note.example && <div className="grammar-review-example"><span className="grammar-review-label">VÍ DỤ LUYỆN</span><span className="hanzi" lang="zh-Hans">{note.example}</span>{note.examplePinyin && <span className="grammar-review-pinyin">{note.examplePinyin}</span>}{note.exampleMeaning && <span>{note.exampleMeaning}</span>}</div>}{note.printedPage && <small>Trang in {note.printedPage}</small>}</article>)}</section> : null}
          <div className="grammar-review-list">
            {selectedLesson.grammar.map((point, index) => (
              <article className="grammar-review-point" key={`${selectedLesson.id}-${point.title}`}>
                <div className="grammar-review-title"><span>{String(index + 1).padStart(2, "0")}</span><h3>{point.title}</h3></div>
                {point.sourceKind && <span className="grammar-source-label">{grammarSourceLabel(point)}</span>}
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
  lookupVocabulary,
  allowWordLookup,
  savedWordIds,
  onOpenCharacter,
  onTogglePinyin,
  onToggleMeaning,
  onAnswer,
  onSpeak,
  onReview,
  onOpenGrammar,
  onSpeakDialogue,
  onSaveFlashcard,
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
  lookupVocabulary: VocabularyItem[];
  allowWordLookup: boolean;
  savedWordIds: string[];
  onOpenCharacter: (character: string) => void;
  onTogglePinyin: () => void;
  onToggleMeaning: () => void;
  onAnswer: (questionId: string, choice: string) => void;
  onSpeak: (text: string) => void;
  onReview: () => void;
  onOpenGrammar: () => void;
  onSpeakDialogue: (lines: string[]) => void;
  onSaveFlashcard: (wordId: string) => void;
  onStepChange: (step: LessonStep) => void;
}) {
  const [exerciseDrafts, setExerciseDrafts] = useState<Record<string, string>>({});
  const [selectedLookupWordId, setSelectedLookupWordId] = useState("");
  const [selectedLookupLineIndex, setSelectedLookupLineIndex] = useState<number | null>(null);
  useEffect(() => {
    setSelectedLookupWordId("");
    setSelectedLookupLineIndex(null);
  }, [lesson.id]);
  const selectedLookupWord = lesson.vocabulary.find((word) => word.id === selectedLookupWordId)
    ?? lookupVocabulary.find((word) => word.id === selectedLookupWordId);
  const correctQuestionCount = lesson.questions.filter((question) => isQuizAnswerCorrect(question, answers[question.id])).length;
  const currentStepIndex = lessonSteps.findIndex((item) => item.id === step);
  const currentStep = lessonSteps[currentStepIndex] ?? lessonSteps[0];
  const previousStep = lessonSteps[currentStepIndex - 1];
  const nextStep = lessonSteps[currentStepIndex + 1];

  const coreVocabulary = lesson.vocabulary.filter((word) => word.sourceKind !== "syllabus-supplement");
  const supplementalVocabulary = lesson.vocabulary.filter((word) => word.sourceKind === "syllabus-supplement");
  const syllabusLevel = lessonBookId(lesson).startsWith("standard-hsk-") ? lessonBookId(lesson).slice(-1) : "";
  const isStandardHsk5 = lessonBookId(lesson) === "standard-hsk-5";
  const renderVocabularyCards = (words: typeof lesson.vocabulary, offset = 0) => (
    <div className="vocabulary-grid">
      {words.map((word, index) => (
        <article className="word-card" key={word.id}>
          <div className={"word-number word-color-" + ((index + offset) % 4)}>{String(index + offset + 1).padStart(2, "0")}</div>
          <div className="word-main"><HanziText text={word.hanzi} className="word-hanzi" onOpenCharacter={onOpenCharacter} /><span className="word-reading">{word.pinyin}</span></div>
          <p className="word-meaning">{word.meaning}</p><span className="part-of-speech">{word.partOfSpeech}</span>{word.sourcePdfPage && <small className="vocabulary-source-page">Sách HSK 5 · PDF tr. {word.sourcePdfPage}</small>}
          {vocabularyExamples(word).length > 0 && <div className="word-example">{vocabularyExamples(word).map((example, exampleIndex) => <div className="word-example-item" key={`${word.id}-example-${exampleIndex}`}><span className="word-example-label">{vocabularyExampleLabel(example, exampleIndex, vocabularyExamples(word).length)}</span><p className="hanzi word-example-hanzi" lang="zh-Hans">{example.hanzi}</p>{example.pinyin && <p className="word-example-pinyin">{example.pinyin}</p>}{example.meaning && <p className="word-example-meaning">{example.meaning}</p>}</div>)}</div>}
        </article>
      ))}
    </div>
  );

  const vocabularyContent = (
    <>
      <div className="section-heading lesson-step-heading"><div><p className="eyebrow">BƯỚC 1 · TỪ VỰNG</p><h2>{lessonBookId(lesson) === "standard-hsk-6" ? `${coreVocabulary.length} từ trong bài` : `${coreVocabulary.length} từ trọng tâm`}</h2><p>{lesson.theoryPageRange ? `Nguồn sách · trang in ${lesson.theoryPageRange}. ` : "Chưa gắn trang nguồn sách. "}Học nghĩa và câu ví dụ, rồi đánh dấu từ cần ôn.</p></div><button className="inline-link" type="button" onClick={onReview}>Ôn bằng flashcard <ArrowRight size={15} /></button></div>
      {renderVocabularyCards(coreVocabulary)}
      {supplementalVocabulary.length > 0 && <details className="supplementary-vocabulary"><summary>Từ bổ sung theo danh sách HSK {syllabusLevel} ({supplementalVocabulary.length})</summary><p>Nhóm ôn thêm cho danh sách cấp độ; các từ này không được xác định là từ mới của bài tương ứng.</p>{renderVocabularyCards(supplementalVocabulary, coreVocabulary.length)}</details>}
    </>
  );

  const grammarContent = (
    <>
      <div className="section-heading lesson-step-heading"><div><p className="eyebrow">BƯỚC 2 · NGỮ PHÁP</p><h2>{isStandardHsk5 ? "Ghi chú sách & mẫu luyện thêm" : "Điểm ngữ pháp của bài"}</h2><p>{isStandardHsk5 ? "Ghi chú dùng từ được đối chiếu theo trang sách; cấu trúc dưới đây là phần luyện thêm do app biên soạn." : "Đọc mẫu câu, cách dùng và ví dụ trước khi luyện đọc."}</p></div><button className="inline-link" type="button" onClick={onOpenGrammar}>Mở thư viện <ArrowRight size={15} /></button></div>
      {lesson.grammar.length ? lesson.grammar.map((point, index) => (
        <article className="lesson-grammar-card" key={point.title}>
          <div className="grammar-review-title"><span>{String(index + 1).padStart(2, "0")}</span><h3>{point.title}</h3></div>
          {point.sourceKind && <span className="grammar-source-label">{grammarSourceLabel(point)}</span>}
          <div className="grammar-pattern"><span className="hanzi" lang="zh-Hans">{point.pattern}</span><span className="pattern-translation">Mẫu câu</span></div>
          <p className="grammar-explanation">{point.explanation}</p>
          <div className="example-line"><span className="hanzi" lang="zh-Hans">{point.example}</span><span>{point.examplePinyin}</span><span>{point.exampleMeaning}</span></div>
        </article>
      )) : <p className="empty-step-note">Bài này chưa có điểm ngữ pháp được nhập.</p>}
      {lesson.bookNotes?.length ? <section className="lesson-book-notes"><div className="section-heading"><div><p className="eyebrow">GHI CHÚ TRONG SÁCH</p><h3>Cách dùng từ và phân biệt từ</h3></div></div>{lesson.bookNotes.map((note, index) => <article className="lesson-grammar-card book-note-card" key={`${lesson.id}-book-note-${index}`}><div className="grammar-review-title"><span>{String(index + 1).padStart(2, "0")}</span><h3>{note.title}</h3></div><span className="book-note-kind">{note.kind === "word-usage" ? "CÁCH DÙNG TỪ" : note.kind === "collocation" ? "KẾT HỢP TỪ" : "PHÂN BIỆT TỪ"}</span><p className="grammar-explanation">{note.explanation}</p>{note.example && <div className="example-line"><span className="hanzi" lang="zh-Hans">{note.example}</span>{note.examplePinyin && <span>{note.examplePinyin}</span>}{note.exampleMeaning && <span>{note.exampleMeaning}</span>}</div>}{note.printedPage && <small>Nguồn: trang in {note.printedPage}</small>}</article>)}</section> : null}
    </>
  );

  const readingContent = (
    <>
      <div className="section-heading lesson-step-heading"><div><p className="eyebrow">BƯỚC 3 · BÀI KHÓA</p><h2>{lesson.titleChinese}</h2><p>Đọc hội thoại luyện tập theo chủ đề bài học, nghe từng câu và xem nghĩa khi cần.</p></div><div className="reading-header-actions"><span className="dialogue-badge">{lesson.dialogue.length} câu</span><button className="secondary-button dialogue-play-all" type="button" onClick={() => onSpeakDialogue(lesson.dialogue.map((line) => line.hanzi))}><Volume2 size={16} />Nghe toàn bài</button></div></div>
      <figure className="reading-illustration">
        {illustration ? <img src={illustration} alt={`Minh hoạ bài ${lessonBookNumber(lesson)}: ${lesson.topic}`} loading="lazy" /> : <div className="reading-image-fallback"><BookOpenText size={28} /><span>Minh hoạ bài đọc</span></div>}
        <figcaption>{lessonBookId(lesson).startsWith("hsk-course-") ? "Minh hoạ AI theo nội dung bài khóa" : lessonBookId(lesson).startsWith("standard-hsk-") ? "Hội thoại luyện đọc biên soạn theo bài · đối chiếu sách chuẩn HSK" : "Minh hoạ từ giáo trình Emotional Chinese"} · {bookTitle(lessonBookId(lesson))} · Bài {lessonBookNumber(lesson)}{lesson.theoryPageRange ? ` · trang in ${lesson.theoryPageRange}` : ""}</figcaption>
      </figure>
      <div className="reading-controls"><span className="reading-controls-label">Hiển thị</span><button className={classNames("toggle-chip", showPinyin && "selected")} type="button" aria-pressed={showPinyin} onClick={onTogglePinyin}>Pinyin</button><button className={classNames("toggle-chip", showMeaning && "selected")} type="button" aria-pressed={showMeaning} onClick={onToggleMeaning}>Nghĩa Việt</button></div>
      <div className="dialogue-list reading-dialogue-list">
        {lesson.dialogue.map((line, index) => (
          <div className="dialogue-row" key={line.speaker + "-" + index}>
            <span className={classNames("speaker", "speaker-" + line.speaker.toLowerCase())}>{line.speaker}</span>
            <div className="dialogue-text">
              <p className="hanzi dialogue-hanzi" lang="zh-Hans">{allowWordLookup
                  ? segmentDialogueWords(line.hanzi, lesson.vocabulary, lookupVocabulary).map((token, tokenIndex) => token.word
                  ? <button className="reading-word-token" type="button" key={`${line.speaker}-${index}-word-${tokenIndex}`} aria-label={`Tra từ ${token.word.hanzi}, ${token.word.pinyin}, ${token.word.meaning}`} onClick={() => { setSelectedLookupWordId(token.word!.id); setSelectedLookupLineIndex(index); }}>{token.text}</button>
                  : <span key={`${line.speaker}-${index}-text-${tokenIndex}`}>{token.text}</span>)
                : line.hanzi}</p>
              {showPinyin && <p className="pinyin">{line.pinyin}</p>}{showMeaning && <p className="translation">{line.meaning}</p>}
              {selectedLookupWord && allowWordLookup && selectedLookupLineIndex === index && <article className="inline-word-lookup" aria-live="polite">
                <div className="inline-word-lookup-heading"><div><HanziText text={selectedLookupWord.hanzi} onOpenCharacter={onOpenCharacter} /><span className="pinyin">{selectedLookupWord.pinyin}</span></div><IconButton label="Đóng tra từ" className="lookup-close-button" onClick={() => { setSelectedLookupWordId(""); setSelectedLookupLineIndex(null); }}><X size={16} /></IconButton></div>
                <p className="inline-word-meaning">{selectedLookupWord.meaning}<small>{selectedLookupWord.partOfSpeech}</small></p>
                {vocabularyExamples(selectedLookupWord).slice(0, 2).map((example, exampleIndex) => <div className="inline-word-example" key={`${selectedLookupWord.id}-inline-example-${exampleIndex}`}><span className="hanzi" lang="zh-Hans">{example.hanzi}</span>{example.pinyin && <small>{example.pinyin}</small>}{example.meaning && <span>{example.meaning}</span>}</div>)}
                <div className="inline-word-actions"><button className="secondary-button" type="button" onClick={() => onSpeak(selectedLookupWord.hanzi)}><Volume2 size={15} />Nghe</button><button className="primary-button" type="button" disabled={savedWordIds.includes(selectedLookupWord.id)} onClick={() => onSaveFlashcard(selectedLookupWord.id)}>{savedWordIds.includes(selectedLookupWord.id) ? <><Check size={15} />Đã lưu</> : <><Layers3 size={15} />Lưu flashcard</>}</button></div>
              </article>}
            </div>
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
      <p className="exercise-intro">{lesson.workbookPageRange ? `Đối chiếu Sách bài tập · trang ${lesson.workbookPageRange}. ` : "Chưa gắn trang Sách bài tập cho bài này. "}Câu tương tác trong app được biên soạn theo mục tiêu bài.</p>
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
      <PageHeading eyebrow={`${bookFamilyLabel(lessonBookId(lesson)).toLocaleUpperCase("vi")} · ${bookTitle(lessonBookId(lesson)).toLocaleUpperCase("vi")} · BÀI ${lessonBookNumber(lesson)}`} title={lesson.title} description={lesson.topic} />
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
  words,
  courseWide,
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
  onRestart,
  onOpenHskReview,
  onOpenCharacter
}: {
  lesson: LessonContent;
  words: VocabularyItem[];
  courseWide: boolean;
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
  onOpenHskReview: () => void;
  onOpenCharacter: (character: string) => void;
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
      <PageHeading eyebrow={courseWide ? "FLASHCARD · TẤT CẢ GIÁO TRÌNH" : `ÔN TẬP · ${bookFamilyLabel(lessonBookId(lesson)).toLocaleUpperCase("vi")} · ${bookTitle(lessonBookId(lesson)).toLocaleUpperCase("vi")} · BÀI ${lessonBookNumber(lesson)}`} title={courseWide ? "Ôn từ đã lưu." : "Nhớ được bao nhiêu?"} description={courseWide ? "Ôn những từ đã lưu từ các bài khóa; lịch nhắc tự cập nhật theo câu trả lời của bạn." : `Flashcard từ vựng: ${lesson.title}.`} />
      {!courseWide && <div className="review-deck-switch"><button className="secondary-button" type="button" onClick={onOpenHskReview}><Layers3 size={16} />Mở bộ 300 từ HSK 3.0 cấp 1<ArrowRight size={15} /></button></div>}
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
                    {vocabularyExamples(word).map((example, index) => <span className="flashcard-example" key={`${word.id}-example-${index}`}>
                      <small>{vocabularyExampleLabel(example, index, vocabularyExamples(word).length)}</small>
                      <span className="hanzi flashcard-example-hanzi" lang="zh-Hans">{example.hanzi}</span>
                      {example.pinyin && <span className="flashcard-example-pinyin">{example.pinyin}</span>}
                      {example.meaning && <span className="flashcard-example-meaning">{example.meaning}</span>}
                    </span>)}
                  </span>
                ) : <span className="tap-hint">Chạm để xem nghĩa</span>}
              </button>
              {voiceMessage && <p className="voice-message center-message" role="status">{voiceMessage}</p>}
              <div className="flashcard-actions">
                <button className="secondary-button" type="button" onClick={onHard}><RotateCcw size={16} />Cần ôn thêm</button>
                <IconButton label="Nghe cách đọc" onClick={() => onSpeak(word.hanzi)}><Volume2 size={18} /></IconButton>
                <button className="primary-button" type="button" onClick={onKnown}><Check size={16} />Đã nhớ</button>
              </div>
              <div className="flashcard-character-explore"><span>Tra từng chữ</span><HanziText text={word.hanzi} onOpenCharacter={onOpenCharacter} /></div>
            </>
          ) : (
            <div className="empty-review"><span className="empty-review-icon"><Check size={22} /></span><h2>{emptyTitle[mode]}</h2><p>{courseWide ? mode === "due" ? "Hiện chưa có thẻ nào đến hạn. Thẻ mới sẽ xuất hiện sau khi bạn lưu từ trong bài khóa." : "Đổi nhóm từ ở trên để xem bộ thẻ khác." : "Đổi nhóm từ ở trên để tiếp tục ôn hoặc xem lại toàn bộ bộ từ của bài này."}</p>{!courseWide && <button className="secondary-button" type="button" onClick={onRestart}><RotateCcw size={15} />Xem lại toàn bộ {words.length} từ</button>}</div>
          )}
        </section>
        <aside className="review-side-column">
          <section className="panel review-stat-card">
            <p className="eyebrow">{courseWide ? "FLASHCARD · TẤT CẢ GIÁO TRÌNH" : `${bookFamilyLabel(lessonBookId(lesson)).toLocaleUpperCase("vi")} · ${bookTitle(lessonBookId(lesson))} · BÀI ${lessonBookNumber(lesson)}`}</p>
            <h2>{courseWide ? "Bộ thẻ đã lưu" : "Từ vựng của bạn"}</h2>
            <div className="review-stat-row"><span>Đã nhớ</span><strong>{knownCount}<small> / {courseWide ? modeCounts.all + " thẻ lưu" : words.length}</small></strong></div>
            <div className="review-stat-row"><span>{courseWide ? "Đến hạn" : "Cần ôn"}</span><strong className="hard-count">{courseWide ? modeCounts.due : hardCount}<small>{courseWide ? " thẻ" : " từ"}</small></strong></div>
            <div className="progress-track"><span style={{ width: Math.min(knownCount / Math.max(courseWide ? modeCounts.all : words.length, 1) * 100, 100) + "%" }} /></div>
            <p className="review-mode-label">Đang ôn: {modeOptions.find((option) => option.id === mode)?.label.toLowerCase()}</p>
          </section>
          <section className="review-tip"><span className="tip-icon">✳</span><p className="eyebrow">GỢI Ý</p><h2>Hãy đọc thành tiếng.</h2><p>Nói pinyin trước khi lật thẻ để luyện nhớ âm và dấu thanh.</p></section>
        </aside>
      </div>
    </>
  );
}

function HskLevel1FlashcardPage({ words, initialWordId, mode, knownWordIds, hardWordIds, onMarkWord, onSpeak, onChangeMode, onOpenLessonFlashcards }: {
  words: VocabularyItem[];
  initialWordId: string;
  mode: ReviewMode;
  knownWordIds: string[];
  hardWordIds: string[];
  onMarkWord: (wordId: string, kind: "known" | "hard") => void;
  onSpeak: (text: string) => void;
  onChangeMode: (mode: ReviewMode) => void;
  onOpenLessonFlashcards: () => void;
}) {
  const [seenWordIds, setSeenWordIds] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const startIndex = initialWordId ? words.findIndex((item) => item.id === initialWordId) : -1;
    setSeenWordIds(startIndex > 0 ? words.slice(0, startIndex).map((item) => item.id) : []);
    setRevealed(false);
  }, [initialWordId, mode, words]);

  const modeWords: Record<ReviewMode, VocabularyItem[]> = {
    due: words.filter((word) => !knownWordIds.includes(word.id)),
    new: words.filter((word) => !knownWordIds.includes(word.id) && !hardWordIds.includes(word.id)),
    hard: words.filter((word) => hardWordIds.includes(word.id)),
    all: words
  };
  const modeCounts: Record<ReviewMode, number> = {
    due: modeWords.due.length,
    new: modeWords.new.length,
    hard: modeWords.hard.length,
    all: words.length
  };
  const queue = modeWords[mode].filter((word) => !seenWordIds.includes(word.id));
  const word = queue[0];
  const seenCount = modeWords[mode].length - queue.length;
  const modeOptions: Array<{ id: ReviewMode; label: string }> = [
    { id: "due", label: "Cần ôn" },
    { id: "new", label: "Từ mới" },
    { id: "hard", label: "Từ khó" },
    { id: "all", label: "Tất cả" }
  ];

  function mark(kind: "known" | "hard") {
    if (!word) return;
    onMarkWord(word.id, kind);
    setSeenWordIds((current) => current.includes(word.id) ? current : [...current, word.id]);
    setRevealed(false);
  }

  const examples = word ? vocabularyExamples(word) : [];
  const knownCount = words.filter((item) => knownWordIds.includes(item.id)).length;
  const hardCount = words.filter((item) => hardWordIds.includes(item.id)).length;

  return (
    <>
      <PageHeading eyebrow="FLASHCARD · HSK 3.0 · CẤP 1" title="Ghi nhớ 300 từ nền tảng." description="Từ vựng được lọc theo danh sách cấp 1 trong đề cương HSK 3.0; đánh dấu từ đã nhớ hoặc cần ôn." />
      <div className="review-deck-switch"><button className="secondary-button" type="button" onClick={onOpenLessonFlashcards}><Layers3 size={16} />Quay lại flashcard theo bài học<ArrowRight size={15} /></button></div>
      <div className="review-layout">
        <section className="panel flashcard-panel">
          <div className="flashcard-top"><span className="eyebrow">HSK 3.0 · CẤP 1</span><span className="card-counter">{word ? seenCount + 1 : modeCounts[mode]} / {modeCounts[mode]}</span></div>
          <div className="review-mode-switch" role="group" aria-label="Chọn nhóm từ HSK để ôn">
            {modeOptions.map((option) => <button className={classNames("review-mode-button", mode === option.id && "selected")} type="button" key={option.id} aria-pressed={mode === option.id} onClick={() => onChangeMode(option.id)}>{option.label}<span>{modeCounts[option.id]}</span></button>)}
          </div>
          {word ? (
            <>
              <button className="flashcard" type="button" onClick={() => setRevealed((current) => !current)} aria-label={revealed ? "Ẩn nghĩa của từ" : "Lật thẻ để xem nghĩa"}>
                <span className="flashcard-dots"><i /><i /><i /></span>
                <span className="hanzi flashcard-hanzi" lang="zh-Hans">{word.hanzi}</span>
                {revealed ? <span className="flashcard-answer">
                  <span className="pinyin">{word.pinyin}</span>
                  <strong>{word.meaning}</strong>
                  <small>{word.partOfSpeech}</small>
                  {examples.map((example, index) => <span className="flashcard-example" key={`${word.id}-example-${index}`}>
                    <small>{vocabularyExampleLabel(example, index, examples.length)}</small>
                    <span className="hanzi flashcard-example-hanzi" lang="zh-Hans">{example.hanzi}</span>
                    {example.pinyin && <span className="flashcard-example-pinyin">{example.pinyin}</span>}
                    {example.meaning && <span className="flashcard-example-meaning">{example.meaning}</span>}
                  </span>)}
                </span> : <span className="tap-hint">Chạm để xem nghĩa</span>}
              </button>
              <div className="flashcard-actions">
                <button className="secondary-button" type="button" onClick={() => mark("hard")}><RotateCcw size={16} />Cần ôn thêm</button>
                <IconButton label="Nghe cách đọc" onClick={() => onSpeak(word.hanzi)}><Volume2 size={18} /></IconButton>
                <button className="primary-button" type="button" onClick={() => mark("known")}><Check size={16} />Đã nhớ</button>
              </div>
            </>
          ) : (
            <div className="empty-review"><span className="empty-review-icon"><Check size={22} /></span><h2>{mode === "hard" && modeCounts.hard === 0 ? "Chưa có từ khó nào." : "Đã xem hết nhóm từ này!"}</h2><p>Chọn nhóm khác để tiếp tục ôn danh sách HSK 3.0 cấp 1.</p><button className="secondary-button" type="button" onClick={() => onChangeMode("all")}><RotateCcw size={15} />Xem lại toàn bộ {words.length} từ</button></div>
          )}
        </section>
        <aside className="review-side-column">
          <section className="panel review-stat-card"><p className="eyebrow">ĐỀ CƯƠNG HSK 3.0 · CẤP 1</p><h2>Tiến độ bộ từ</h2><div className="review-stat-row"><span>Đã nhớ</span><strong>{knownCount}<small> / {words.length}</small></strong></div><div className="review-stat-row"><span>Cần ôn</span><strong className="hard-count">{hardCount}<small> từ</small></strong></div><div className="progress-track"><span style={{ width: Math.min(knownCount / words.length * 100, 100) + "%" }} /></div><p className="review-mode-label">Đang ôn: {modeOptions.find((option) => option.id === mode)?.label.toLowerCase()}</p></section>
          <section className="review-tip"><span className="tip-icon">✳</span><p className="eyebrow">GỢI Ý</p><h2>Đọc cả từ và câu mẫu.</h2><p>Hãy thử nhớ pinyin trước khi lật thẻ, rồi đọc câu ví dụ thành tiếng.</p></section>
        </aside>
      </div>
    </>
  );
}
