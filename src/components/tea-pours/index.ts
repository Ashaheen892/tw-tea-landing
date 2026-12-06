import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, flag } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { countUp } from "../../utils/count.js";
import { mount } from "../../utils/section.js";

const css = `.ta-tp { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 18px; }
.ta-tp-cup { position: relative; display: grid; justify-items: center; gap: 6px; padding: 26px 14px 18px; border: 3px double var(--accent); border-radius: 0 0 50% 50% / 0 0 26% 26%; background: var(--card); text-align: center; }
.ta-tp-cup::after { content: ""; position: absolute; bottom: -12px; inset-inline: 20%; height: 6px; border-radius: 50%; background: var(--accent-2); }
.ta-tp-cup b { font-family: var(--display); font-size: 2.5rem; line-height: 1.1; color: var(--accent); }
.ta-tp-cup span { color: var(--ink-soft); font-size: .9rem; }`;

export default class TeaPours extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};
  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".ta-tp-cup b");
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ta-tea-pours", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`ta-root ta-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ta-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="ta-tp">${items.map((row, at) => html`<div class="ta-tp-cup ta-rev" style=${`--i:${at}`}><b .textContent=${row.value}></b><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
