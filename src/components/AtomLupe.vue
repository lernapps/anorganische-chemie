<script setup lang="ts">
// Atom-Lupe: the inside of a neutral atom of the elements 1 to 20 in up to three views (nucleus and electron shell;
// shells; energy levels). Shows only, no `answer`. A page offers only the views it has introduced. Signs tell the
// particles apart, not only colours: proton "+", electron "−", neutron without a sign. All texts come from the props.
// The small ball beside the choice is the atom as the particle magnifier (C-01) draws it.
import { computed, ref } from "vue";
import {
  BREITE,
  ELEKTRON,
  HOEHE,
  KERNTEIL,
  SCHALEN,
  SCHALENRADIEN,
  STUFENHOEHEN,
  STUFE_ABSTAND,
  STUFE_LINKS,
  huelle,
  kern,
  niveaus,
  ringe,
  satz,
  verteilung,
} from "./AtomLupe.ts";
import { farbe } from "./TeilchenAnzeige.ts";

defineOptions({ nojs: "caption" });

const props = defineProps<{
  /** Elements 1 to 20, the data file atome. */
  elemente: {
    /** @verbatim */
    symbol: string;
    name: string;
    ordnungszahl: number;
    neutronen: number;
    massenzahl: number;
  }[];
  /** The views the page offers, in this order; the first is shown first. */
  stufen: ("kern" | "schalen" | "energie")[];
  /** @verbatim the symbol of the element chosen first */
  auswahl?: string;
  texte: {
    /** The level mark, "Teilchen". */
    ebene: string;
    /** The name of the group of view buttons, e.g. "Ansicht". */
    ansicht: string;
    element: string;
    kern?: string;
    schalen?: string;
    energie?: string;
    /** The upward axis of the energy levels, "Energie". */
    achse?: string;
    protonEins: string;
    protonViele: string;
    neutronEins: string;
    neutronViele: string;
    elektronEins: string;
    elektronViele: string;
    schaleEins?: string;
    schaleViele?: string;
    stufeEins?: string;
    stufeViele?: string;
    satzKern?: string;
    satzSchalen?: string;
    satzEnergie?: string;
  };
}>();

const gewaehlt = ref(props.elemente.find((each) => each.symbol === props.auswahl)?.symbol ?? props.elemente[0]?.symbol);
const atom = computed(() => props.elemente.find((each) => each.symbol === gewaehlt.value) ?? props.elemente[0]!);
const nummer = ref(0);
const stufe = computed(() => props.stufen[nummer.value] ?? "kern");
const je = computed(() => verteilung(atom.value.ordnungszahl));
const teile = computed(() => (stufe.value === "kern" ? kern(atom.value.ordnungszahl, atom.value.neutronen) : []));
const elektronen = computed(() => {
  const z = atom.value.ordnungszahl;
  return stufe.value === "kern" ? huelle(z) : stufe.value === "schalen" ? ringe(z) : niveaus(z);
});
const text = computed(() => satz(stufe.value, atom.value, props.texte));
const bildname = computed(
  () => `${props.texte.ebene}: ${atom.value.name} (${atom.value.symbol}), ${props.texte[stufe.value] ?? ""}`,
);
const ball = computed(() => farbe(atom.value.symbol));

/** Arrow keys, Home and End move within the radio group, as in any group of radio buttons. */
function taste(event: KeyboardEvent, index: number): void {
  const anzahl = props.stufen.length;
  const ziele: Record<string, number> = {
    ArrowRight: index + 1,
    ArrowDown: index + 1,
    ArrowLeft: index - 1,
    ArrowUp: index - 1,
    Home: 0,
    End: anzahl - 1,
  };
  const ziel = ziele[event.key];
  if (ziel === undefined) return;
  event.preventDefault();
  nummer.value = (ziel + anzahl) % anzahl;
  const gruppe = (event.currentTarget as HTMLElement).parentElement;
  (gruppe?.children[nummer.value] as HTMLElement | undefined)?.focus();
}
</script>

<template>
  <div class="atom-lupe">
    <div class="atom-lupe-kopf">
      <span class="atom-lupe-ebene">{{ texte.ebene }}</span>
      <div v-if="stufen.length > 1" class="atom-lupe-wahl" role="radiogroup" :aria-label="texte.ansicht">
        <button
          v-for="(each, index) in stufen"
          :key="each"
          type="button"
          role="radio"
          :aria-checked="index === nummer"
          :tabindex="index === nummer ? 0 : -1"
          @click="nummer = index"
          @keydown="taste($event, index)"
        >
          {{ texte[each] }}
        </button>
      </div>
    </div>
    <div class="atom-lupe-element">
      <label>
        {{ texte.element }}
        <select v-model="gewaehlt">
          <option v-for="each in elemente" :key="each.symbol" :value="each.symbol">
            {{ each.ordnungszahl }} {{ each.symbol }} – {{ each.name }}
          </option>
        </select>
      </label>
      <svg class="atom-lupe-ball" viewBox="-20 -20 40 40" aria-hidden="true">
        <circle :r="ball.radius + 1.5" class="atom-lupe-hof" />
        <circle :r="ball.radius" :fill="ball.fuellung" stroke="#333333" stroke-width="1.5" />
        <text dy="0.35em" :fill="ball.schrift">{{ atom.symbol }}</text>
      </svg>
    </div>
    <svg class="atom-lupe-bild" :viewBox="`0 0 ${BREITE} ${HOEHE}`" role="img" :aria-label="bildname">
      <template v-if="stufe === 'kern'">
        <circle class="atom-lupe-huelle" :cx="BREITE / 2" :cy="HOEHE / 2" r="147" />
        <g
          v-for="(teil, index) in teile"
          :key="index"
          :class="teil.proton ? 'atom-lupe-proton' : 'atom-lupe-neutron'"
          :transform="`translate(${teil.x} ${teil.y})`"
        >
          <circle :r="KERNTEIL" />
          <path v-if="teil.proton" d="M-4 0H4M0-4V4" />
        </g>
      </template>
      <template v-else-if="stufe === 'schalen'">
        <g v-for="(_, schale) in je" :key="schale">
          <circle class="atom-lupe-schale" :cx="BREITE / 2" :cy="HOEHE / 2" :r="SCHALENRADIEN[schale]" />
          <text class="atom-lupe-schrift" :x="BREITE / 2" :y="HOEHE / 2 - SCHALENRADIEN[schale]!" dy="0.35em">
            {{ SCHALEN[schale] }}
          </text>
        </g>
        <g class="atom-lupe-kern">
          <circle :cx="BREITE / 2" :cy="HOEHE / 2" r="27" />
          <text :x="BREITE / 2" :y="HOEHE / 2" dy="0.35em">{{ atom.ordnungszahl }} +</text>
        </g>
      </template>
      <template v-else>
        <g class="atom-lupe-achse">
          <path d="M14 280V34M8 44L14 32L20 44" />
          <text class="atom-lupe-schrift" x="6" y="18">{{ texte.achse }}</text>
        </g>
        <g v-for="(_, index) in je" :key="index">
          <path
            class="atom-lupe-niveau"
            :d="`M${STUFE_LINKS - 14} ${STUFENHOEHEN[index]}H${STUFE_LINKS + 7 * STUFE_ABSTAND + 14}`"
          />
          <text class="atom-lupe-schrift" x="47" :y="STUFENHOEHEN[index]" dy="0.35em">n = {{ index + 1 }}</text>
        </g>
      </template>
      <g
        v-for="(ort, index) in elektronen"
        :key="`e${index}`"
        class="atom-lupe-elektron"
        :transform="`translate(${ort.x} ${ort.y})`"
      >
        <circle :r="ELEKTRON" />
        <path d="M-4.5 0H4.5" />
      </g>
    </svg>
    <ul class="atom-lupe-legende">
      <li>
        <svg viewBox="-9 -9 18 18" aria-hidden="true">
          <g class="atom-lupe-proton">
            <circle r="8" />
            <path d="M-4 0H4M0-4V4" />
          </g>
        </svg>
        {{ texte.protonEins }}
      </li>
      <li v-if="stufe === 'kern'">
        <svg viewBox="-9 -9 18 18" aria-hidden="true">
          <g class="atom-lupe-neutron"><circle r="8" /></g>
        </svg>
        {{ texte.neutronEins }}
      </li>
      <li>
        <svg viewBox="-9 -9 18 18" aria-hidden="true">
          <g class="atom-lupe-elektron">
            <circle r="8" />
            <path d="M-4.5 0H4.5" />
          </g>
        </svg>
        {{ texte.elektronEins }}
      </li>
    </ul>
    <p class="atom-lupe-satz" aria-live="polite">{{ text }}</p>
  </div>
</template>

<style>
/* not scoped: Vue would add a helper chunk whose name starts with "_", which GitHub Pages does not serve */
.atom-lupe {
  max-width: 28rem;
}
.atom-lupe-kopf,
.atom-lupe-wahl,
.atom-lupe-element,
.atom-lupe-legende {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}
.atom-lupe-element {
  flex-wrap: nowrap;
  margin-top: 0.5rem;
}
.atom-lupe-element label {
  display: grid;
  flex: 1;
  min-width: 0;
}
.atom-lupe-element select {
  width: 100%;
  min-width: 0;
}
/* a fixed pair of colours with enough contrast on a light and on a dark page */
.atom-lupe-ebene {
  padding: 0 0.6rem;
  border-radius: 1rem;
  background: #1d4ed8;
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 700;
}
.atom-lupe button,
.atom-lupe select {
  min-width: 44px;
  min-height: 44px;
  max-width: 100%;
  padding: 0.3rem 0.6rem;
  border: 2px solid var(--page-accent);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-accent);
  font: inherit;
  cursor: pointer;
}
.atom-lupe button[aria-checked="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
  text-decoration: underline;
}
.atom-lupe button:focus-visible,
.atom-lupe select:focus-visible {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
.atom-lupe-ball {
  flex: none;
  width: 2.75rem;
  height: 2.75rem;
  font-size: 13px;
  font-weight: 700;
  text-anchor: middle;
}
.atom-lupe-hof {
  fill: var(--page-border);
}
.atom-lupe-bild {
  display: block;
  width: 100%;
  height: auto;
  margin: 0.5rem 0;
}
.atom-lupe-huelle {
  fill: none;
  stroke: var(--page-border);
  stroke-width: 2;
  stroke-dasharray: 5 4;
}
.atom-lupe-schale,
.atom-lupe-niveau,
.atom-lupe-achse path {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.atom-lupe-schrift {
  fill: var(--page-text);
  stroke: var(--page-background);
  stroke-width: 4;
  paint-order: stroke;
  font-size: 14px;
  font-weight: 700;
  text-anchor: middle;
}
.atom-lupe-achse .atom-lupe-schrift {
  text-anchor: start;
}
/* protons red, neutrons grey, electrons blue, as everywhere in the app; the signs say the same */
.atom-lupe-proton circle {
  fill: #c62828;
}
.atom-lupe-neutron circle {
  fill: #9ca3af;
}
.atom-lupe-elektron circle {
  fill: #1d4ed8;
}
.atom-lupe-proton circle,
.atom-lupe-neutron circle,
.atom-lupe-elektron circle,
.atom-lupe-kern circle {
  stroke: var(--page-text);
  stroke-width: 1;
}
.atom-lupe-proton path,
.atom-lupe-elektron path {
  stroke: #ffffff;
  stroke-width: 2;
}
.atom-lupe-kern circle {
  fill: #c62828;
}
.atom-lupe-kern text {
  fill: #ffffff;
  font-size: 15px;
  font-weight: 700;
  text-anchor: middle;
}
.atom-lupe-legende {
  margin: 0;
  padding: 0;
  list-style: none;
}
.atom-lupe-legende li {
  display: flex;
  gap: 0.3rem;
  align-items: center;
}
.atom-lupe-legende svg {
  width: 1.2rem;
  height: 1.2rem;
}
.atom-lupe-satz {
  min-height: 4.8em;
  margin: 0.4rem 0;
}
</style>
