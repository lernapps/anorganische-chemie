<script setup lang="ts">
// Shell builder: plus and minus set the electrons on K, L, M and N for the element of the task; the picture shows
// them on their rings. The input of the task only; the explainer draws "Prüfen" and gives the feedback.
import { computed, ref } from "vue";
import { SCHALENRADIEN } from "./AtomLupe.ts";
import { MAXIMUM, SCHALEN, describe, generate, show, type Answer } from "./SchalenBaukasten.ts";

const props = defineProps<{
  seed: number;
  language: string;
  /** Elements 1 to 20, the data file schalen. */
  elemente: {
    /** @verbatim */
    symbol: string;
    name: string;
    ordnungszahl: number;
  }[];
  labels: {
    shell: string;
    more: string;
    fewer: string;
    picture: string;
  };
}>();

const emit = defineEmits<{ answer: [answer: Answer | undefined] }>();

const task = computed(() => generate(props.seed, props, props.language));
const text = computed(() => describe(task.value, props, props.language).task);
const answer = ref<Answer>([0, 0, 0, 0]);
const bildname = computed(() => `${props.labels.picture} ${show(answer.value, task.value, props, props.language)}`);

function change(index: number, step: number) {
  const next = (answer.value[index] ?? 0) + step;
  if (next < 0 || next > MAXIMUM) return;
  answer.value = answer.value.map((each, i) => (i === index ? next : each));
  emit("answer", [...answer.value]);
}

const elektronen = computed(() =>
  answer.value.flatMap((anzahl, schale) =>
    Array.from({ length: anzahl }, (_, i) => {
      const winkel = -Math.PI / 2 + ((i + 0.5) * 2 * Math.PI) / anzahl;
      const radius = SCHALENRADIEN[schale]!;
      return { x: 150 + radius * Math.cos(winkel), y: 150 + radius * Math.sin(winkel) };
    }),
  ),
);
</script>

<template>
  <div class="schalen-baukasten">
    <p>{{ text }}</p>
    <svg class="schalen-baukasten-bild" viewBox="0 0 300 300" role="img" :aria-label="bildname">
      <g v-for="(name, schale) in SCHALEN" :key="name">
        <circle class="schalen-baukasten-ring" cx="150" cy="150" :r="SCHALENRADIEN[schale]" />
        <text class="schalen-baukasten-name" x="150" :y="150 - SCHALENRADIEN[schale]!" dy="0.35em">{{ name }}</text>
      </g>
      <circle class="schalen-baukasten-kern" cx="150" cy="150" r="27" />
      <g v-for="(ort, i) in elektronen" :key="i" class="schalen-baukasten-elektron">
        <circle :cx="ort.x" :cy="ort.y" r="7" />
      </g>
    </svg>
    <div v-for="(name, i) in SCHALEN" :key="name" class="schalen-baukasten-zeile">
      <span class="schalen-baukasten-wert"
        >{{ labels.shell }} {{ name }}: <strong>{{ answer[i] }}</strong></span
      >
      <button type="button" :aria-label="`${labels.shell} ${name}: ${labels.fewer}`" @click="change(i, -1)">−</button>
      <button type="button" :aria-label="`${labels.shell} ${name}: ${labels.more}`" @click="change(i, 1)">+</button>
    </div>
  </div>
</template>

<style>
/* not scoped: Vue would add a helper chunk whose name starts with "_", which GitHub Pages does not serve */
.schalen-baukasten {
  display: grid;
  gap: 0.5rem;
  max-width: 22rem;
}
.schalen-baukasten-bild {
  width: 100%;
  height: auto;
}
.schalen-baukasten-ring {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.schalen-baukasten-name {
  fill: var(--page-text);
  stroke: var(--page-background);
  stroke-width: 4;
  paint-order: stroke;
  font-size: 14px;
  font-weight: 700;
  text-anchor: middle;
}
.schalen-baukasten-kern {
  fill: #c62828;
  stroke: var(--page-text);
}
.schalen-baukasten-elektron circle {
  fill: #1d4ed8;
  stroke: var(--page-text);
}
.schalen-baukasten-zeile {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.schalen-baukasten-wert {
  flex: 1;
}
.schalen-baukasten button {
  min-width: 2.75rem;
  min-height: 2.75rem;
}
</style>
