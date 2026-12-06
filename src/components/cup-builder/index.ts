import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.ta-cb { display: grid; gap: 26px; align-items: center; }
@container (min-width: 880px) { .ta-cb { grid-template-columns: 1fr 1fr; } }
.ta-cb-list { display: grid; gap: 10px; }
.ta-cb-list h3 { font-family: var(--display); font-size: 1.4rem; margin: 6px 0 2px; }
.ta-cb-opt { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border: 1px solid var(--line); border-radius: 6px; background: var(--card); cursor: pointer; }
.ta-cb-opt i { width: 22px; height: 22px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 3px var(--card), 0 0 0 4px var(--line); }
.ta-cb-opt span { flex: 1; }
.ta-cb-opt.is-on { border-color: var(--accent); box-shadow: inset 4px 0 0 var(--accent); }
.ta-cb-opt input { accent-color: var(--accent); }
.ta-cb-glass { display: grid; justify-items: center; gap: 16px; }
.ta-cb-cup { position: relative; width: 200px; height: 230px; border: 6px solid var(--ink); border-top: 0; border-radius: 0 0 46% 46% / 0 0 30% 30%; overflow: hidden; background: var(--card); }
.ta-cb-cup::after { content: ""; position: absolute; top: 40px; inset-inline-end: -46px; width: 40px; height: 70px; border: 6px solid var(--ink); border-radius: 0 40px 40px 0; }
.ta-cb-cup span { position: absolute; inset-inline: 0; bottom: 0; height: var(--h); background: var(--c); transition: height .4s, background .4s; }
.ta-cb-cup span + span { opacity: .6; }
.ta-cb-sum { text-align: center; }
.ta-cb-sum strong { display: block; font-family: var(--display); font-size: 2rem; color: var(--accent); }`;

export default class CupBuilder extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private base = 0;
  @state() private adds: Record<number, boolean> = {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ta-cup-builder", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const bases = rows<Record<string, any>>(cfg, "bases").map((row) => ({ name: localizedString(row.name), color: String(row.color || "#8a4b2a"), price: numOf(row.price) })).filter((row) => row.name);
    const adds = rows<Record<string, any>>(cfg, "adds").map((row) => ({ name: localizedString(row.name), color: String(row.color || "#f3e6c8"), price: numOf(row.price) })).filter((row) => row.name);
    const base = bases[Math.min(this.base, Math.max(0, bases.length - 1))];
    const picked = adds.filter((_, i) => this.adds[i]);
    const total = (base ? base.price : 0) + picked.reduce((sum, row) => sum + row.price, 0);
    return html`<section id="cup" class=${`ta-root ta-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ta-wrap">
        ${heading(cfg)}
        ${base ? html`<div class="ta-cb">
          <div class="ta-cb-list ta-rev" role="radiogroup">
            <h3>${t({ ar: "الشاي", en: "The tea" })}</h3>
            ${bases.map((row, i) => html`<label class=${`ta-cb-opt ${i === this.base ? "is-on" : ""}`} style=${`--c:${row.color}`}><i></i><span>${row.name}</span><small>${priceText(row.price)}</small><input type="radio" name="ta-base" .checked=${i === this.base} @change=${() => { this.base = i; }} /></label>`)}
            ${adds.length ? html`<h3>${t({ ar: "الإضافات", en: "Add-ins" })}</h3>` : nothing}
            ${adds.map((row, i) => html`<label class=${`ta-cb-opt ${this.adds[i] ? "is-on" : ""}`} style=${`--c:${row.color}`}><i></i><span>${row.name}</span><small>+${priceText(row.price)}</small><input type="checkbox" .checked=${!!this.adds[i]} @change=${(e: Event) => { this.adds = { ...this.adds, [i]: (e.target as HTMLInputElement).checked }; }} /></label>`)}
          </div>
          <div class="ta-cb-glass ta-rev" style="--i:1" aria-live="polite">
            <div class="ta-cb-cup" aria-hidden="true"><span style=${`--h:${70 - picked.length * 6}%;--c:${base.color}`}></span>${picked.map((row, k) => html`<span style=${`--h:${12 + k * 6}%;--c:${row.color}`}></span>`)}</div>
            <div class="ta-cb-sum">${base.name}${picked.length ? ` + ${picked.map((row) => row.name).join(" + ")}` : ""}<strong>${priceText(total)}</strong></div>
            ${renderCta(cfg.button, String(cfg.url || ""))}
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
