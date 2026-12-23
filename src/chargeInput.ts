/** "2+", "1−" as "+2", "−1"; anything else unchanged. */
export function trailingSignFirst(text: string): string {
  return text.replace(/^\s*(\d+)\s*([+\-−])\s*$/, "$2$1");
}

export function readTrailingSign(target: EventTarget | null): void {
  if (!(target instanceof HTMLInputElement) || target.type === "radio" || target.type === "checkbox") return;
  const fixed = trailingSignFirst(target.value);
  if (fixed !== target.value) target.value = fixed;
}
