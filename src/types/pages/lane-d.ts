import { type ImageAsset } from '@/types/content';

/** A rectangle in the screenshot's own pixels. */
export interface ScreenshotCrop {
  x: number;
  y: number;
  width: number;
  height: number;
  /** Large screens end the screenshot at this row, above content the capture cuts through. */
  keep?: number;
}

/** How a case study is laid out. The facts and words stay in the study itself. */
export interface CaseStudyLayout {
  /** What was built, as one line in the facts on the listing. */
  built: string;
  /** Indexes of the `solution` items shown on the listing. */
  highlights: number[];
  /** "What we built", grouped by part of the system. Each lists `solution` indexes in order. */
  groups: { title?: string; parts: number[] }[];
  /** A second view of the finished work beside the main picture, taken from `screenshots`. */
  views?: { label: string; src: string }[];
  /** The live site's address, shown in the browser bar. */
  domain?: string;
  /** Real phone captures, by the path of the desktop screenshot they match. */
  phoneViews?: Record<string, ImageAsset>;
  /** The region of each screenshot shown on phones, by image path. */
  crops?: Record<string, ScreenshotCrop>;
}
