import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.ta-mw { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
.ta-mw-card { position: relative; display: grid; gap: 12px; padding: 30px 24px 24px; background: var(--card); border: 1px solid var(--line); border-radius: 0 0 120px 120px / 0 0 46px 46px; text-align: center; }
.ta-mw-card::before { content: ""; position: absolute; top: -1px; inset-inline: 18px; height: 8px; background: var(--accent); border-radius: 0 0 6px 6px; }
.ta-mw-stars { color: var(--accent-2); letter-spacing: 3px; }
.ta-mw-card p { font-size: 1.06rem; }
.ta-mw-card cite { font-style: normal; font-weight: 700; }
.ta-mw-card small { color: var(--muted); }`;

export default class MajlisWords extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ta-majlis-words", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ text: localizedString(row.text), name: localizedString(row.name), tea: localizedString(row.tea), stars: Math.max(1, Math.min(5, numOf(row.stars, 5))) })).filter((row) => row.text);
    return html`<section id="reviews" class=${`ta-root ta-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ta-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="ta-mw">${items.map((row, i) => html`<figure class="ta-mw-card ta-rev" style=${`--i:${i % 3}`}>
          <span class="ta-mw-stars" aria-label=${`${row.stars}/5`}>${"★".repeat(row.stars)}</span>
          <p>${row.text}</p>
          <cite>${row.name}</cite>${row.tea ? html`<small>${row.tea}</small>` : nothing}
        </figure>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
