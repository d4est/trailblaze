/** One thing a contributor must fix in a skill folder. */
export interface Problem {
  /** Path of the offending file, relative to the skill folder. */
  file: string;
  /** 1-based line in that file; absent when the problem concerns the file as a whole. */
  line?: number;
  message: string;
}
