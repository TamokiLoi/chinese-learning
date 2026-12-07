import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowRight,
  AudioLines,
  BookOpenText,
  Check,
  ChevronRight,
  CircleHelp,
  Flame,
  Headphones,
  House,
  Layers3,
  RotateCcw,
  Volume2
} from "lucide-react";
import { lessonContent, lessons, tones, type LessonContent, type VocabularyItem } from "./data";

type Page = "home" | "lesson" | "pronunciation" | "review";

type Progress = {
  completedLessonIds: string[];
  knownWordIds: string[];
  hardWordIds: string[];
  answersByLesson: Record<string, Record<string, string>>;
};

const STORAGE_KEY = "chinese-learning.v1";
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
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      knownWordIds: Array.isArray(parsed.knownWordIds) ? parsed.knownWordIds : [],
      hardWordIds: Array.isArray(parsed.hardWordIds) ? parsed.hardWordIds : [],
      answersByLesson: parsed.answersByLesson && typeof parsed.answersByLesson === "object" && !Array.isArray(parsed.answersByLesson)
        ? parsed.answersByLesson as Record<string, Record<string, string>>
        : {}
    };
  } catch {
    return emptyProgress;
  }
}

function classNames(...values: Array<string | false>) {
  return values.filter(Boolean).join(" ");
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
    <button className={classNames("nav-item", active && "active")} type="button" aria-current={active ? "page" : undefined} onClick={onClick}>
      {children}<span>{label}</span>
    </button>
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
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [activeLessonNumber, setActiveLessonNumber] = useState(1);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showMeaning, setShowMeaning] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [cardRevealed, setCardRevealed] = useState(false);
  const [reviewAllWords, setReviewAllWords] = useState(false);
  const [sessionSeenWordIds, setSessionSeenWordIds] = useState<string[]>([]);
  const [voiceMessage, setVoiceMessage] = useState("");
  const activeLesson = lessonContent[activeLessonNumber];
  const answers = progress.answersByLesson[activeLesson.id] ?? {};
  const availableLessonNumbers = lessons
    .filter((lesson) => Boolean(lessonContent[lesson.number]))
    .map((lesson) => lesson.number);
  const completedLessonCount = availableLessonNumbers.filter((lessonNumber) =>
    progress.completedLessonIds.includes(lessonContent[lessonNumber].id)
  ).length;
  const nextLessonNumber = availableLessonNumbers.find((lessonNumber) =>
    !progress.completedLessonIds.includes(lessonContent[lessonNumber].id)
  ) ?? availableLessonNumbers[availableLessonNumbers.length - 1] ?? 1;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      return;
    }
  }, [progress]);

  const reviewWords = useMemo(() => {
    if (reviewAllWords) {
      return activeLesson.vocabulary.filter((word) => !sessionSeenWordIds.includes(word.id));
    }
    const notSeenThisSession = activeLesson.vocabulary.filter(
      (word) => !progress.knownWordIds.includes(word.id) && !sessionSeenWordIds.includes(word.id)
    );
    const hard = notSeenThisSession.filter((word) => progress.hardWordIds.includes(word.id));
    const newWords = activeLesson.vocabulary.filter(
      (word) => !progress.knownWordIds.includes(word.id)
        && !sessionSeenWordIds.includes(word.id)
        && !progress.hardWordIds.includes(word.id)
    );
    return [...hard, ...newWords];
  }, [activeLesson.vocabulary, progress.hardWordIds, progress.knownWordIds, reviewAllWords, sessionSeenWordIds]);

  const currentCard = reviewWords[cardIndex % Math.max(reviewWords.length, 1)];
  const sessionSeenCount = activeLesson.vocabulary.filter((word) => sessionSeenWordIds.includes(word.id)).length;
  const reviewSessionTotal = sessionSeenCount + reviewWords.length;
  const lessonCompleted = progress.completedLessonIds.includes(activeLesson.id);

  function changePage(nextPage: Page) {
    setPage(nextPage);
    setVoiceMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openLesson(lessonNumber: number) {
    setActiveLessonNumber(lessonNumber);
    setCardIndex(0);
    setCardRevealed(false);
    setReviewAllWords(false);
    setSessionSeenWordIds([]);
    changePage("lesson");
  }

  function openReview() {
    setReviewAllWords(false);
    setCardIndex(0);
    setCardRevealed(false);
    setSessionSeenWordIds([]);
    changePage("review");
  }

  function announceSpeech(text: string) {
    const started = speakChinese(text);
    setVoiceMessage(
      started
        ? "Đang phát bằng giọng tiếng Trung có sẵn trên thiết bị."
        : "Thiết bị chưa cung cấp giọng tiếng Trung. Bạn vẫn có thể luyện với pinyin."
    );
  }

  function answerQuestion(questionId: string, choice: string) {
    setProgress((current) => {
      const updatedAnswers = {
        ...(current.answersByLesson[activeLesson.id] ?? {}),
        [questionId]: choice
      };
      const completed = activeLesson.questions.every(
        (question) => updatedAnswers[question.id] === question.answer
      );
      return {
        ...current,
        answersByLesson: { ...current.answersByLesson, [activeLesson.id]: updatedAnswers },
        completedLessonIds: completed && !current.completedLessonIds.includes(activeLesson.id)
          ? [...current.completedLessonIds, activeLesson.id]
          : current.completedLessonIds
      };
    });
  }

  function markWord(wordId: string, kind: "known" | "hard") {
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
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" onClick={(event) => { event.preventDefault(); changePage("home"); }}>
          <span className="brand-mark hanzi" lang="zh-Hans">汉</span>
          <span>Chinese Learning<small>Tiếng Trung mỗi ngày</small></span>
        </a>
        <nav className="main-nav" aria-label="Điều hướng chính">
          <NavItem active={page === "home"} label="Trang chủ" onClick={() => changePage("home")}><House /></NavItem>
          <NavItem active={page === "lesson"} label="Bài học" onClick={() => changePage("lesson")}><BookOpenText /></NavItem>
          <NavItem active={page === "pronunciation"} label="Phát âm" onClick={() => changePage("pronunciation")}><AudioLines /></NavItem>
          <NavItem active={page === "review"} label="Ôn tập" onClick={openReview}><RotateCcw /></NavItem>
        </nav>
        <div className="sidebar-bottom">
          <span className="sidebar-kicker">LỘ TRÌNH</span>
          <div className="book-label"><span className="book-dot" />Emotional Chinese · Tập 1</div>
        </div>
      </aside>

      <div className="main-frame">
        <header className="topbar">
          <div className="breadcrumbs"><span>Khóa học</span><ChevronRight size={15} /><strong>Emotional Chinese</strong></div>
          <div className="topbar-meta"><span className="level-pill">SƠ CẤP</span><span className="avatar">安</span></div>
        </header>

        <main className="content">
          {page === "home" && (
            <HomePage
              completedCount={completedLessonCount}
              completedLessonIds={progress.completedLessonIds}
              nextLesson={lessonContent[nextLessonNumber]}
              reviewLessonNumber={activeLessonNumber}
              reviewed={progress.knownWordIds.length}
              difficult={progress.hardWordIds.length}
              onOpenLesson={() => openLesson(nextLessonNumber)}
              onSelectLesson={openLesson}
              onOpenReview={openReview}
              onOpenPronunciation={() => changePage("pronunciation")}
            />
          )}
          {page === "lesson" && (
            <LessonPage
              lesson={activeLesson}
              completed={lessonCompleted}
              answers={answers}
              showPinyin={showPinyin}
              showMeaning={showMeaning}
              voiceMessage={voiceMessage}
              onTogglePinyin={() => setShowPinyin((current) => !current)}
              onToggleMeaning={() => setShowMeaning((current) => !current)}
              onAnswer={answerQuestion}
              onSpeak={announceSpeech}
              onReview={openReview}
            />
          )}
          {page === "pronunciation" && <PronunciationPage onSpeak={announceSpeech} voiceMessage={voiceMessage} />}
          {page === "review" && (
            <ReviewPage
              lesson={activeLesson}
              reviewAllWords={reviewAllWords}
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
              onRestart={() => { setReviewAllWords(true); setSessionSeenWordIds([]); setCardIndex(0); setCardRevealed(false); }}
            />
          )}
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Điều hướng chính">
        <NavItem active={page === "home"} label="Trang chủ" onClick={() => changePage("home")}><House /></NavItem>
        <NavItem active={page === "lesson"} label="Bài học" onClick={() => changePage("lesson")}><BookOpenText /></NavItem>
        <NavItem active={page === "pronunciation"} label="Phát âm" onClick={() => changePage("pronunciation")}><AudioLines /></NavItem>
          <NavItem active={page === "review"} label="Ôn tập" onClick={openReview}><RotateCcw /></NavItem>
      </nav>
    </div>
  );
}

function HomePage({
  completedCount,
  completedLessonIds,
  nextLesson,
  reviewLessonNumber,
  reviewed,
  difficult,
  onOpenLesson,
  onSelectLesson,
  onOpenReview,
  onOpenPronunciation
}: {
  completedCount: number;
  completedLessonIds: string[];
  nextLesson: LessonContent;
  reviewLessonNumber: number;
  reviewed: number;
  difficult: number;
  onOpenLesson: () => void;
  onSelectLesson: (lessonNumber: number) => void;
  onOpenReview: () => void;
  onOpenPronunciation: () => void;
}) {
  return (
    <>
      <PageHeading eyebrow="CHÀO BẠN, AN" title="Mỗi ngày một chút." description="Bắt đầu với những câu tiếng Trung đầu tiên của bạn." />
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
            <div className="welcome-footer"><span>{String(nextLesson.number).padStart(2, "0")} / {lessons.length}</span><div className="welcome-progress"><span style={{ width: `${Math.min(completedCount / lessons.length * 100, 100)}%` }} /></div><span>TẬP 1</span></div>
          </section>

          <section className="panel course-panel">
            <div className="section-heading"><div><p className="eyebrow">LỘ TRÌNH HỌC</p><h2>Emotional Chinese · Tập 1</h2></div><span className="muted-count">{lessons.length} bài</span></div>
            <div className="lesson-list">
              {lessons.map((lesson) => {
                const available = Boolean(lessonContent[lesson.number]);
                const completed = available && completedLessonIds.includes(lessonContent[lesson.number].id);
                return (
                  <button className={classNames("lesson-row", available ? "available" : "locked")} type="button" key={lesson.number} disabled={!available} onClick={() => onSelectLesson(lesson.number)}>
                    <span className={classNames("lesson-index", completed && "done")}>{completed ? <Check size={17} /> : String(lesson.number).padStart(2, "0")}</span>
                    <span className="lesson-copy"><strong>{lesson.title}</strong><small>{lesson.topic}</small></span>
                    <span className={classNames("lesson-status", available && "current")}>{completed ? "Hoàn tất" : available ? "Đang học" : lesson.status}</span>
                    {available && <ChevronRight className="row-arrow" size={17} />}
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="home-side-column">
          <section className="panel stat-panel">
            <div className="section-heading"><div><p className="eyebrow">TIẾN ĐỘ TẬP 1</p><h2>Tiến độ của bạn</h2></div><span className="stat-icon"><Flame size={17} /></span></div>
            <div className="stats-row"><strong>{completedCount}<small>/{lessons.length}</small></strong><span>bài học đã<br />hoàn thành</span><span className="stat-divider" /><strong>{reviewed}<small> từ</small></strong><span>đã đánh dấu<br />đã nhớ</span></div>
            <div className="progress-track"><span style={{ width: `${Math.min(completedCount / lessons.length * 100, 100)}%` }} /></div>
            <div className="progress-caption"><span>Lộ trình Tập 1</span><strong>{completedCount}/{lessons.length} bài</strong></div>
          </section>

          <section className="practice-card">
            <span className="practice-icon"><Headphones size={19} /></span>
            <p className="eyebrow">KHỞI ĐỘNG</p>
            <h2>Làm quen với<br />4 thanh điệu</h2>
            <p>Nghe sự khác nhau của mā, má, mǎ và mà.</p>
            <button className="text-button" type="button" onClick={onOpenPronunciation}>Luyện phát âm <ArrowRight size={16} /></button>
            <span className="practice-hanzi hanzi" aria-hidden="true">声</span>
          </section>

          <section className="panel review-summary">
            <div className="section-heading"><div><p className="eyebrow">GHI NHỚ</p><h2>Ôn tập từ mới</h2></div><Layers3 size={19} className="purple-icon" /></div>
            <p>{difficult ? difficult + " từ đang đánh dấu cần ôn" : `Bắt đầu ôn từ mới trong Bài ${reviewLessonNumber}.`}</p>
            <button className="secondary-button full-button" type="button" onClick={onOpenReview}>Mở flashcard <ArrowRight size={16} /></button>
          </section>
        </aside>
      </div>
    </>
  );
}

function LessonPage({
  lesson,
  completed,
  answers,
  showPinyin,
  showMeaning,
  voiceMessage,
  onTogglePinyin,
  onToggleMeaning,
  onAnswer,
  onSpeak,
  onReview
}: {
  lesson: LessonContent;
  completed: boolean;
  answers: Record<string, string>;
  showPinyin: boolean;
  showMeaning: boolean;
  voiceMessage: string;
  onTogglePinyin: () => void;
  onToggleMeaning: () => void;
  onAnswer: (questionId: string, choice: string) => void;
  onSpeak: (text: string) => void;
  onReview: () => void;
}) {
  return (
    <>
      <PageHeading eyebrow={`EMOTIONAL CHINESE · TẬP 1 · BÀI ${lesson.number}`} title={lesson.title} description={lesson.topic} />
      <div className="lesson-layout">
        <div className="lesson-content-column">
          <section className="panel lesson-section">
            <div className="section-heading"><div><p className="eyebrow">01 · HỘI THOẠI</p><h2>{lesson.titleChinese}</h2></div><span className="dialogue-badge">{lesson.dialogue.length} câu</span></div>
            <div className="toggle-row">
              <button className={classNames("toggle-chip", showPinyin && "selected")} type="button" aria-pressed={showPinyin} onClick={onTogglePinyin}>Pinyin</button>
              <button className={classNames("toggle-chip", showMeaning && "selected")} type="button" aria-pressed={showMeaning} onClick={onToggleMeaning}>Nghĩa Việt</button>
            </div>
            <div className="dialogue-list">
              {lesson.dialogue.map((line, index) => (
                <div className="dialogue-row" key={line.speaker + "-" + index}>
                  <span className={classNames("speaker", "speaker-" + line.speaker.toLowerCase())}>{line.speaker}</span>
                  <div className="dialogue-text"><p className="hanzi dialogue-hanzi" lang="zh-Hans">{line.hanzi}</p>{showPinyin && <p className="pinyin">{line.pinyin}</p>}{showMeaning && <p className="translation">{line.meaning}</p>}</div>
                  <IconButton label={"Nghe câu " + (index + 1)} onClick={() => onSpeak(line.hanzi)}><Volume2 size={18} /></IconButton>
                </div>
              ))}
            </div>
            {voiceMessage && <p className="voice-message" role="status">{voiceMessage}</p>}
          </section>

          <section className="panel lesson-section">
            <div className="section-heading"><div><p className="eyebrow">02 · TỪ VỰNG</p><h2>{lesson.vocabulary.length} từ trong bài</h2></div><button className="inline-link" type="button" onClick={onReview}>Ôn bằng thẻ <ArrowRight size={15} /></button></div>
            <div className="vocabulary-grid">
              {lesson.vocabulary.map((word, index) => (
                <article className="word-card" key={word.id}>
                  <div className={"word-number word-color-" + (index % 4)}>{String(index + 1).padStart(2, "0")}</div>
                  <div className="word-main"><span className="hanzi word-hanzi" lang="zh-Hans">{word.hanzi}</span><span className="word-reading">{word.pinyin}</span></div>
                  <p className="word-meaning">{word.meaning}</p><span className="part-of-speech">{word.partOfSpeech}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="panel lesson-section grammar-section">
            <div className="section-heading"><div><p className="eyebrow">03 · NGỮ PHÁP</p><h2>Điểm ngữ pháp của bài</h2></div><CircleHelp size={19} className="purple-icon" /></div>
            {lesson.grammar.map((point) => (
              <article className="grammar-point" key={point.title}>
                <div className="grammar-pattern"><span className="hanzi" lang="zh-Hans">{point.pattern}</span><span className="pattern-translation">{point.title}</span></div>
                <p className="grammar-explanation">{point.explanation}</p>
                <div className="example-line"><span className="hanzi" lang="zh-Hans">{point.example}</span><span>{point.examplePinyin}</span><span>{point.exampleMeaning}</span></div>
              </article>
            ))}
          </section>
        </div>

        <aside className="lesson-side-column">
          <section className="panel lesson-check">
            <div className="lesson-check-icon"><Check size={18} /></div><p className="eyebrow">MỤC TIÊU BÀI</p><h2>Sau bài này,<br />bạn có thể…</h2>
            <ul>{lesson.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
            <div className="lesson-divider" /><span className="completion-label">{completed ? "Đã hoàn thành bài luyện" : `Bài luyện · ${lesson.questions.length} câu`}</span>
            {completed && <span className="completed-pill"><Check size={14} />Hoàn thành</span>}
          </section>

          <section className="panel exercise-panel">
            <p className="eyebrow">04 · KIỂM TRA NHANH</p><h2>Chọn đáp án đúng</h2>
            {lesson.questions.map((question, questionIndex) => {
              const answer = answers[question.id];
              const correct = answer === question.answer;
              return (
                <div className="quiz-question" key={question.id}>
                  <p className="exercise-question"><small>Câu {questionIndex + 1}</small><span className="hanzi" lang="zh-Hans">{question.prompt}</span><small>{question.pinyin}</small></p>
                  <div className="answer-options">
                    {question.options.map((choice) => {
                      const selected = answer === choice;
                      return <button className={classNames("answer-option", selected && (correct ? "correct" : "incorrect"))} type="button" key={choice} onClick={() => onAnswer(question.id, choice)}><span className="hanzi" lang="zh-Hans">{choice}</span>{selected && (correct ? <Check size={16} /> : <RotateCcw size={15} />)}</button>;
                    })}
                  </div>
                  <p className={classNames("answer-feedback", correct && "success", Boolean(answer && !correct) && "retry")} aria-live="polite">{correct ? question.feedback : answer ? "Chưa đúng. Hãy thử đáp án khác." : "Chọn một đáp án để kiểm tra."}</p>
                </div>
              );
            })}
            <button className="primary-button full-button" type="button" onClick={onReview}>Ôn {lesson.vocabulary.length} từ mới <ArrowRight size={16} /></button>
          </section>
        </aside>
      </div>
    </>
  );
}

function PronunciationPage({ onSpeak, voiceMessage }: { onSpeak: (text: string) => void; voiceMessage: string }) {
  return (
    <>
      <PageHeading eyebrow="NHẬP MÔN · PHÁT ÂM" title="Nghe thanh điệu." description="Cùng một âm tiết có thể mang nghĩa khác nhau khi thay đổi thanh điệu." />
      <div className="pronunciation-layout">
        <section className="panel tone-panel">
          <div className="section-heading"><div><p className="eyebrow">THỬ NGHE</p><h2>Năm thanh điệu</h2></div><span className="tone-helper">Chạm vào thẻ để nghe</span></div>
          <div className="tone-grid">
            {tones.map((tone) => (
              <button className="tone-card" type="button" key={tone.tone} onClick={() => onSpeak(tone.hanzi)}>
                <span className={"tone-contour " + tone.contour}><i /></span>
                <span className="tone-name">{tone.tone}</span><span className="hanzi tone-hanzi" lang="zh-Hans">{tone.hanzi}</span><span className="tone-pinyin">{tone.pinyin}</span><span className="tone-meaning">{tone.meaning}</span>
                <span className="tone-play"><Volume2 size={16} /></span>
              </button>
            ))}
          </div>
          {voiceMessage && <p className="voice-message" role="status">{voiceMessage}</p>}
        </section>
        <section className="panel tone-note">
          <span className="tone-note-icon"><AudioLines size={18} /></span><p className="eyebrow">MẸO NHỚ</p><h2>Nghe đường đi của giọng.</h2>
          <p>Thanh 1 giữ đều. Thanh 2 đi lên. Thanh 3 hạ rồi nhấc lên. Thanh 4 rơi nhanh. Thanh nhẹ đọc ngắn và nhẹ.</p>
          <div className="note-example"><span className="hanzi" lang="zh-Hans">妈 · 麻 · 马 · 骂</span><small>mā · má · mǎ · mà</small></div>
        </section>
      </div>
    </>
  );
}

function ReviewPage({
  lesson,
  reviewAllWords,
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
  onRestart
}: {
  lesson: LessonContent;
  reviewAllWords: boolean;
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
  onRestart: () => void;
}) {
  return (
    <>
      <PageHeading eyebrow={`ÔN TẬP · TẬP 1 · BÀI ${lesson.number}`} title="Nhớ được bao nhiêu?" description={`Flashcard từ vựng: ${lesson.title}.`} />
      <div className="review-layout">
        <section className="panel flashcard-panel">
          <div className="flashcard-top"><span className="eyebrow">FLASHCARD</span><span className="card-counter">{current} / {total}</span></div>
          {word ? (
            <>
              <button className="flashcard" type="button" onClick={onReveal} aria-label={revealed ? "Ẩn nghĩa của từ" : "Lật thẻ để xem nghĩa"}>
                <span className="flashcard-dots"><i /><i /><i /></span>
                <span className="hanzi flashcard-hanzi" lang="zh-Hans">{word.hanzi}</span>
                {revealed ? <span className="flashcard-answer"><span className="pinyin">{word.pinyin}</span><strong>{word.meaning}</strong><small>{word.partOfSpeech}</small></span> : <span className="tap-hint">Chạm để xem nghĩa</span>}
              </button>
              {voiceMessage && <p className="voice-message center-message" role="status">{voiceMessage}</p>}
              <div className="flashcard-actions">
                <button className="secondary-button" type="button" onClick={onHard}><RotateCcw size={16} />Cần ôn thêm</button>
                <IconButton label="Nghe cách đọc" onClick={() => onSpeak(word.hanzi)}><Volume2 size={18} /></IconButton>
                <button className="primary-button" type="button" onClick={onKnown}><Check size={16} />Đã nhớ</button>
              </div>
            </>
          ) : (
            <div className="empty-review"><span className="empty-review-icon"><Check size={22} /></span><h2>{hardCount > 0 ? "Hết lượt này!" : "Đã ôn xong!"}</h2><p>{hardCount > 0 ? `${hardCount} từ cần ôn sẽ xuất hiện khi bạn mở lượt tiếp theo.` : `Bạn đã xem hết các thẻ cần ôn của Bài ${lesson.number}.`}</p><button className="secondary-button" type="button" onClick={onRestart}><RotateCcw size={15} />Xem lại toàn bộ {lesson.vocabulary.length} từ</button></div>
          )}
        </section>
        <aside className="review-side-column">
          <section className="panel review-stat-card"><p className="eyebrow">BÀI {lesson.number}</p><h2>Từ vựng của bạn</h2><div className="review-stat-row"><span>Đã nhớ</span><strong>{knownCount}<small> / {lesson.vocabulary.length}</small></strong></div><div className="review-stat-row"><span>Cần ôn</span><strong className="hard-count">{hardCount}<small> từ</small></strong></div><div className="progress-track"><span style={{ width: Math.min(knownCount / lesson.vocabulary.length * 100, 100) + "%" }} /></div>{reviewAllWords && <p className="review-mode-label">Đang xem toàn bộ từ</p>}</section>
          <section className="review-tip"><span className="tip-icon">✳</span><p className="eyebrow">GỢI Ý</p><h2>Hãy đọc thành tiếng.</h2><p>Nói pinyin trước khi lật thẻ để luyện nhớ âm và dấu thanh.</p></section>
        </aside>
      </div>
    </>
  );
}
