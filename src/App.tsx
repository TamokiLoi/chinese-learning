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
import { dialogue, lessons, tones, vocabulary } from "./data";

type Page = "home" | "lesson" | "pronunciation" | "review";

type Progress = {
  completedLessonIds: string[];
  knownWordIds: string[];
  hardWordIds: string[];
};

const STORAGE_KEY = "chinese-learning.v1";
const LESSON_ID = "emotional-chinese-1-1";

const emptyProgress: Progress = {
  completedLessonIds: [],
  knownWordIds: [],
  hardWordIds: []
};

function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress;
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      knownWordIds: Array.isArray(parsed.knownWordIds) ? parsed.knownWordIds : [],
      hardWordIds: Array.isArray(parsed.hardWordIds) ? parsed.hardWordIds : []
    };
  } catch {
    return emptyProgress;
  }
}

function classNames(...values: Array<string | false>) {
  return values.filter(Boolean).join(" ");
}

function speakChinese(text: string) {
  if (!("speechSynthesis" in window)) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = 0.82;
  const voice = window.speechSynthesis.getVoices().find((candidate) => candidate.lang.toLowerCase().startsWith("zh"));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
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
  const [showPinyin, setShowPinyin] = useState(true);
  const [showMeaning, setShowMeaning] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [cardRevealed, setCardRevealed] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      return;
    }
  }, [progress]);

  const reviewWords = useMemo(() => {
    const hard = vocabulary.filter((word) => progress.hardWordIds.includes(word.id));
    const newWords = vocabulary.filter(
      (word) => !progress.knownWordIds.includes(word.id) && !progress.hardWordIds.includes(word.id)
    );
    return [...hard, ...newWords];
  }, [progress.hardWordIds, progress.knownWordIds]);

  const currentCard = reviewWords[cardIndex % Math.max(reviewWords.length, 1)];
  const lessonCompleted = progress.completedLessonIds.includes(LESSON_ID);

  function changePage(nextPage: Page) {
    setPage(nextPage);
    setVoiceMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function announceSpeech(text: string) {
    const started = speakChinese(text);
    setVoiceMessage(
      started
        ? "Đang phát bằng giọng tiếng Trung có sẵn trên thiết bị."
        : "Thiết bị này chưa hỗ trợ phát âm. Bạn vẫn có thể xem pinyin."
    );
  }

  function answerQuestion(choice: string) {
    setAnswer(choice);
    if (choice === "什么") {
      setProgress((current) => ({
        ...current,
        completedLessonIds: current.completedLessonIds.includes(LESSON_ID)
          ? current.completedLessonIds
          : [...current.completedLessonIds, LESSON_ID]
      }));
    }
  }

  function markWord(wordId: string, kind: "known" | "hard") {
    setProgress((current) => {
      const withoutWord = (ids: string[]) => ids.filter((id) => id !== wordId);
      return {
        ...current,
        knownWordIds: kind === "known" ? [...withoutWord(current.knownWordIds), wordId] : withoutWord(current.knownWordIds),
        hardWordIds: kind === "hard" ? [...withoutWord(current.hardWordIds), wordId] : withoutWord(current.hardWordIds)
      };
    });
    setCardRevealed(false);
    setCardIndex(kind === "hard" && reviewWords.length > 1 ? 1 : 0);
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
          <NavItem active={page === "review"} label="Ôn tập" onClick={() => changePage("review")}><RotateCcw /></NavItem>
        </nav>
        <div className="sidebar-bottom">
          <span className="sidebar-kicker">LỘ TRÌNH</span>
          <div className="book-label"><span className="book-dot" />Tập 1 · Khởi động</div>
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
              completed={lessonCompleted}
              reviewed={progress.knownWordIds.length}
              difficult={progress.hardWordIds.length}
              onOpenLesson={() => changePage("lesson")}
              onOpenReview={() => changePage("review")}
              onOpenPronunciation={() => changePage("pronunciation")}
            />
          )}
          {page === "lesson" && (
            <LessonPage
              completed={lessonCompleted}
              answer={answer}
              showPinyin={showPinyin}
              showMeaning={showMeaning}
              voiceMessage={voiceMessage}
              onTogglePinyin={() => setShowPinyin((current) => !current)}
              onToggleMeaning={() => setShowMeaning((current) => !current)}
              onAnswer={answerQuestion}
              onSpeak={announceSpeech}
              onReview={() => changePage("review")}
            />
          )}
          {page === "pronunciation" && <PronunciationPage onSpeak={announceSpeech} voiceMessage={voiceMessage} />}
          {page === "review" && (
            <ReviewPage
              word={currentCard}
              current={reviewWords.length ? cardIndex % reviewWords.length + 1 : 0}
              total={reviewWords.length}
              revealed={cardRevealed}
              knownCount={progress.knownWordIds.length}
              hardCount={progress.hardWordIds.length}
              voiceMessage={voiceMessage}
              onReveal={() => setCardRevealed((current) => !current)}
              onKnown={() => currentCard && markWord(currentCard.id, "known")}
              onHard={() => currentCard && markWord(currentCard.id, "hard")}
              onSpeak={announceSpeech}
              onRestart={() => { setCardIndex(0); setCardRevealed(false); }}
            />
          )}
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Điều hướng chính">
        <NavItem active={page === "home"} label="Trang chủ" onClick={() => changePage("home")}><House /></NavItem>
        <NavItem active={page === "lesson"} label="Bài học" onClick={() => changePage("lesson")}><BookOpenText /></NavItem>
        <NavItem active={page === "pronunciation"} label="Phát âm" onClick={() => changePage("pronunciation")}><AudioLines /></NavItem>
        <NavItem active={page === "review"} label="Ôn tập" onClick={() => changePage("review")}><RotateCcw /></NavItem>
      </nav>
    </div>
  );
}

function HomePage({
  completed,
  reviewed,
  difficult,
  onOpenLesson,
  onOpenReview,
  onOpenPronunciation
}: {
  completed: boolean;
  reviewed: number;
  difficult: number;
  onOpenLesson: () => void;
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
              <div className="welcome-tag"><span className="tag-dot" />{completed ? "BÀI HỌC ĐÃ HOÀN THÀNH" : "BÀI HỌC TIẾP THEO"}</div>
              <h2>Tên của bạn<br />là gì?</h2>
              <p>Chào hỏi và giới thiệu bản thân bằng tiếng Trung.</p>
              <button className="primary-button" type="button" onClick={onOpenLesson}>{completed ? "Ôn lại Bài 1" : "Tiếp tục học"}<ArrowRight size={17} /></button>
            </div>
            <div className="welcome-art" aria-hidden="true">
              <div className="art-sun" /><div className="art-card"><span className="hanzi" lang="zh-Hans">你好</span><small>Nǐ hǎo</small></div>
              <span className="art-flower flower-one">✳</span><span className="art-flower flower-two">✳</span>
            </div>
            <div className="welcome-footer"><span>01 / 25</span><div className="welcome-progress"><span style={{ width: completed ? "100%" : "8%" }} /></div><span>TẬP 1</span></div>
          </section>

          <section className="panel course-panel">
            <div className="section-heading"><div><p className="eyebrow">LỘ TRÌNH HỌC</p><h2>Tập 1 · Khởi động</h2></div><span className="muted-count">25 bài</span></div>
            <div className="lesson-list">
              {lessons.map((lesson) => {
                const available = lesson.number === 1;
                return (
                  <button className={classNames("lesson-row", available ? "available" : "locked")} type="button" key={lesson.number} disabled={!available} onClick={onOpenLesson}>
                    <span className={classNames("lesson-index", completed && available && "done")}>{completed && available ? <Check size={17} /> : String(lesson.number).padStart(2, "0")}</span>
                    <span className="lesson-copy"><strong>{lesson.title}</strong><small>{lesson.topic}</small></span>
                    <span className={classNames("lesson-status", available && "current")}>{completed && available ? "Hoàn tất" : lesson.status}</span>
                    {available && <ChevronRight className="row-arrow" size={17} />}
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="home-side-column">
          <section className="panel stat-panel">
            <div className="section-heading"><div><p className="eyebrow">TUẦN NÀY</p><h2>Tiến độ của bạn</h2></div><span className="stat-icon"><Flame size={17} /></span></div>
            <div className="stats-row"><strong>{completed ? "1" : "0"}<small>/ 5</small></strong><span>bài học đã<br />hoàn thành</span><span className="stat-divider" /><strong>{reviewed}<small> từ</small></strong><span>đã đánh dấu<br />đã nhớ</span></div>
            <div className="progress-track"><span style={{ width: completed ? "20%" : "4%" }} /></div>
            <div className="progress-caption"><span>Mục tiêu tuần</span><strong>{completed ? "1/5 bài" : "0/5 bài"}</strong></div>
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
            <p>{difficult ? difficult + " từ đang đánh dấu cần ôn" : "Bắt đầu ôn 8 từ trong Bài 1."}</p>
            <button className="secondary-button full-button" type="button" onClick={onOpenReview}>Mở flashcard <ArrowRight size={16} /></button>
          </section>
        </aside>
      </div>
    </>
  );
}

function LessonPage({
  completed,
  answer,
  showPinyin,
  showMeaning,
  voiceMessage,
  onTogglePinyin,
  onToggleMeaning,
  onAnswer,
  onSpeak,
  onReview
}: {
  completed: boolean;
  answer: string | null;
  showPinyin: boolean;
  showMeaning: boolean;
  voiceMessage: string;
  onTogglePinyin: () => void;
  onToggleMeaning: () => void;
  onAnswer: (choice: string) => void;
  onSpeak: (text: string) => void;
  onReview: () => void;
}) {
  return (
    <>
      <PageHeading eyebrow="TẬP 1 · KHỞI ĐỘNG · BÀI 1" title="Tên của bạn là gì?" description="Học cách chào hỏi và hỏi tên khi gặp lần đầu." />
      <div className="lesson-layout">
        <div className="lesson-content-column">
          <section className="panel lesson-section">
            <div className="section-heading"><div><p className="eyebrow">01 · HỘI THOẠI</p><h2>Chào hỏi khi gặp nhau</h2></div><span className="dialogue-badge">4 câu</span></div>
            <div className="toggle-row">
              <button className={classNames("toggle-chip", showPinyin && "selected")} type="button" aria-pressed={showPinyin} onClick={onTogglePinyin}>Pinyin</button>
              <button className={classNames("toggle-chip", showMeaning && "selected")} type="button" aria-pressed={showMeaning} onClick={onToggleMeaning}>Nghĩa Việt</button>
            </div>
            <div className="dialogue-list">
              {dialogue.map((line, index) => (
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
            <div className="section-heading"><div><p className="eyebrow">02 · TỪ VỰNG</p><h2>8 từ trong bài</h2></div><button className="inline-link" type="button" onClick={onReview}>Ôn bằng thẻ <ArrowRight size={15} /></button></div>
            <div className="vocabulary-grid">
              {vocabulary.map((word, index) => (
                <article className="word-card" key={word.id}>
                  <div className={"word-number word-color-" + (index % 4)}>{String(index + 1).padStart(2, "0")}</div>
                  <div className="word-main"><span className="hanzi word-hanzi" lang="zh-Hans">{word.hanzi}</span><span className="word-reading">{word.pinyin}</span></div>
                  <p className="word-meaning">{word.meaning}</p><span className="part-of-speech">{word.partOfSpeech}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="panel lesson-section grammar-section">
            <div className="section-heading"><div><p className="eyebrow">03 · NGỮ PHÁP</p><h2>Hỏi tên với 什么</h2></div><CircleHelp size={19} className="purple-icon" /></div>
            <div className="grammar-pattern"><span className="hanzi" lang="zh-Hans">你叫 + 什么 + 名字？</span><span className="pattern-translation">Bạn tên gì?</span></div>
            <p className="grammar-explanation"><strong>什么</strong> dùng để hỏi thông tin chưa biết. Đặt từ này trước danh từ hoặc phần muốn hỏi trong câu.</p>
            <div className="example-line"><span className="hanzi" lang="zh-Hans">你叫什么名字？</span><span>Nǐ jiào shénme míngzi?</span><span>Bạn tên gì?</span></div>
          </section>
        </div>

        <aside className="lesson-side-column">
          <section className="panel lesson-check">
            <div className="lesson-check-icon"><Check size={18} /></div><p className="eyebrow">MỤC TIÊU BÀI</p><h2>Sau bài này,<br />bạn có thể…</h2>
            <ul><li>Chào hỏi trong lần gặp đầu.</li><li>Hỏi và nói tên của mình.</li><li>Hỏi lại bằng 呢.</li></ul>
            <div className="lesson-divider" /><span className="completion-label">{completed ? "Đã hoàn thành bài luyện" : "Bài luyện · 1 câu"}</span>
            {completed && <span className="completed-pill"><Check size={14} />Hoàn thành</span>}
          </section>

          <section className="panel exercise-panel">
            <p className="eyebrow">04 · KIỂM TRA NHANH</p><h2>Chọn từ còn thiếu</h2>
            <p className="exercise-question"><span className="hanzi" lang="zh-Hans">你叫 ___ 名字？</span><small>Nǐ jiào ___ míngzi?</small></p>
            <div className="answer-options">
              {["什么", "谁", "多少"].map((choice) => {
                const correct = choice === "什么";
                const selected = answer === choice;
                return <button className={classNames("answer-option", selected && (correct ? "correct" : "incorrect"))} type="button" key={choice} onClick={() => onAnswer(choice)}><span className="hanzi" lang="zh-Hans">{choice}</span>{selected && (correct ? <Check size={16} /> : <RotateCcw size={15} />)}</button>;
              })}
            </div>
            <p className={classNames("answer-feedback", answer === "什么" && "success", Boolean(answer && answer !== "什么") && "retry")} aria-live="polite">{answer === "什么" ? "Đúng rồi. 什么 hỏi “gì”." : answer ? "Gần đúng. Hãy tìm từ hỏi “gì”." : "Chọn một đáp án để kiểm tra."}</p>
            <button className="primary-button full-button" type="button" onClick={onReview}>Ôn 8 từ mới <ArrowRight size={16} /></button>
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
  word: (typeof vocabulary)[number] | undefined;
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
      <PageHeading eyebrow="ÔN TẬP · TẬP 1 · BÀI 1" title="Nhớ được bao nhiêu?" description="Lật thẻ để kiểm tra từ mới. Đánh dấu từ cần gặp lại." />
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
            <div className="empty-review"><span className="empty-review-icon"><Check size={22} /></span><h2>Đã ôn xong!</h2><p>Từ đánh dấu cần ôn sẽ xuất hiện ở đây trong lượt tiếp theo.</p><button className="secondary-button" type="button" onClick={onRestart}><RotateCcw size={15} />Xem lại từ đã nhớ</button></div>
          )}
        </section>
        <aside className="review-side-column">
          <section className="panel review-stat-card"><p className="eyebrow">BÀI 1</p><h2>Từ vựng của bạn</h2><div className="review-stat-row"><span>Đã nhớ</span><strong>{knownCount}<small> / {vocabulary.length}</small></strong></div><div className="review-stat-row"><span>Cần ôn</span><strong className="hard-count">{hardCount}<small> từ</small></strong></div><div className="progress-track"><span style={{ width: Math.min(knownCount / vocabulary.length * 100, 100) + "%" }} /></div></section>
          <section className="review-tip"><span className="tip-icon">✳</span><p className="eyebrow">GỢI Ý</p><h2>Hãy đọc thành tiếng.</h2><p>Nói pinyin trước khi lật thẻ để luyện nhớ âm và dấu thanh.</p></section>
        </aside>
      </div>
    </>
  );
}
