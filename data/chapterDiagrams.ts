import type { ComponentType } from "react";
import {
  Ch1Diagram, Ch2Diagram, Ch3Diagram, Ch4Diagram, Ch5Diagram,
  Ch6Diagram, Ch7Diagram, Ch8Diagram, Ch9Diagram, Ch10Diagram,
} from "@/components/ChapterDiagrams";

export const chapterDiagramMap: Record<number, ComponentType> = {
  1: Ch1Diagram,
  2: Ch2Diagram,
  3: Ch3Diagram,
  4: Ch4Diagram,
  5: Ch5Diagram,
  6: Ch6Diagram,
  7: Ch7Diagram,
  8: Ch8Diagram,
  9: Ch9Diagram,
  10: Ch10Diagram,
};
