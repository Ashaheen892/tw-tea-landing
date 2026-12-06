import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.ta-hc { display: grid; gap: 22px; align-items: center; padding: clamp(26px, 5vw, 50px); border-radius: 8px; background: var(--accent); color: #fff; }
@container (min-width: 820px) { .ta-hc { grid-template-columns: 1.1fr 1fr; } }
.ta-hc .ta-h2, .ta-hc .ta-kicker { color: inherit; }
.ta-hc-hours { margin-top: 10px; padding: 6px 12px; width: fit-content; border: 1px solid rgba(255,255,255,.5); outline: 1px solid rgba(255,255,255,.5); outline-offset: 3px; }
.ta-hc-acts { display: grid; gap: 10px; }
.ta-hc-acts a { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 16px 20px; border-radius: 4px; background: #fff; color: #1f2a1d; }
.ta-hc-acts small { color: var(--accent); font-weight: 700; }
.ta-hc-acts b { overflow-wrap: anywhere; }`;

export default class TeahouseCall extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ta-teahouse-call", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`ta-root ta-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="ta-wrap">
        <div class="ta-hc ta-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="ta-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="ta-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="ta-hc-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="ta-hc-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
