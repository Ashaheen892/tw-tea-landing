import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.ta-gh { display: flex; align-items: flex-end; justify-content: center; gap: clamp(8px, 2vw, 22px); min-height: 340px; padding: 20px 10px 0; border-bottom: 3px double var(--accent); }
.ta-gh-col { display: grid; justify-items: center; gap: 8px; flex: 1; max-width: 170px; }
.ta-gh-hill { position: relative; width: 100%; height: calc(var(--h) * 260px + 40px); border-radius: 50% 50% 0 0 / 34% 34% 0 0; background: repeating-linear-gradient(170deg, var(--accent) 0 10px, color-mix(in srgb, var(--accent) 80%, #fff) 10px 18px); overflow: hidden; }
.ta-gh-hill figure { position: absolute; top: 12px; left: 50%; width: 58px; height: 58px; margin-left: -29px; border-radius: 50%; overflow: hidden; border: 3px solid var(--card); background: var(--soft); }
.ta-gh-hill img { width: 100%; height: 100%; object-fit: cover; }
.ta-gh-col b { font-family: var(--display); font-size: 1.3rem; text-align: center; }
.ta-gh-col small { color: var(--muted); font-size: .8rem; text-align: center; }
.ta-gh-col em { font-style: normal; font-weight: 700; color: var(--accent-2); }`;

export default class GardenHeights extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ta-garden-heights", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), place: localizedString(row.place), meters: numOf(row.meters), image: row.image })).filter((row) => row.name);
    const top = Math.max(1, ...items.map((row) => row.meters));
    return html`<section id="gardens" class=${`ta-root ta-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ta-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="ta-gh">${items.map((row, i) => html`<div class="ta-gh-col ta-rev" style=${`--i:${i % 5}`}>
          <em>${t({ ar: `${localDigits(row.meters)} م`, en: `${row.meters} m` })}</em>
          <div class="ta-gh-hill" style=${`--h:${row.meters / top}`}><figure>${img(row.image, row.name)}</figure></div>
          <b>${row.name}</b>${row.place ? html`<small>${row.place}</small>` : nothing}
        </div>`)}</div>
        ${localizedString(cfg.note) ? html`<p class="ta-hint" style="text-align:center;margin-top:14px">${localizedString(cfg.note)}</p>` : nothing}` : emptyCopy()}
      </div>
    </section>`;
  }
}
