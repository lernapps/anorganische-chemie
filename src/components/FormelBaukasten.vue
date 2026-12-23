<script setup lang="ts">
// The learner builds "k formula" with atom balls: the number of particles and the atoms of one particle, drawn once per
// particle. The formula of the picture appears only after "Prüfen", so that the picture is not tuned until the text
// matches. It is the input of the task: the explainer checks and gives the feedback with the logic's message.
import { computed, ref } from "vue";
import {
  ELEMENTE,
  MAX_ATOMS,
  MAX_PARTICLES,
  describe,
  formula,
  generate,
  places,
  show,
  type Answer,
} from "./FormelBaukasten.ts";

const props = defineProps<{
  seed: number;
  language: string;
  checked?: boolean;
  labels: {
    particles: string;
    h: string;
    c: string;
    n: string;
    o: string;
    more: string;
    fewer: string;
    written: string;
    empty: string;
  };
}>();

const emit = defineEmits<{ answer: [answer: Answer | undefined] }>();

const task = computed(() => generate(props.seed));
const text = computed(() => describe(task.value, props, props.language).task);
const answer = ref<Answer>({ particles: 1, H: 0, C: 0, N: 0, O: 0 });

type Kind = keyof Answer;
const kinds: Kind[] = ["particles", ...ELEMENTE];
const label = (kind: Kind) =>
  kind === "particles" ? props.labels.particles : props.labels[kind.toLowerCase() as "h" | "c" | "n" | "o"];

const filled = computed(() => ELEMENTE.some((e) => answer.value[e] > 0));

function change(kind: Kind, step: number) {
  const next = answer.value[kind] + step;
  const max = kind === "particles" ? MAX_PARTICLES : MAX_ATOMS;
  if (next < (kind === "particles" ? 1 : 0) || next > max) return;
  answer.value = { ...answer.value, [kind]: next };
  emit("answer", filled.value ? { ...answer.value } : undefined);
}

const balls = computed(() => places(answer.value));
const half = computed(() => Math.max(24, ...balls.value.map((b) => Math.max(Math.abs(b.x), Math.abs(b.y)) + 13)));
const columns = computed(() => Math.max(1, Math.floor(300 / (2 * half.value))));
const rows = computed(() => Math.ceil(answer.value.particles / columns.value));
const centre = (i: number) => ({
  x: (300 / columns.value) * ((i % columns.value) + 0.5),
  y: 2 * half.value * (Math.floor(i / columns.value) + 0.5),
});
const colours = {
  H: ["#ffffff", "#111111"],
  C: ["#3f3f46", "#ffffff"],
  N: ["#2f5fb3", "#ffffff"],
  O: ["#c62828", "#ffffff"],
};
</script>

<template>
  <div class="formel-baukasten">
    <p>{{ text }}</p>
    <p v-if="!filled">{{ labels.empty }}</p>
    <svg
      v-else
      :viewBox="`0 0 300 ${rows * 2 * half}`"
      role="img"
      :aria-label="filled ? show(answer, task, props, language) : String(answer.particles)"
      class="formel-baukasten-figure"
    >
      <template v-for="i in answer.particles" :key="i">
        <g v-for="(ball, b) in balls" :key="b">
          <circle
            :cx="centre(i - 1).x + ball.x"
            :cy="centre(i - 1).y + ball.y"
            :r="ball.element === 'H' ? 9 : 12"
            :fill="colours[ball.element][0]"
            stroke="#111111"
          />
          <text
            :x="centre(i - 1).x + ball.x"
            :y="centre(i - 1).y + ball.y + 4"
            text-anchor="middle"
            font-size="11"
            :fill="colours[ball.element][1]"
          >
            {{ ball.element }}
          </text>
        </g>
      </template>
    </svg>
    <p v-if="checked && filled" class="formel-baukasten-written">
      {{ labels.written }} <strong>{{ formula(answer.particles, answer) }}</strong>
    </p>
    <div v-for="kind in kinds" :key="kind" class="formel-baukasten-row">
      <span class="formel-baukasten-label"
        >{{ label(kind) }}: <strong>{{ answer[kind] }}</strong></span
      >
      <button type="button" :aria-label="`${label(kind)}: ${labels.fewer}`" @click="change(kind, -1)">−</button>
      <button type="button" :aria-label="`${label(kind)}: ${labels.more}`" @click="change(kind, 1)">+</button>
    </div>
  </div>
</template>

<style>
.formel-baukasten {
  display: grid;
  gap: 0.5rem;
  max-width: 28rem;
}
.formel-baukasten-figure {
  width: 100%;
  height: auto;
  background: #f8fafc;
}
.formel-baukasten-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.formel-baukasten-label {
  flex: 1;
}
.formel-baukasten-row button {
  min-width: 2.75rem;
  min-height: 2.75rem;
}
</style>
