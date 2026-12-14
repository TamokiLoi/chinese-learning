import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { BookOpenCheck, Eraser, Eye, EyeOff, Pause, Play, RotateCcw } from "lucide-react";

export type HanziStrokeRecord = {
  strokes: string[];
  medians: number[][][];
  radStrokes: number[];
};

type StrokeFile = { characters: Record<string, HanziStrokeRecord> };
type DrawnLine = { pointerId: number; points: string };

const strokeShardPromises = new Map<string, Promise<StrokeFile>>();
function hanziBlock(character: string) {
  return ((character.codePointAt(0) ?? 0) >> 8).toString(16).padStart(3, "0");
}
function loadHanziStrokeRecord(character: string) {
  const block = hanziBlock(character);
  let strokeFilePromise = strokeShardPromises.get(block);
  if (!strokeFilePromise) {
    strokeFilePromise = fetch(`${import.meta.env.BASE_URL}hanzi-strokes/blocks/${block}.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`Stroke file request failed (${response.status})`);
        return response.json() as Promise<StrokeFile>;
      })
      .catch((error) => {
        strokeShardPromises.delete(block);
        throw error;
      });
    strokeShardPromises.set(block, strokeFilePromise);
  }
  return strokeFilePromise.then((file) => {
    const record = file.characters[character];
    if (!record?.strokes?.length) throw new Error(`No stroke data for ${character}`);
    return record;
  });
}

function toMedianPath(points: number[][] = []) {
  if (!points.length) return "";
  return points.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x},${900 - y}`).join(" ");
}

export function HanziStrokeWriter({ character }: { character: string }) {
  const [record, setRecord] = useState<HanziStrokeRecord | null>(null);
  const [error, setError] = useState(false);
  const [strokeDataUnavailable, setStrokeDataUnavailable] = useState(false);
  const [mode, setMode] = useState<"watch" | "trace">("watch");
  const [activeStroke, setActiveStroke] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const [drawing, setDrawing] = useState(false);
  const [drawnLines, setDrawnLines] = useState<DrawnLine[]>([]);
  const [retry, setRetry] = useState(0);
  const practiceSvgRef = useRef<SVGSVGElement>(null);
  const panelId = `hanzi-stroke-panel-${character.codePointAt(0)}`;

  useEffect(() => {
    let cancelled = false;
    setRecord(null);
    setError(false);
    setStrokeDataUnavailable(false);
    void loadHanziStrokeRecord(character)
      .then((nextRecord) => {
        if (cancelled) return;
        setRecord(nextRecord);
        setActiveStroke(-1);
        setMode("watch");
        setPlaying(true);
      })
      .catch((loadError) => {
        if (cancelled) return;
        setError(true);
        setStrokeDataUnavailable(loadError instanceof Error && /No stroke data|404/.test(loadError.message));
      });
    return () => { cancelled = true; };
  }, [character, retry]);

  useEffect(() => {
    if (!playing || !record) return;
    const timer = window.setTimeout(() => setActiveStroke((stroke) => stroke >= record.strokes.length - 1 ? -1 : stroke + 1), 620);
    return () => window.clearTimeout(timer);
  }, [activeStroke, playing, record]);

  function pointFromEvent(event: PointerEvent<SVGSVGElement>) {
    const svg = practiceSvgRef.current;
    const matrix = svg?.getScreenCTM()?.inverse();
    if (!svg || !matrix) return null;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const local = point.matrixTransform(matrix);
    return `${Math.max(0, Math.min(1024, local.x)).toFixed(1)},${Math.max(0, Math.min(1024, local.y)).toFixed(1)}`;
  }

  function beginDrawing(event: PointerEvent<SVGSVGElement>) {
    const point = pointFromEvent(event);
    if (!point) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrawing(true);
    setDrawnLines((lines) => [...lines, { pointerId: event.pointerId, points: point }]);
  }

  function continueDrawing(event: PointerEvent<SVGSVGElement>) {
    if (!drawing || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const point = pointFromEvent(event);
    if (!point) return;
    setDrawnLines((lines) => lines.map((line, index) => index === lines.length - 1 ? { ...line, points: `${line.points} ${point}` } : line));
  }

  return (
    <section className="hanzi-stroke-panel panel" id={panelId}>
      <div className="hanzi-stroke-heading">
        <div><p className="eyebrow">THỨ TỰ NÉT · CÁC BỘ SÁCH</p><h2>Cách viết chữ {character}</h2><p>{record ? `${record.strokes.length} nét${record.radStrokes.length ? ` · ${record.radStrokes.length} nét bộ thủ được tô sáng` : ""}` : "Xem nét mẫu rồi tập tô theo"}</p></div>
        <BookOpenCheck size={21} aria-hidden="true" />
      </div>

      <div className="hanzi-stroke-mode" role="group" aria-label="Chế độ luyện viết">
        <button className={mode === "watch" ? "selected" : ""} type="button" aria-pressed={mode === "watch"} onClick={() => { setMode("watch"); setPlaying(true); }}>Xem thứ tự nét</button>
        <button className={mode === "trace" ? "selected" : ""} type="button" aria-pressed={mode === "trace"} onClick={() => { setMode("trace"); setPlaying(false); }}>Tập tô</button>
      </div>

      {error ? <div className="hanzi-stroke-state" role="status"><span>{strokeDataUnavailable ? "Nguồn hiện chưa có dữ liệu thứ tự nét cho chữ này." : "Không tải được dữ liệu nét chữ."}</span>{!strokeDataUnavailable && <button className="secondary-button" type="button" onClick={() => setRetry((value) => value + 1)}>Thử lại</button>}</div> : !record ? <p className="hanzi-stroke-state" role="status">Đang tải thứ tự nét…</p> : mode === "watch" ? <>
        <div className="hanzi-stroke-canvas">
          <svg viewBox="0 0 1024 1024" role="img" aria-label={`${character}, ${record.strokes.length} nét${activeStroke >= 0 ? `, nét ${activeStroke + 1}` : ""}`}>
            <g transform="scale(1,-1) translate(0,-900)">
              {record.strokes.map((path, index) => <path key={index} d={path} className={index < activeStroke ? "stroke-complete" : index === activeStroke ? "stroke-active" : "stroke-pending"} />)}
              {record.strokes.map((_, index) => record.radStrokes.includes(index) ? <path key={`radical-${index}`} d={record.strokes[index]} className={index <= activeStroke ? "stroke-radical" : "stroke-radical-pending"} /> : null)}
              {record.medians.map((points, index) => index === activeStroke ? <path key={`median-${index}`} d={toMedianPath(points)} className="stroke-median" /> : null)}
            </g>
          </svg>
        </div>
        <div className="hanzi-stroke-controls">
          <span>{activeStroke < 0 ? "Sẵn sàng" : `Nét ${activeStroke + 1} / ${record.strokes.length}`}</span>
          <button className="secondary-button" type="button" onClick={() => setActiveStroke((value) => Math.max(-1, value - 1))} disabled={activeStroke < 0}>Nét trước</button>
          <button className="primary-button" type="button" onClick={() => { if (!playing && activeStroke >= record.strokes.length - 1) setActiveStroke(-1); setPlaying((value) => !value); }}>{playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Tạm dừng" : "Phát lại"}</button>
          <button className="secondary-button" type="button" onClick={() => setActiveStroke((value) => Math.min(record.strokes.length - 1, value + 1))} disabled={activeStroke >= record.strokes.length - 1}>Nét tiếp</button>
          <button className="stroke-reset-button" type="button" aria-label="Đặt lại" onClick={() => { setPlaying(false); setActiveStroke(-1); }}><RotateCcw size={15} /></button>
        </div>
      </> : <>
        <div className="hanzi-stroke-canvas practice">
          <svg ref={practiceSvgRef} viewBox="0 0 1024 1024" role="img" aria-label={`Vùng tập tô chữ ${character}`} onPointerDown={beginDrawing} onPointerMove={continueDrawing} onPointerUp={() => setDrawing(false)} onPointerCancel={() => setDrawing(false)} style={{ touchAction: "none" }}>
            <path d="M512 0V1024 M0 512H1024" className="practice-grid" />
            <g transform="scale(1,-1) translate(0,-900)">{showGuide ? record.strokes.map((path, index) => <path key={index} d={path} className="trace-guide" />) : null}</g>
            {drawnLines.map((line, index) => <polyline key={`${line.pointerId}-${index}`} points={line.points} className="trace-ink" />)}
          </svg>
        </div>
        <div className="hanzi-stroke-controls trace-controls">
          <span>{drawnLines.length} nét đã tô · chưa chấm thứ tự</span>
          <button className="secondary-button" type="button" onClick={() => setShowGuide((value) => !value)}>{showGuide ? <EyeOff size={15} /> : <Eye size={15} />}{showGuide ? "Ẩn chữ gợi ý" : "Hiện chữ gợi ý"}</button>
          <button className="secondary-button" type="button" onClick={() => { setDrawnLines([]); setDrawing(false); }}><Eraser size={15} />Xóa nét</button>
        </div>
      </>}
      <p className="hanzi-stroke-credit">Dữ liệu thứ tự nét: Hanzi Writer Data 2.0.1 · Arphic Public License. <a href={`${import.meta.env.BASE_URL}hanzi-strokes/ARPHICPL.TXT`} target="_blank" rel="noreferrer">Xem giấy phép</a></p>
    </section>
  );
}
