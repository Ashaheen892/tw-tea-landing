import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, flag, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits } from "../../utils/ui.js";
import { partsOf, parseEnd } from "../../utils/clock.js";
import { mount } from "../../utils/section.js";

const css = `.ta-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: ta-ofin .35s ease; }
@keyframes ta-ofin { from { opacity: 0; } }
.ta-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.ta-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.ta-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.ta-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.ta-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.ta-of-time b { font-variant-numeric: tabular-nums; }
.ta-of-note { display: block; opacity: .75; font-size: .76rem; }
.ta-of-pic img, .ta-of-pic .ta-ph { width: 100%; height: 100%; object-fit: cover; }

.ta-of-card { position: relative; display: grid; gap: 22px; align-items: center; max-width: 860px; margin: 40px auto 0; padding: clamp(32px, 5vw, 50px) clamp(24px, 4vw, 44px); border-radius: 14px; background: #efe4c9; color: #1f2a1d; box-shadow: inset 0 0 0 10px #efe4c9, inset 0 0 0 12px rgba(31,42,29,.25); }
.ta-of-card::before { content: ""; position: absolute; top: -40px; left: 50%; width: 2px; height: 40px; background: #1f2a1d; }
.ta-of-card.is-pop { margin-top: 0; }
.ta-of-card.is-pop::before { content: none; }
@container (min-width: 760px) { .ta-of-card { grid-template-columns: auto 1fr 200px; } }
.ta-of-tag { position: absolute; top: -66px; left: 50%; display: grid; place-items: center; width: 46px; height: 34px; margin-left: -23px; border-radius: 4px; background: #2f5d3a; color: #efe4c9; }
.ta-of-card.is-pop .ta-of-tag { display: none; }
.ta-of-big { font-family: var(--display); font-size: clamp(3.6rem, 9vw, 5.4rem); line-height: 1; color: #2f5d3a; }
.ta-of-body { display: grid; gap: 10px; justify-items: start; }
.ta-of-kick { font-weight: 700; color: #8a5a22; }
.ta-of-title { font-family: var(--display); font-weight: 400; font-size: clamp(1.8rem, 4vw, 2.5rem); line-height: 1.3; }
.ta-of-code { border: 1px solid #1f2a1d; outline: 1px solid #1f2a1d; outline-offset: 3px; }
.ta-of-code code { color: #1f2a1d; }
.ta-of-code button { background: #2f5d3a; color: #fff; }
.ta-of-pic { aspect-ratio: 1; border-radius: 50%; overflow: hidden; box-shadow: 0 0 0 6px #fffdf6; }`;

export default class TeaOffer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private copied = false;
  @state() private pop = false;
  @state() private tick = 0;
  private timers: number[] = [];
  protected firstUpdated() {
    const cfg = getConfig(this.config);
    const key = "ta-offer-seen";
    if (parseEnd(cfg.ends)) this.timers.push(window.setInterval(() => { if (!this.isConnected) return this.clear(); this.tick++; }, 1000));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try { if (window.self !== window.top) editing = true; } catch { editing = true; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { seen = false; }
    if (flag(cfg.popup) && !editing && !seen) {
      this.timers.push(window.setTimeout(() => {
        if (!this.isConnected) return;
        this.pop = true;
        try { sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
      }, Math.max(1, numOf(cfg.delay, 8)) * 1000));
    }
  }
  private clear() {
    this.timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    this.timers = [];
  }
  private async copy(code: string) {
    try { await navigator.clipboard.writeText(code); } catch {
      const area = document.createElement("textarea");
      area.value = code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
    }
    this.copied = true;
    window.setTimeout(() => { this.copied = false; }, 1800);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "ta-tea-offer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    void this.tick;
    const code = String(cfg.code || "").trim();
    const end = parseEnd(cfg.ends);
    const p = end ? partsOf(end) : null;
    const card = (inPop: boolean) => html`<div class=${`ta-of-card ${inPop ? "is-pop" : "ta-rev"}`}>
      <span class="ta-of-tag" aria-hidden="true">✦</span>
      ${localizedString(cfg.percent) ? html`<p class="ta-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="ta-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="ta-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="ta-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="ta-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="ta-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="ta-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="ta-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="ta-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`;
    return html`<section id="offer" class=${`ta-root ta-sec ta-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="ta-wrap">${card(false)}</div>
      ${this.pop ? html`<div class="ta-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e: Event) => { if (e.target === e.currentTarget) this.pop = false; }}>
        <div class="ta-of-popin"><button type="button" class="ta-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => { this.pop = false; }}>✕</button>${card(true)}</div>
      </div>` : nothing}
    </section>`;
  }
}
