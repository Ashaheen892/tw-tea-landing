import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.ta-tq { max-width: 860px; margin-inline: auto; display: grid; gap: 10px; }
.ta-tq details { border: 1px solid var(--line); border-radius: 6px; background: var(--card); }
.ta-tq details[open] { border-color: var(--accent); outline: 1px solid var(--accent); outline-offset: 3px; }
.ta-tq summary { list-style: none; display: flex; align-items: center; gap: 14px; padding: 16px 20px; cursor: pointer; font-weight: 700; }
.ta-tq summary::-webkit-details-marker { display: none; }
.ta-tq summary::before { content: ""; flex: none; width: 20px; height: 20px; border-radius: 50%; border: 3px solid var(--accent-2); box-shadow: inset 0 0 0 3px var(--card), inset 0 0 0 10px transparent; transition: background .3s; }
.ta-tq details[open] summary::before { background: var(--accent-2); }
.ta-tq p { padding: 0 20px 18px; padding-inline-start: 54px; color: var(--ink-soft); }`;

export default class TeaFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ta-tea-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`ta-root ta-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ta-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="ta-tq">${items.map((row, at) => html`<details class="ta-rev" style=${`--i:${at % 4}`} ?open=${at === 0}>
          <summary>${row.q}</summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
