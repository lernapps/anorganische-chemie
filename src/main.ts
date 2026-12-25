import "@lernapps/app-templates/explainer/style.css";
import { startExplainer } from "@lernapps/app-templates/explainer";

// src/ holds no other files than content and components, so these two fixes of the template live here.

// Narrow screens: the entries of an ordering must not break inside a word ("Quec|ksilber").
const narrow = new CSSStyleSheet();
narrow.replaceSync(`@media (max-width: 26rem) {
  .question-order > li .question-order-text { grid-column: 1 / -1; grid-row: 2; text-align: center; }
}`);
document.adoptedStyleSheets = [...document.adoptedStyleSheets, narrow];

// A charge is written "2+", the template's number field reads "+2".
document.addEventListener(
  "change",
  ({ target }) => {
    if (!(target instanceof HTMLInputElement) || target.type === "radio" || target.type === "checkbox") return;
    const fixed = target.value.replace(/^\s*(\d+)\s*([+\-−])\s*$/, "$2$1");
    if (fixed !== target.value) target.value = fixed;
  },
  true,
);

startExplainer();
