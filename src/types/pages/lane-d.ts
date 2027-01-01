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
}
