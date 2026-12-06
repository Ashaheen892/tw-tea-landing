import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.ta-te { display: flex; flex-wrap: wrap; justify-content: center; gap: 30px 20px; padding-top: 20px; }
.ta-te-bag { position: relative; display: grid; justify-items: center; gap: 6px; width: 150px; padding: 18px 12px 14px; border-radius: 6px; background: #efe4c9; color: #2a2a1d; text-align: center; box-shadow: inset 0 0 0 5px #efe4c9, inset 0 0 0 6px rgba(0,0,0,.18); }
.ta-te-bag::before { content: ""; position: absolute; top: -26px; left: 50%; width: 1px; height: 26px; background: var(--ink); }
.ta-te-bag figure { width: 74px; height: 74px; border-radius: 50%; overflow: hidden; background: rgba(0,0,0,.06); }
.ta-te-bag img { width: 100%; height: 100%; object-fit: cover; }
.ta-te-bag figure span { display: grid; place-items: center; height: 100%; font-family: var(--display); font-size: 2rem; }
.ta-te-bag small { opacity: .7; font-size: .76rem; }`;

export default class TeaEstates extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ta-tea-estates", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`;
    return html`<section id="brands" class=${`ta-root ta-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ta-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="ta-te">${items.map((row, at) => row.url
          ? html`<a class="ta-te-bag ta-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="ta-te-bag ta-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
