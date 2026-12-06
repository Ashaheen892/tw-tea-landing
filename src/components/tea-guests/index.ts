import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.ta-tg { max-width: 760px; margin-inline: auto; padding: clamp(24px, 4vw, 40px); border: 3px double var(--accent); border-radius: 8px; background: var(--card); text-align: center; }
.ta-tg-list { display: grid; gap: 4px; margin-top: 20px; text-align: start; }
.ta-tg-row { display: flex; align-items: baseline; gap: 10px; padding: 10px 0; color: var(--ink); }
.ta-tg-row i { flex: 1; border-bottom: 2px dotted var(--line); transform: translateY(-4px); }
.ta-tg-row img { max-height: 30px; width: auto; }
.ta-tg-row small { color: var(--accent); font-weight: 700; }`;

export default class TeaGuests extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ta-tea-guests", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<b>${row.name}</b>`}<i aria-hidden="true"></i>${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`ta-root ta-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ta-wrap">
        <div class="ta-tg ta-rev">
          ${localizedString(cfg.kicker) ? html`<p class="ta-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="ta-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p class="ta-lead">${localizedString(cfg.text)}</p>` : nothing}
          ${items.length ? html`<div class="ta-tg-list">${items.map((row) => row.url
            ? html`<a class="ta-tg-row" href=${row.url}>${inner(row)}</a>`
            : html`<div class="ta-tg-row">${inner(row)}</div>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
