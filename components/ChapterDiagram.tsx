"use client";
import { chapterDiagramMap } from "@/data/chapterDiagrams";

export default function ChapterDiagram({ chapterId }: { chapterId: number }) {
  const Comp = chapterDiagramMap[chapterId];
  if (!Comp) return null;
  return (
    <div
      className="card"
      style={{ marginBottom: 14, textAlign: "center", borderColor: "var(--cyan)" }}
    >
      <span className="tag">📐 Diagram</span>
      <div style={{ marginTop: 10 }}>
        <Comp />
      </div>
    </div>
  );
}
