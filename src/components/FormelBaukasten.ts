// The logic of FormelBaukasten: the learner builds "k formula" from atom balls, the number of particles and the atoms
// in one particle. The trap the exercise is about: the number in front counts particles, the index counts atoms.
export const ELEMENTE = ["H", "C", "N", "O"] as const;
export type Element = (typeof ELEMENTE)[number];

export type Zahlen = Record<Element, number>;
export type Answer = { particles: number } & Zahlen;

export interface Task {
  /** The number in front, always at least 2. */
  k: number;
  atoms: Zahlen;
}

export type Language = "de" | "en";

export const MAX_PARTICLES = 8;
export const MAX_ATOMS = 9;

const molecule = (k: number, H: number, C: number, N: number, O: number): Task => ({ k, atoms: { H, C, N, O } });

/** Real molecules of H, C, N and O, each with a number in front. */
const TASKS: readonly Task[] = [
  molecule(2, 2, 0, 0, 1), // water
  molecule(3, 0, 1, 0, 2), // carbon dioxide
  molecule(2, 3, 0, 1, 0), // ammonia
  molecule(3, 2, 0, 0, 0), // hydrogen
  molecule(2, 4, 1, 0, 0), // methane
  molecule(3, 0, 0, 0, 2), // oxygen
  molecule(2, 2, 0, 0, 2), // hydrogen peroxide
  molecule(4, 2, 0, 0, 1),
  molecule(3, 0, 0, 2, 0), // nitrogen
  molecule(2, 0, 1, 0, 1), // carbon monoxide
  molecule(3, 3, 0, 1, 0),
  molecule(2, 0, 1, 0, 2),
];

export function generate(seed: number): Task {
  const task = TASKS[(seed - 1) % TASKS.length];
  if (task === undefined) throw new Error(`no task for seed ${seed}`);
  return task;
}

export function solution(task: Task): Answer {
  return { particles: task.k, ...task.atoms };
}

/** The mistake the exercise is about: the number in front is multiplied into the indices, one particle. */
export function naiv(task: Task): Answer {
  const { atoms, k } = task;
  return { particles: 1, H: atoms.H * k, C: atoms.C * k, N: atoms.N * k, O: atoms.O * k };
}

export const wrong = naiv;

const sameAtoms = (a: Zahlen, b: Zahlen): boolean => ELEMENTE.every((e) => a[e] === b[e]);

export function check(task: Task, answer: Answer): boolean {
  return answer.particles === task.k && sameAtoms(answer, task.atoms);
}

const SUBSCRIPTS = "₀₁₂₃₄₅₆₇₈₉";
const sub = (n: number): string => Array.from(String(n), (d) => SUBSCRIPTS[Number(d)]).join("");

/** The order of the elements in a formula of these molecules: N before H (NH₃), C before H and O, H before O. */
const ORDER: readonly Element[] = ["C", "N", "H", "O"];

/** "2 H₂O"; a coefficient or an index of 1 is not written. */
export function formula(particles: number, atoms: Zahlen): string {
  const body = ORDER.filter((e) => atoms[e] > 0)
    .map((e) => e + (atoms[e] > 1 ? sub(atoms[e]) : ""))
    .join("");
  if (body === "" || particles === 0) return "";
  return particles > 1 ? `${particles} ${body}` : body;
}

const languageOf = (lang: string): Language => (lang === "en" ? "en" : "de");

export function reason(task: Task, answer: Answer, _props: unknown, lang: string): string | undefined {
  if (check(task, answer)) return undefined;
  const en = languageOf(lang) === "en";
  if (answer.particles === 1 && sameAtoms(answer, naiv(task))) {
    return en
      ? "You have put all atoms into one particle. The big number in front counts particles, so build several equal particles."
      : "Du hast alle Atome in ein Teilchen gesteckt. Die große Zahl vorne zählt Teilchen: Baue mehrere gleiche Teilchen.";
  }
  if (sameAtoms(answer, task.atoms)) {
    return en
      ? "One particle is right. Look at the big number in front of the formula: it says how many particles you need."
      : "Ein Teilchen stimmt. Schau auf die große Zahl vor der Formel: Sie sagt, wie viele Teilchen du brauchst.";
  }
  if (answer.particles === task.k) {
    return en
      ? "The number of particles is right. Check each particle: a small number belongs only to the symbol before it, and no number means 1."
      : "Die Zahl der Teilchen stimmt. Prüfe ein Teilchen: Eine kleine Zahl gehört nur zum Symbol davor, ohne Zahl ist es 1.";
  }
  return en
    ? "Read the formula in two steps: first the number in front (particles), then each symbol with its small number (atoms in one particle)."
    : "Lies die Formel in zwei Schritten: erst die Zahl vorne (Teilchen), dann jedes Symbol mit seiner kleinen Zahl (Atome in einem Teilchen).";
}

export function template(_props: unknown, lang: string): string {
  return languageOf(lang) === "en" ? "Build {formula} from atom balls." : "Baue {formula} aus Atomkugeln.";
}

export function params(task: Task, _props?: unknown, _lang?: string): Record<string, string | number> {
  return { formula: formula(task.k, task.atoms) };
}

export function mistakes(task: Task, _props?: unknown): (Answer | undefined)[] {
  return [naiv(task), { particles: 1, ...task.atoms }, undefined];
}

export function show(answer: Answer, _task: Task, _props: unknown, lang: string): string {
  const en = languageOf(lang) === "en";
  const atoms = ELEMENTE.filter((e) => answer[e] > 0)
    .map((e) => `${answer[e]} ${e}`)
    .join(", ");
  return en ? `particles: ${answer.particles}, each ${atoms}` : `${answer.particles} Teilchen mit je ${atoms}`;
}

export function describe(task: Task, props: unknown, lang: string): { task: string; solution: string } {
  return {
    task: template(props, lang).replace("{formula}", formula(task.k, task.atoms)),
    solution: `${show(solution(task), task, props, lang)}.`,
  };
}

/** Where the balls of one particle sit, seen from its centre: the first ball in the middle, the others around it. */
export function places(atoms: Zahlen): { element: Element; x: number; y: number }[] {
  const balls = (["O", "N", "C", "H"] as const).flatMap((e) => Array.from({ length: atoms[e] }, () => e as Element));
  // the biggest kind first; a carbon or nitrogen atom goes to the middle, as in CO₂ and NH₃
  const centre = balls.findIndex((e) => e === "C" || e === "N");
  if (centre > 0) balls.unshift(...balls.splice(centre, 1));
  if (balls.length === 2) {
    return balls.map((element, i) => ({ element, x: i === 0 ? -10 : 10, y: 0 }));
  }
  const ring = Math.max(17, (balls.length - 1) * 3.4);
  return balls.map((element, i) => {
    if (i === 0) return { element, x: 0, y: 0 };
    const angle = ((i - 1) / (balls.length - 1)) * 2 * Math.PI + Math.PI / 2;
    return { element, x: Math.round(Math.cos(angle) * ring), y: Math.round(Math.sin(angle) * ring) };
  });
}

export const about = {
  task: {
    de: "Die Lernenden bauen eine Formel mit Vorzahl aus Atomkugeln: Zahl der Teilchen und Atome in einem Teilchen.",
    en: "Learners build a formula with a coefficient from atom balls: the number of particles and the atoms in one particle.",
  },
  answer: {
    de: "Fünf ganze Zahlen mit Plus und Minus: Teilchen, H, C, N, O je Teilchen; dann „Prüfen“ unter der Komponente.",
    en: "Five whole numbers, set with plus and minus: particles, H, C, N, O per particle; then “Check” below the component.",
  },
  correct: {
    de: "Die Zahl der Teilchen ist die Vorzahl, die Atome je Teilchen sind die Indizes (ohne Zahl: 1).",
    en: "The number of particles is the coefficient, the atoms per particle are the indices (none: 1).",
  },
  mistakes: [
    {
      de: "Die Vorzahl wird in die Indizes hineinmultipliziert, ein großes Teilchen.",
      en: "The coefficient is multiplied into the indices, one big particle.",
    },
    { de: "Die Vorzahl wird übersehen, nur ein Teilchen.", en: "The coefficient is overlooked, only one particle." },
    { de: "Ein Index wird dem falschen Symbol zugeordnet.", en: "An index is given to the wrong symbol." },
  ],
};
