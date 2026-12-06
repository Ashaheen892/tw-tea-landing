import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.ta-ts { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 28px 18px; }
.ta-ts-tin { position: relative; display: grid; gap: 10px; padding: 0 0 16px; border-radius: 14px 14px 8px 8px; background: var(--card); box-shadow: inset 0 -6px 0 var(--accent); text-align: center; }
.ta-ts-tin::before { content: ""; position: absolute; top: -10px; inset-inline: 10px; height: 16px; border-radius: 8px; background: var(--accent-2); }
.ta-ts-tin figure { aspect-ratio: 1; margin: 14px 14px 0; border-radius: 10px; overflow: hidden; background: var(--soft); }
.ta-ts-tin img { width: 100%; height: 100%; object-fit: cover; }
.ta-ts-tin b { font-family: var(--display); font-size: 1.3rem; }
.ta-ts-tin small { color: var(--muted); padding-inline: 12px; }
.ta-ts-sz { display: flex; justify-content: center; gap: 4px; }
.ta-ts-sz button { padding: 5px 10px; border: 1px solid var(--line); border-radius: 4px; background: none; color: var(--ink); font-size: .8rem; cursor: pointer; }
.ta-ts-sz button.is-on { background: var(--ink); border-color: var(--ink); color: var(--page); }
.ta-ts-tin strong { color: var(--accent); font-size: 1.2rem; }`;

export default class TinShelf extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private size: Record<number, number> = {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ta-tin-shelf", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const sizes = [50, 100, 250];
    const factor = [1, 1.8, 4.2];
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), price: numOf(row.price), image: row.image })).filter((row) => row.name);
    const g = t({ ar: "غ", en: "g" });
    return html`<section id="tins" class=${`ta-root ta-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ta-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="ta-ts">${items.map((row, i) => {
          const s = this.size[i] ?? 0;
          return html`<article class="ta-ts-tin ta-rev" style=${`--i:${i % 4}`}>
            <figure>${img(row.image, row.name)}</figure>
            <b>${row.name}</b>${row.note ? html`<small>${row.note}</small>` : nothing}
            <div class="ta-ts-sz" role="radiogroup" aria-label=${row.name}>${sizes.map((size, k) => html`<button type="button" role="radio" aria-checked=${s === k ? "true" : "false"} class=${s === k ? "is-on" : ""} @click=${() => { this.size = { ...this.size, [i]: k }; }}>${localDigits(size)} ${g}</button>`)}</div>
            <strong>${priceText(Math.round(row.price * factor[s]))}</strong>
          </article>`;
        })}</div>
        <div style="text-align:center;margin-top:24px">${renderCta(cfg.button, String(cfg.url || ""))}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
