import "@lernapps/app-templates/explainer/style.css";
import "./style.css";
import { startExplainer } from "@lernapps/app-templates/explainer";
import { readTrailingSign } from "./chargeInput.ts";

// a charge is written "2+", the template's number field reads "+2"
document.addEventListener("change", (event) => readTrailingSign(event.target), true);

startExplainer();
