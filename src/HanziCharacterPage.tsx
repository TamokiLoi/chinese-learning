import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpenText, Search } from "lucide-react";
import type { LessonContent, VocabularyItem } from "./data";
import { HanziStrokeWriter } from "./HanziStrokeWriter";
import { HanziText } from "./HanziText";

type Props = {
  character: string;
  standardVocabulary: VocabularyItem[];
  workbookVocabulary: VocabularyItem[];
  hskVocabulary: VocabularyItem[];
  lessons: LessonContent[];
  onOpenSearch: (query: string) => void;
  onOpenLesson: (lessonNumber: number) => void;
  onBack: () => void;
};

type CharacterStructure = { radical: string; decomposition: string };
type CharacterStructureFile = { characters: Record<string, CharacterStructure> };
const characterStructurePromises = new Map<string, Promise<CharacterStructureFile>>();

function loadCharacterStructures(character: string) {
  const block = ((character.codePointAt(0) ?? 0) >> 8).toString(16).padStart(3, "0");
  let characterStructurePromise = characterStructurePromises.get(block);
  if (!characterStructurePromise) {
    characterStructurePromise = fetch(`${import.meta.env.BASE_URL}hanzi-components/blocks/${block}.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`Character data request failed (${response.status})`);
        return response.json() as Promise<CharacterStructureFile>;
      })
      .catch((error) => { characterStructurePromises.delete(block); throw error; });
    characterStructurePromises.set(block, characterStructurePromise);
  }
  return characterStructurePromise;
}

const localLessonNumber = (lesson: LessonContent) => lesson.bookNumber ?? lesson.number;
const lessonBookLabel = (lesson: LessonContent) => {
  const bookId = lesson.bookId ?? "volume-1";
  if (bookId.startsWith("standard-hsk-")) return `Giáo trình chuẩn HSK ${bookId.slice("standard-hsk-".length)}`;
  if (bookId.startsWith("hsk-course-")) return `New HSK Course ${bookId.slice("hsk-course-".length)}`;
  if (bookId.startsWith("volume-")) return `Emotional Chinese · Tập ${bookId.slice("volume-".length)}`;
  return "Giáo trình";
};
const matchingBookLabels = (levels: string[] | undefined) => levels?.length ? levels.join(" · ") : "Có trong bài học";

export function HanziCharacterPage({ character, standardVocabulary, workbookVocabulary, hskVocabulary, lessons, onOpenSearch, onOpenLesson, onBack }: Props) {
  const [characterStructures, setCharacterStructures] = useState<Record<string, CharacterStructure>>({});
  const [structureLoadFailed, setStructureLoadFailed] = useState(false);
  const [structureUnavailable, setStructureUnavailable] = useState(false);
  useEffect(() => {
    let cancelled = false;
    setCharacterStructures({});
    setStructureLoadFailed(false);
    setStructureUnavailable(false);
    void loadCharacterStructures(character).then((file) => { if (!cancelled) setCharacterStructures(file.characters); }).catch((loadError) => {
      if (cancelled) return;
      if (loadError instanceof Error && /404/.test(loadError.message)) setStructureUnavailable(true);
      else setStructureLoadFailed(true);
    });
    return () => { cancelled = true; };
  }, []);
  const structure = characterStructures[character];
  const visibleDecomposition = structure?.decomposition && !structure.decomposition.includes("？") ? structure.decomposition : "";
  const allWords = [...standardVocabulary, ...workbookVocabulary, ...hskVocabulary, ...lessons.flatMap((lesson) => lesson.vocabulary)];
  const seenWords = new Set<string>();
  const relatedWords = allWords.filter((word) => {
    if (!word.hanzi.includes(character)) return false;
    const key = `${word.hanzi}\u0000${word.pinyin}\u0000${word.meaning}`;
    if (seenWords.has(key)) return false;
    seenWords.add(key);
    return true;
  }).sort((left, right) => Number(right.hanzi === character) - Number(left.hanzi === character) || Array.from(left.hanzi).length - Array.from(right.hanzi).length);
  const singleCharacterEntries = relatedWords.filter((word) => word.hanzi === character);
  const matchingLessons = lessons.filter((lesson) => (
    lesson.vocabulary.some((word) => word.hanzi.includes(character)) ||
    lesson.dialogue.some((line) => line.hanzi.includes(character)) ||
    lesson.grammar.some((point) => [point.title, point.pattern, point.explanation, point.example].some((text) => text.includes(character))) ||
    lesson.questions.some((question) => [question.prompt, question.pinyin, question.answer, question.feedback, question.audioText ?? ""].some((text) => text.includes(character)))
  ));
  const exampleRows = matchingLessons.flatMap((lesson) => lesson.vocabulary
    .filter((word) => word.hanzi.includes(character))
    .flatMap((word) => {
      const examples = word.examples?.length ? word.examples : word.example ? [{ hanzi: word.example, pinyin: word.examplePinyin, meaning: word.exampleMeaning }] : [];
      return examples.filter((example) => example.hanzi.includes(character)).map((example) => ({ ...example, word, lesson }));
    }))
    .filter((item, index, rows) => rows.findIndex((candidate) => candidate.hanzi === item.hanzi && candidate.pinyin === item.pinyin) === index)
    .slice(0, 8);

  return <>
    <button className="inline-link hanzi-detail-back" type="button" onClick={onBack}><ArrowLeft size={16} />Quay lại tra cứu</button>
    <header className="page-heading hanzi-detail-heading">
      <p className="eyebrow">HÁN TỰ · TẤT CẢ GIÁO TRÌNH</p>
      <h1><HanziText text={character} /></h1>
      {singleCharacterEntries.length ? <p className="page-description">{[...new Set(singleCharacterEntries.map((entry) => entry.pinyin))].join(" · ")} · {[...new Set(singleCharacterEntries.map((entry) => entry.meaning))].join("; ")}</p> : <p className="page-description">Chữ này xuất hiện trong nội dung các giáo trình. Nghĩa và cách đọc thay đổi theo từ ghép.</p>}
    </header>

    <div className="hanzi-detail-grid">
      <div className="hanzi-detail-main">
        <section className="panel hanzi-component-panel">
          <div><p className="eyebrow">BỘ THỦ &amp; CẤU TẠO · THAM KHẢO</p><h2>Nhận diện chữ {character}</h2></div>
          {structure ? <div className="hanzi-structure-facts">
            <div><span>Bộ thủ tra cứu</span><HanziText text={structure.radical} /></div>
            {visibleDecomposition && <div><span>Cấu tạo (IDS)</span><HanziText text={visibleDecomposition} /></div>}
            <small>Bộ thủ dùng để tra chữ. Cấu tạo là sơ đồ tham khảo từ bộ dữ liệu, có thể lược giản thành phần.</small>
            <small>Nguồn: Make Me a Hanzi · <a href={`${import.meta.env.BASE_URL}hanzi-components/NOTICE.md`} target="_blank" rel="noreferrer">giấy phép và ghi công</a>.</small>
          </div> : <p className="hanzi-structure-loading" role="status">{structureLoadFailed ? "Không tải được thông tin bộ thủ." : structureUnavailable ? "Nguồn hiện chưa có dữ liệu bộ thủ cho chữ này." : Object.keys(characterStructures).length ? "Chưa có thông tin cấu tạo cho chữ này." : "Đang tải dữ liệu bộ thủ…"}</p>}
        </section>
        <HanziStrokeWriter character={character} />
        {exampleRows.length > 0 && <section className="panel hanzi-example-panel">
          <div className="section-heading"><div><p className="eyebrow">NGỮ CẢNH TRONG SÁCH</p><h2>Ví dụ có chữ {character}</h2></div></div>
          <div className="hanzi-example-list">{exampleRows.map((item, index) => <article className="hanzi-example-row" key={`${item.lesson.id}-${item.word.id}-${index}`}>
            <HanziText text={item.hanzi} className="hanzi-example-text" />
            <p>{item.pinyin}</p><span>{item.meaning}</span>
            <button className="inline-link" type="button" onClick={() => onOpenLesson(item.lesson.number)}>{lessonBookLabel(item.lesson)} · Bài {localLessonNumber(item.lesson)} · {item.lesson.topic}<ArrowRight size={14} /></button>
          </article>)}</div>
        </section>}
      </div>

      <aside className="hanzi-detail-aside">
        <section className="panel hanzi-related-words">
          <div className="section-heading"><div><p className="eyebrow">TỪ CHỨA CHỮ NÀY</p><h2>{relatedWords.length} từ trong các nguồn</h2></div></div>
          <div className="hanzi-related-word-list">{relatedWords.slice(0, 36).map((word) => <button key={word.id} type="button" onClick={() => onOpenSearch(word.hanzi)}>
            <span className="hanzi" lang="zh-Hans">{word.hanzi}</span><span>{word.pinyin}</span><small>{word.meaning} · {matchingBookLabels(word.sourceLevels)}</small><ArrowRight size={14} />
          </button>)}</div>
          {relatedWords.length > 36 && <button className="secondary-button full-button" type="button" onClick={() => onOpenSearch(character)}><Search size={15} />Tra toàn bộ từ có chữ này</button>}
          {relatedWords.length === 0 && <p className="empty-step-note">Chưa có từ vựng khớp với chữ này.</p>}
        </section>

        <section className="panel hanzi-related-lessons">
          <div className="section-heading"><div><p className="eyebrow">BÀI HỌC LIÊN QUAN</p><h2>{matchingLessons.length} bài trên app</h2></div><BookOpenText size={18} /></div>
          {matchingLessons.length ? matchingLessons.map((lesson) => <button className="hanzi-lesson-link" key={lesson.id} type="button" onClick={() => onOpenLesson(lesson.number)}><span><strong>{lessonBookLabel(lesson)} · Bài {localLessonNumber(lesson)} · {lesson.topic}</strong><small>{lesson.titleChinese}</small></span><ArrowRight size={15} /></button>) : <p className="empty-step-note">Chưa có bài học liên quan.</p>}
        </section>
      </aside>
    </div>
  </>;
}
