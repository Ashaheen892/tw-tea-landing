/** Editor hints ("add items in the settings") show in the Salla editor and local preview, never on the live page. */
function markEditing(): void {
  const root = document.documentElement;
  const read = () => {
    let on = true;
    try {
      const salla = (window as any).Salla;
      on = window.self !== window.top || salla?.config?.get?.("page.is_landing_page") !== true;
    } catch {
      on = true;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  };
  if (root.dataset.lpEditing) return;
  read();
  try { (window as any).Salla?.onReady?.(read); } catch { /* Salla is not on the page */ }
}

export function injectStyles(id: string, css: string): void {
  markEditing();
  let style = document.getElementById(id) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement("style");
    style.id = id;
    document.head.appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}

const KIT_FONT = "https://fonts.googleapis.com/css2?family=Reem+Kufi+Ink&family=Lateef:wght@400;500;600;700&display=swap";

/** When on, sections use the collection typeface. When off, they inherit the Salla store font. */
export function setKitFont(on: boolean): void {
  document.documentElement.classList.toggle("ta-kit-font", on);
  const current = document.getElementById("ta-fonts");
  if (!on) {
    current?.remove();
    return;
  }
  if (current) return;
  const link = document.createElement("link");
  link.id = "ta-fonts";
  link.rel = "stylesheet";
  link.href = KIT_FONT;
  document.head.appendChild(link);
}

export function injectFonts(): void {
  if (!document.documentElement.classList.contains("ta-kit-font")) return;
  setKitFont(true);
}

export function sectionStyle(cfg: Record<string, any>): string {
  return cfg.bg_color ? `--ta-section-bg:${cfg.bg_color}` : "";
}

export function watchReveal(host: HTMLElement): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    host.querySelectorAll(".ta-rev").forEach((el) => el.classList.add("in"));
    return () => {};
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  const scan = () => host.querySelectorAll(".ta-rev:not(.in)").forEach((el) => io.observe(el));
  const mo = new MutationObserver(scan);
  mo.observe(host, { childList: true, subtree: true });
  scan();
  return () => {
    io.disconnect();
    mo.disconnect();
  };
}

const LIGHT = `--ink:#1f2a1d; --ink-soft:#3d4a39; --muted:#7a8572; --line:#ddd6c2; --page:#f6f1e4; --card:#fffdf6; --soft:#ece4cf; --soft-2:#ddd1b3; --accent:#2f5d3a; --accent-2:#c8893a;`;
const DARK = `--ink:#eef0e4; --ink-soft:#d3d8c6; --muted:#9ba490; --line:rgba(238,240,228,.13); --page:#121812; --card:#1a231b; --soft:#223024; --soft-2:#2c3c2e; --accent:#5fa06c; --accent-2:#e0a65a;`;

export const baseCss = `
html[data-lp-editing="0"] .ta-empty, html[data-lp-editing="0"] .ta-hint { display: none !important; }
.ta-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.ta-host) { background: #f6f1e4; }
html.ta-mode-light { ${LIGHT} }
html.ta-mode-dark { ${DARK} }
html.ta-mode-dark body:has(.ta-host) { background: #121812; }
.component-card:has(> .ta-host:not(:empty)) { min-height: 0; }
.ta-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--ta-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.ta-kit-font .ta-root { --display:'Reem Kufi Ink', serif; --sans:'Lateef', system-ui, sans-serif; font-family: var(--sans); }
.ta-root.ta-light { ${LIGHT} }
.ta-root.ta-dark, html.ta-mode-dark .ta-root.ta-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.ta-mode-light) body:has(.ta-host) { background: #121812; }
  html:not(.ta-mode-light) .ta-root.ta-auto { ${DARK} }
}
.ta-root *, .ta-root *::before, .ta-root *::after { box-sizing: border-box; }
.ta-root img { max-width: 100%; display: block; }
.ta-root :where(a) { color: inherit; text-decoration: none; }
.ta-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.ta-root :where(ul, ol) { padding: 0; list-style: none; }
.ta-root :where(button, a, input, select, textarea) { font: inherit; }
.ta-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.ta-sec { padding-block: clamp(56px, 8vw, 112px); }
.ta-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.ta-head.is-start { margin-inline: 0; text-align: start; }
.ta-lead { color: var(--muted); margin-top: 10px; }
.ta-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.ta-root a.ta-btn, .ta-root button.ta-btn { color: var(--color-primary-reverse, #fff); }
.ta-root a.ta-btn.ghost, .ta-root button.ta-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.ta-root a.ta-btn.ghost:hover, .ta-root button.ta-btn.ghost:hover { border-color: var(--ink); }
.ta-root a.ta-btn.light, .ta-root button.ta-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.ta-btn:focus-visible, .ta-root a:focus-visible, .ta-root button:focus-visible, .ta-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.ta-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.ta-rev.in { opacity: 1; transform: none; }
.ta-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.ta-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.ta-hint { font-size: .72rem; color: var(--muted); }
.ta-root { font-size: 1.12rem; }
.ta-kicker { display: inline-flex; align-items: center; gap: 10px; margin: 0 0 8px; color: var(--accent); font-size: 1rem; font-weight: 700; }
.ta-kicker::before, .ta-kicker::after { content: "❧"; color: var(--accent-2); font-size: .9em; }
.ta-kicker::after { transform: scaleX(-1); }
.ta-h2 { font-family: var(--display); font-weight: 400; font-size: clamp(2.1rem, 5vw, 3.2rem); line-height: 1.4; }
.ta-btn { border-radius: 4px; padding-inline: 28px; font-weight: 700; outline: 1px solid currentColor; outline-offset: -5px; }
.ta-btn:hover { transform: translateY(-2px); }
@media (prefers-reduced-motion: reduce) {
  .ta-rev { opacity: 1; transform: none; transition: none; }
  .ta-root *, .ta-root *::before, .ta-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
