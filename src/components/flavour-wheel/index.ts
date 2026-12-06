import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, linesOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.ta-fw { display: grid; gap: 26px; align-items: center; }
@container (min-width: 820px) { .ta-fw { grid-template-columns: 340px 1fr; } }
.ta-fw-wheel { position: relative; width: min(100%, 320px); aspect-ratio: 1; margin-inline: auto; border-radius: 50%; background: var(--g); box-shadow: 0 0 0 8px var(--card), 0 0 0 10px var(--accent); }
.ta-fw-wheel::after { content: ""; position: absolute; inset: 30%; border-radius: 50%; background: var(--page); box-shadow: inset 0 0 0 3px var(--accent-2); }
.ta-fw-teas { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
.ta-fw-teas button { padding: 8px 16px; border: 1px solid var(--accent); border-radius: 4px; background: none; color: var(--accent); font: inherit; font-weight: 700; cursor: pointer; }
.ta-fw-teas button.is-on { background: var(--accent); color: #fff; }
.ta-fw-notes { display: grid; gap: 8px; }
.ta-fw-notes li { display: grid; grid-template-columns: 16px 1fr auto; gap: 12px; align-items: center; padding: 10px 14px; background: var(--card); border-radius: 4px; }
.ta-fw-notes i { width: 16px; height: 16px; border-radius: 3px; background: var(--c); }
.ta-fw-notes b { color: var(--muted); font-variant-numeric: tabular-nums; }`;

export default class FlavourWheel extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ta-flavour-wheel", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const tones = ["#2f5d3a", "#c8893a", "#8a3a2a", "#6b8f3a", "#d9b25a", "#5a3a2a"];
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), notes: linesOf(localizedString(row.notes)).map((line) => line.split(/[:：]/)) })).filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    const parts = item ? item.notes.map(([name, value], i) => ({ name, value: numOf(value, 1), color: tones[i % tones.length] })) : [];
    const sum = parts.reduce((total, part) => total + part.value, 0) || 1;
    let run = 0;
    const stops = parts.map((part) => { const from = run; run += (part.value / sum) * 100; return `${part.color} ${from}% ${run}%`; }).join(", ");
    return html`<section id="flavour" class=${`ta-root ta-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ta-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="ta-fw">
          <div class="ta-fw-wheel ta-rev" style=${`--g:conic-gradient(${stops || "var(--soft) 0 100%"})`} aria-hidden="true"></div>
          <div class="ta-rev" style="--i:1">
            <div class="ta-fw-teas" role="tablist">${items.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} @click=${() => { this.at = i; }}>${row.name}</button>`)}</div>
            <ul class="ta-fw-notes" aria-live="polite">${parts.map((part) => html`<li style=${`--c:${part.color}`}><i aria-hidden="true"></i><span>${part.name}</span><b>${localDigits(Math.round((part.value / sum) * 100))}٪</b></li>`)}</ul>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
