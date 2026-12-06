import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.ta-bt { display: grid; gap: 22px; align-items: center; padding: clamp(20px, 4vw, 40px); border: 3px double var(--accent); border-radius: 8px; background: var(--card); }
@container (min-width: 860px) { .ta-bt { grid-template-columns: 1fr 300px; } }
.ta-bt-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
.ta-bt-tabs button { padding: 10px 18px; border: 1px solid var(--line); border-radius: 4px; background: none; color: var(--ink); font: inherit; font-weight: 700; cursor: pointer; }
.ta-bt-tabs button.is-on { background: var(--accent); border-color: var(--accent); color: #fff; }
.ta-bt-facts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.ta-bt-facts div { padding: 14px; border-top: 3px solid var(--accent-2); background: var(--soft); text-align: center; }
.ta-bt-facts b { display: block; font-family: var(--display); font-size: 1.7rem; }
.ta-bt-facts small { color: var(--muted); }
.ta-bt-tip { margin-top: 14px; color: var(--ink-soft); }
.ta-bt-dial { position: relative; display: grid; place-items: center; width: 240px; aspect-ratio: 1; margin-inline: auto; border-radius: 50%; background: conic-gradient(var(--accent) calc(var(--p) * 1turn), var(--soft) 0); }
.ta-bt-dial::before { content: ""; position: absolute; inset: 16px; border-radius: 50%; background: var(--card); }
.ta-bt-dial div { position: relative; display: grid; gap: 8px; justify-items: center; }
.ta-bt-dial b { font: 700 2.6rem/1 ui-monospace, monospace; font-variant-numeric: tabular-nums; }
.ta-bt-dial button { padding: 8px 18px; border: 0; border-radius: 4px; background: var(--accent-2); color: #1f2a1d; font: inherit; font-weight: 700; cursor: pointer; }`;

export default class BrewTimer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;
  @state() private left = -1;
  private stopCount = () => {};
  private start(seconds: number) {
    this.stopCount();
    this.left = seconds;
    const id = window.setInterval(() => {
      this.left = Math.max(0, this.left - 1);
      if (this.left <= 0) this.stopCount();
    }, 1000);
    this.stopCount = () => window.clearInterval(id);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ta-brew-timer", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), temp: numOf(row.temp, 90), minutes: numOf(row.minutes, 3), grams: numOf(row.grams, 3), tip: localizedString(row.tip) })).filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    const total = item ? Math.round(item.minutes * 60) : 0;
    const left = this.left < 0 ? total : this.left;
    const mm = localDigits(String(Math.floor(left / 60)).padStart(2, "0"));
    const ss = localDigits(String(left % 60).padStart(2, "0"));
    return html`<section id="brew" class=${`ta-root ta-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ta-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="ta-bt ta-rev">
          <div>
            <div class="ta-bt-tabs" role="tablist">${items.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} @click=${() => { this.stopCount(); this.left = -1; this.at = i; }}>${row.name}</button>`)}</div>
            <div class="ta-bt-facts">
              <div><b>${localDigits(item.temp)}°</b><small>${t({ ar: "حرارة الماء", en: "Water temp" })}</small></div>
              <div><b>${localDigits(item.minutes)}</b><small>${t({ ar: "دقائق نقع", en: "Minutes" })}</small></div>
              <div><b>${localDigits(item.grams)}</b><small>${t({ ar: "غرام للكوب", en: "Grams per cup" })}</small></div>
            </div>
            ${item.tip ? html`<p class="ta-bt-tip">${item.tip}</p>` : nothing}
          </div>
          <div class="ta-bt-dial" style=${`--p:${total ? left / total : 0}`} role="timer" aria-live="polite">
            <div><b>${mm}:${ss}</b><button type="button" @click=${() => this.start(total)}>${left === 0 ? t({ ar: "جاهز، أعد", en: "Ready, again" }) : t({ ar: "ابدأ النقع", en: "Start steeping" })}</button></div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
