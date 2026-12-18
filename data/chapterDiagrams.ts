import type { ComponentType } from "react";
import {
  Ch1Diagram, Ch2Diagram, Ch3Diagram, Ch4Diagram, Ch5Diagram,
} from "@/components/ChapterDiagrams";

export const chapterDiagramMap: Record<number, ComponentType> = {
  1: Ch1Diagram,
  2: Ch2Diagram,
  3: Ch3Diagram,
  4: Ch4Diagram,
  5: Ch5Diagram,
};
