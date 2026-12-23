// The logic of the shell builder (SchalenBaukasten): the electrons of a neutral atom of the elements 1 to 20 are put
// on the shells K, L, M and N. Pure functions; the elements come from data/schalen.yaml.
import { verteilung } from "./AtomLupe.ts";

export type Language = "de" | "en";

export interface Element {
  symbol: string;
  name: string;
  ordnungszahl: number;
}

export interface Props {
  elemente: readonly (Omit<Element, "name"> & { name: string | Record<string, string> })[];
  labels?: unknown;
}

export type Task = Element;
/** Electrons on K, L, M and N. */
export type Answer = number[];

export const SCHALEN = ["K", "L", "M", "N"] as const;
/** Upper end of each counter: enough to make the typical mistakes. */
export const MAXIMUM = 20;

const languageOf = (lang: string): Language => (lang === "en" ? "en" : "de");
const wort = (text: string | Record<string, string>, lang: string): string =>
  typeof text === "string" ? text : (text[languageOf(lang)] ?? "");

/** The element of a task number: every seed up to the number of elements gives another one, hydrogen not first. */
export function generate(seed: number, props: Props, lang = "de"): Task {
  const element = props.elemente[(seed * 7) % props.elemente.length];
  if (element === undefined) throw new Error(`no element for seed ${seed}`);
  return { symbol: element.symbol, ordnungszahl: element.ordnungszahl, name: wort(element.name, lang) };
}

/** Electrons on K, L, M, N of the neutral atom: the inner shells first; right for 1 to 20. */
export function solution(task: Task): Answer {
  const je = verteilung(task.ordnungszahl);
  return SCHALEN.map((_, i) => je[i] ?? 0);
}

export function check(task: Task, answer: Answer): boolean {
  return solution(task).every((anzahl, i) => answer[i] === anzahl);
}

/** One electron too many on the innermost shell. */
export function wrong(task: Task): Answer {
  return solution(task).map((anzahl, i) => (i === 0 ? anzahl + 1 : anzahl));
}

/** The naive solver of epic/regeln.md §4: without the page, every shell takes 8 electrons (the "octet" everywhere). */
export function naiv(task: Task): Answer {
  return SCHALEN.map((_, i) => Math.min(8, Math.max(task.ordnungszahl - 8 * i, 0)));
}

export function reason(task: Task, answer: Answer, _props: unknown, lang: string): string | undefined {
  if (check(task, answer)) return undefined;
  const en = languageOf(lang) === "en";
  const summe = answer.reduce((a, b) => a + b, 0);
  if (summe !== task.ordnungszahl) {
    return en
      ? "The total does not fit. A neutral atom has as many electrons as protons: look up the atomic number and count your electrons."
      : "Die Summe passt nicht. Ein neutrales Atom hat so viele Elektronen wie Protonen: Schau die Ordnungszahl nach und zähle deine Elektronen.";
  }
  const [k = 0, l = 0, m = 0] = answer;
  if (k > 2 || l > 8 || m > 8) {
    return en
      ? "One shell holds too many electrons. Check how many fit on K, on L and, for these elements, on M."
      : "Eine Schale ist zu voll. Sieh nach, wie viele Elektronen auf K, auf L und bei diesen Elementen auf M passen.";
  }
  return en
    ? "The shells fill from the inside. A shell outside only gets electrons when the ones inside have taken theirs."
    : "Die Schalen füllen sich von innen. Eine äußere Schale bekommt erst Elektronen, wenn die inneren ihre haben.";
}

export function show(answer: Answer, _task: Task, _props: unknown, lang: string): string {
  const en = languageOf(lang) === "en";
  return SCHALEN.map((name, i) => `${name}: ${answer[i] ?? 0}`)
    .join(", ")
    .concat(en ? " electrons" : " Elektronen");
}

export function template(_props: unknown, lang: string): string {
  return languageOf(lang) === "en"
    ? "Put the electrons of a neutral atom of {name} ({symbol}) onto the shells K, L, M and N."
    : "Verteile die Elektronen eines neutralen Atoms {name} ({symbol}) auf die Schalen K, L, M und N.";
}

/** The atomic number is not in the task: the learner looks it up. */
export function params(task: Task, _props: unknown, _lang: string): Record<string, string | number> {
  return { name: task.name, symbol: task.symbol, Z: task.ordnungszahl };
}

export function mistakes(task: Task, _props?: unknown): (Answer | undefined)[] {
  const z = task.ordnungszahl;
  return [undefined, z > 2 ? [z, 0, 0, 0] : undefined, undefined];
}

export function describe(task: Task, props: Props, lang: string): { task: string; solution: string } {
  const aufgabe = template(props, lang).replace("{name}", task.name).replace("{symbol}", task.symbol);
  return { task: aufgabe, solution: show(solution(task), task, props, lang) };
}

export const about = {
  task: {
    de: "Die Lernenden verteilen mit Plus- und Minus-Tasten die Elektronen eines Atoms der Elemente 1 bis 20 auf die Schalen K, L, M und N und sehen dabei das Schalenbild.",
    en: "Learners distribute the electrons of an atom of the elements 1 to 20 onto the shells K, L, M and N with plus and minus buttons and see the shell picture.",
  },
  answer: {
    de: "Vier Zahlen, die Elektronen auf K, L, M und N, mit Plus und Minus eingestellt; dann „Prüfen“ unter der Komponente.",
    en: "Four numbers, the electrons on K, L, M and N, set with plus and minus; then “Check” below the component.",
  },
  correct: {
    de: "So viele Elektronen wie die Ordnungszahl, von innen nach außen: K höchstens 2, L höchstens 8, M höchstens 8, danach N.",
    en: "As many electrons as the atomic number, from the inside out: at most 2 on K, 8 on L, 8 on M, then N.",
  },
  mistakes: [
    {
      de: "Die Summe der Elektronen ist nicht die Ordnungszahl.",
      en: "The total number of electrons is not the atomic number.",
    },
    { de: "Alle Elektronen sitzen auf der Schale K.", en: "All electrons are on shell K." },
    {
      de: "Eine äußere Schale ist besetzt, obwohl eine innere noch Platz hat.",
      en: "An outer shell holds electrons although an inner one still has room.",
    },
  ],
};
