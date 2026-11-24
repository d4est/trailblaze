import { findNodes, NO_PATTERN, parseMarkdown, QUESTIONS, textOf, type EvalCase, type MarkdownNode } from "../content-check/index.ts";

type Question = (typeof QUESTIONS)[number];

/** One row of a decision table, reduced to what scoring reads. */
interface DecisionRow {
  /** The question the row answers; `undefined` when its cell names none of the seven. */
  question: Question | undefined;
  /** The chosen pattern's slug, `none`, the choice as written, lowercased, when it names neither, or `""` when the cell is empty. */
  choice: string;
}

/** Why a reply fails when it holds no decision table to score. */
const NO_DECISION_TABLE = "the reply holds no decision table (a markdown table with Question and Choice columns)";

/**
 * Scores an agent's reply to one eval case. The case passes when, in the reply's decision table, every
 * expected question has a row and each of its choices is an acceptable answer, and no row chooses an
 * avoided pattern.
 *
 * @param evalCase - The case the reply answers.
 * @param reply - The agent's reply, in markdown.
 * @returns Why the case fails, one reason per wrong question or choice; empty when it passes.
 */
export function scoreReply(evalCase: EvalCase, reply: string): string[] {
  const rows = parseDecisionTable(reply);
  if (rows === undefined) return [NO_DECISION_TABLE];
  const reasons: string[] = [];
  for (const [question, answers = []] of Object.entries(evalCase.expect)) {
    const choices = rows.filter((row) => row.question === question).map((row) => row.choice);
    if (choices.length === 0) reasons.push(`${question}: the decision table has no row for this question`);
    for (const choice of choices.filter((choice) => !answers.includes(choice))) {
      reasons.push(choice === "" ? `${question}: the row names no choice` : `${question}: chose "${choice}", expected one of ${answers.join(", ")}`);
    }
  }
  for (const row of rows.filter((row) => evalCase.avoid?.includes(row.choice))) {
    reasons.push(`${row.question === undefined ? "" : `${row.question}: `}chose "${row.choice}", which the case avoids`);
  }
  return reasons;
}

/**
 * Parses the first table of a reply whose header has a Question and a Choice column, every row kept,
 * so an avoided pattern is caught under any question. `undefined` when the reply holds no such table.
 */
function parseDecisionTable(reply: string): DecisionRow[] | undefined {
  for (const table of findNodes(parseMarkdown(reply), "table")) {
    const [header, ...rows] = table.children ?? [];
    const headings = (header?.children ?? []).map((cell) => textOf(cell).toLowerCase());
    const questionColumn = headings.indexOf("question");
    const choiceColumn = headings.indexOf("choice");
    if (questionColumn === -1 || choiceColumn === -1) continue;
    return rows.map((row) => ({
      question: parseQuestion(row.children?.[questionColumn]),
      choice: parseChoice(row.children?.[choiceColumn]),
    }));
  }
  return undefined;
}

/**
 * Finds the question a cell names by its first word, numbering and markup dropped, such as `edges`
 * for "**Edges**" or "4. Edges:"; `undefined` when it names none of the seven.
 */
function parseQuestion(cell: MarkdownNode | undefined): Question | undefined {
  const firstWord = (cell === undefined ? "" : textOf(cell)).toLowerCase().match(/[a-z]+/)?.[0];
  return QUESTIONS.find((question) => question === firstWord);
}

// Every `patterns/<slug>` in a link: the last is the pattern folder, since the skill folder, also
// named `patterns`, comes before it in a path such as `skills/patterns/patterns/hexagonal/README.md`.
// The slug sits in a lookahead, so `patterns/patterns/` yields both matches and not just the first.
const PATTERN_LINK = /(?<=^|\/)patterns\/(?=([a-z0-9-]+)(?:[/#?]|$))/g;

const STARTS_WITH_NONE = new RegExp(`^${NO_PATTERN}(?![a-z])`);

/**
 * Finds the choice a cell names. Text that starts with the word none, such as "None." or
 * "None: [Hexagonal](patterns/hexagonal/README.md) is overkill here", is `none`, whatever it links
 * to: a link after it names a rejected candidate. Otherwise the choice is the slug of the first
 * pattern folder the cell links to, by any path, or else its text up to any gloss, such as
 * "Hexagonal (ports and adapters)", lowercased with hyphens for spaces. An empty or missing cell is `""`.
 */
function parseChoice(cell: MarkdownNode | undefined): string {
  if (cell === undefined) return "";
  const text = textOf(cell).toLowerCase().trim();
  if (STARTS_WITH_NONE.test(text)) return NO_PATTERN;
  for (const link of findNodes(cell, "link")) {
    const slug = [...(link.url ?? "").matchAll(PATTERN_LINK)].at(-1)?.[1];
    if (slug !== undefined) return slug;
  }
  return text.split(/[(:;,]| [—–-] /)[0]!.trim().replace(/[.!]+$/, "").replace(/\s+/g, "-");
}
