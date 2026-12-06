import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.ta-ch { position: relative; overflow: hidden; }
.ta-ch-in { display: grid; gap: 34px; align-items: center; }
@container (min-width: 940px) { .ta-ch-in { grid-template-columns: 1fr 1fr; min-height: 600px; } }
.ta-ch-copy { display: grid; gap: 16px; justify-items: start; }
.ta-ch-title { font-family: var(--display); font-size: clamp(2.6rem, 6vw, 4.6rem); line-height: 1.25; }
.ta-ch-title em { font-style: normal; color: var(--accent-2); }
.ta-ch-text { color: var(--ink-soft); max-width: 44ch; font-size: 1.12rem; }
.ta-ch-notes { display: flex; flex-wrap: wrap; gap: 8px; }
.ta-ch-notes span { padding: 6px 14px; border: 1px solid var(--accent); border-radius: 4px; outline: 1px solid var(--accent); outline-offset: 2px; font-size: .86rem; color: var(--accent); }
.ta-ch-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.ta-ch-buy strong { font-family: var(--display); font-size: 1.8rem; }
.ta-ch-cup { position: relative; justify-self: center; width: min(100%, 470px); aspect-ratio: 1; }
.ta-ch-cup::before { content: ""; position: absolute; inset: -6%; border-radius: 50%; border: 2px dashed color-mix(in srgb, var(--accent-2) 60%, transparent); }
.ta-ch-cup figure { position: absolute; inset: 0; border-radius: 50%; overflow: hidden; background: var(--soft); box-shadow: 0 0 0 12px var(--card), 0 30px 60px -30px rgba(0,0,0,.5); }
.ta-ch-cup img, .ta-ch-cup .ta-ph { width: 100%; height: 100%; object-fit: cover; }
.ta-ch-steam { position: absolute; top: -8%; inset-inline-start: 44%; display: flex; gap: 10px; }
.ta-ch-steam i { width: 6px; height: 54px; border-radius: 6px; background: linear-gradient(transparent, color-mix(in srgb, var(--accent-2) 55%, transparent)); animation: ta-steam 3s ease-in-out infinite; }
.ta-ch-steam i:nth-child(2) { animation-delay: .6s; height: 70px; }
.ta-ch-steam i:nth-child(3) { animation-delay: 1.2s; }
@keyframes ta-steam { 50% { transform: translateY(-12px) scaleX(1.6); opacity: .4; } }
@media (prefers-reduced-motion: reduce) { .ta-ch-steam i { animation: none; } }`;

export default class ChaiHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ta-chai-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const notes = rows<Record<string, any>>(cfg, "notes").map((row) => localizedString(row.label)).filter(Boolean);
    return html`<section class=${`ta-root ta-sec ta-ch ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ta-wrap ta-ch-in">
        <div class="ta-ch-copy ta-rev">
          ${localizedString(cfg.kicker) ? html`<p class="ta-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          <h1 class="ta-ch-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="ta-ch-text">${localizedString(cfg.text)}</p>` : nothing}
          ${notes.length ? html`<div class="ta-ch-notes">${notes.map((note) => html`<span>${note}</span>`)}</div>` : nothing}
          <div class="ta-ch-buy">${price ? html`<strong>${priceText(price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
        </div>
        <div class="ta-ch-cup ta-rev" style="--i:1">
          <span class="ta-ch-steam" aria-hidden="true"><i></i><i></i><i></i></span>
          <figure>${img(cfg.image, title)}</figure>
        </div>
      </div>
    </section>`;
  }
}
