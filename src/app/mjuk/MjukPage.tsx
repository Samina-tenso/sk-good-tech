"use client";

import React from "react";
import "./mjuk.css";

/**
 * Mjuk product page.
 *
 * Ported from the Mjuk design canvas. Markup and inline styles mirror the
 * canvas 1:1 so design tweaks can be compared side by side; behaviour (the
 * typing chat, the story reveal, the search demo and the hero pose switcher)
 * lives in this component. Every animation stops under prefers-reduced-motion.
 */

type Phase = "dots1" | "q1" | "draft" | "sent" | "dots2" | "q2" | "done";
type Mode = "listen" | "think" | "ask";

interface State {
  mode: Mode;
  phase: Phase;
  paused: boolean;
  stories: "ready" | "armed" | "in";
  q1n: number;
  dn: number;
  q2n: number;
  userDraft: string;
}

type Timer = ReturnType<typeof setTimeout>;

/** Turns a CSS declaration string ("color: red; font-size: 12px") into a style object. */
function css(input: string): React.CSSProperties {
  const out: Record<string, string> = {};
  let depth = 0;
  let current = "";
  const decls: string[] = [];
  for (const ch of input) {
    if (ch === "(") depth += 1;
    if (ch === ")") depth -= 1;
    if (ch === ";" && depth === 0) {
      decls.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  decls.push(current);
  for (const decl of decls) {
    const idx = decl.indexOf(":");
    if (idx < 0) continue;
    const prop = decl.slice(0, idx).trim();
    const value = decl.slice(idx + 1).trim();
    if (!prop) continue;
    const key = prop
      .replace(/^-webkit-/, "Webkit-")
      .replace(/-([a-zA-Z])/g, (_m, c: string) => c.toUpperCase());
    out[key] = value;
  }
  return out as React.CSSProperties;
}

const Q1 = "Hur var det i skolan i dag?";
const DRAFT =
  "Rätt okej. Men hissen var trasig igen, så jag missade början av första lektionen.";
const Q2 = "Det låter tröttsamt. Hur kändes det när du kom in sent?";

const MODES: Record<Mode, { label: string; img: string; alt: string; dot: string }> = {
  listen: { label: "Lyssnar", img: "/mjuk/mjuk-lyssnar.jpg", alt: "Mjuk, en grön filtfigur med svamphatt, står och lyssnar", dot: "#F2873A" },
  think: { label: "Tänker", img: "/mjuk/mjuk-tanker.jpg", alt: "Mjuk tänker med tassen mot hakan", dot: "#F0C4BC" },
  ask: { label: "Frågar", img: "/mjuk/mjuk-fragar.jpg", alt: "Mjuk pratar och gestikulerar vänligt", dot: "#F4D27A" },
};

const FEATURES = [
  { title: "Röst först", body: "Prata fritt. Mjuk märker när du är klar och lyssnar igen efter varje fråga, utan en stor inspelningsknapp." },
  { title: "Skriv när du vill", body: "Text är en lika bra väg in som tal. Byt när som helst, mitt i ett samtal." },
  { title: "Dagens sammanfattning", body: "Samtalet blir en kort sida i jag-form som du ändrar och godkänner själv." },
  { title: "Tips i chatten", body: "Fråga Mjuk efter tips, eller få filmer, poddar och tips från andra utifrån det du har berättat." },
  { title: "Hitta information", body: "Fråga med egna ord i chatten. Mjuk letar bara hos organisationer vi har godkänt och visar deras egna ord, med länk dit." },
  { title: "Läs upp frågorna högt", body: "Mjuk kan läsa upp sina frågor och det den hittar, till exempel ”1177 skriver: …”. Ett val i inställningarna." },
  { title: "Låt Mjuk stå still", body: "För den som inte vill ha rörelse på skärmen. Ett val i inställningarna, och Mjuk står stilla." },
  { title: "På hemskärmen", body: "Mjuk kan läggas på telefonens hemskärm och öppnas då utan webbläsarens ramar, som en app." },
  { title: "Krisregler först", body: "Varje svar kontrolleras innan någon AI ser det. Vid tecken på kris visas var du får hjälp." },
  { title: "Ladda ner allt, ta bort allt", body: "Allt du sparat ligger samlat. Ett tryck för att ta med det, ett för att radera." },
  { title: "Lättläst och bildstöd", body: "Kortare frågor och bilder till för den som vill. Tillgänglighet enligt WCAG 2.2 AA." },
  { title: "Svenska och engelska", body: "Svenska är huvudspråket. Engelska finns för den som hellre pratar det." },
];

const PHASE_ORDER: Phase[] = ["dots1", "q1", "draft", "sent", "dots2", "q2", "done"];

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default class MjukPage extends React.Component<Record<string, never>, State> {
  state: State = {
    mode: "listen",
    phase: "done",
    paused: false,
    stories: "ready",
    q1n: 0,
    dn: 0,
    q2n: 0,
    userDraft: "",
  };

  private tos: Timer[] = [];
  private ints: ReturnType<typeof setInterval>[] = [];
  private storyTimers: Timer[] = [];
  private storyInterval: ReturnType<typeof setInterval> | null = null;
  private paused = false;
  private chatStarted = false;
  private storiesStarted = false;

  componentWillUnmount() {
    this.stop();
    this.storyTimers.forEach(clearTimeout);
    if (this.storyInterval) clearInterval(this.storyInterval);
  }

  // ----- chat -----
  private after(ms: number, fn: () => void) {
    this.tos.push(setTimeout(fn, ms));
  }

  private type(
    key: "q1n" | "dn" | "q2n",
    len: number,
    speed: number,
    phase: Phase,
    done: () => void,
  ) {
    let n = 0;
    this.setState({ phase, [key]: 0 } as Pick<State, "phase" | typeof key>);
    const id = setInterval(() => {
      n += 1;
      this.setState({ [key]: n } as Pick<State, typeof key>);
      if (n >= len) {
        clearInterval(id);
        done();
      }
    }, speed);
    this.ints.push(id);
  }

  private stop() {
    this.tos.forEach(clearTimeout);
    this.ints.forEach(clearInterval);
    this.tos = [];
    this.ints = [];
  }

  private play = () => {
    this.stop();
    this.setState({ phase: "dots1", q1n: 0, dn: 0, q2n: 0, userDraft: "" });
    this.after(900, () =>
      this.type("q1n", Q1.length, 36, "q1", () =>
        this.after(800, () =>
          this.type("dn", DRAFT.length, 24, "draft", () =>
            this.after(450, () => {
              this.setState({ phase: "sent" });
              this.after(650, () => {
                this.setState({ phase: "dots2" });
                this.after(1300, () =>
                  this.type("q2n", Q2.length, 34, "q2", () => {
                    this.setState({ phase: "done" });
                    if (!this.paused) this.after(4500, () => this.play());
                  }),
                );
              });
            }),
          ),
        ),
      ),
    );
  };

  private setChat = (el: HTMLDivElement | null) => {
    if (!el || this.chatStarted) return;
    this.chatStarted = true;
    if (prefersReducedMotion()) {
      this.paused = true;
      setTimeout(() => this.setState({ paused: true }), 0);
      return;
    }
    this.after(700, () => this.play());
  };

  private skip = () => {
    this.paused = true;
    this.stop();
    this.setState({ phase: "done", paused: true });
  };

  private resume = () => {
    this.paused = false;
    this.setState({ paused: false });
    this.play();
  };

  private onDraft = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (this.state.phase === "done") this.setState({ userDraft: e.target.value });
  };

  // ----- stories reveal -----
  private setStories = (el: HTMLDivElement | null) => {
    if (!el || this.storiesStarted || prefersReducedMotion()) return;
    this.storiesStarted = true;
    const cycle = () => {
      this.setState({ stories: "armed" });
      this.storyTimers.push(setTimeout(() => this.setState({ stories: "in" }), 650));
    };
    this.storyTimers.push(setTimeout(cycle, 900));
    this.storyInterval = setInterval(cycle, 9000);
  };

  // ----- derived values for the markup -----
  private renderVals() {
    const ph = this.state.phase;
    const at = (p: Phase) => PHASE_ORDER.indexOf(ph) >= PHASE_ORDER.indexOf(p);
    const bubbleBase =
      "margin: 0 0 0 auto; max-width: 78%; padding: 14px 18px; border-radius: 20px 20px 6px 20px; background: #F8DCC4; font-size: 17px; ";

    const mode = this.state.mode;
    const cur = MODES[mode];
    const modeKeys = Object.keys(MODES) as Mode[];
    const poseBase =
      "position: absolute; left: 0; bottom: -2%; width: 100%; height: auto; display: block; ";
    const segBase =
      "min-height: 44px; padding: 0 18px; border-radius: 999px; border: 0; font: inherit; font-size: 15px; font-weight: 500; cursor: pointer; white-space: nowrap; ";


    return {
      // hero
      poses: modeKeys.map((k) => ({
        src: MODES[k].img,
        alt: k === mode ? MODES[k].alt : "",
        hidden: k !== mode,
        style: poseBase + (k === mode ? "opacity: 1;" : "opacity: 0;"),
      })),
      heroLabel: cur.label,
      dotColor: cur.dot,
      states: modeKeys.map((k) => ({
        label: MODES[k].label,
        pressed: mode === k,
        pick: () => this.setState({ mode: k }),
        style:
          segBase +
          (mode === k
            ? "background: #2B1E16; color: #FFF4E8;"
            : "background: transparent; color: #2B1E16;"),
      })),
      features: FEATURES,
      // chat
      q1Text: ph === "q1" ? Q1.slice(0, this.state.q1n) : at("draft") ? Q1 : "",
      q2Text: ph === "q2" ? Q2.slice(0, this.state.q2n) : ph === "done" ? Q2 : "",
      dots1: ph === "dots1",
      dots2: ph === "dots2",
      caret1: ph === "q1",
      caret2: ph === "q2",
      bubbleStyle:
        bubbleBase +
        (at("sent")
          ? "opacity: 1; transform: none;"
          : "opacity: 0; transform: translateY(12px) scale(0.94);"),
      draftVal:
        ph === "draft"
          ? DRAFT.slice(0, this.state.dn)
          : ph === "done"
            ? this.state.userDraft
            : "",
      onDraft: this.onDraft,
      setChat: this.setChat,
      chatStatus:
        ph === "q1" || ph === "q2"
          ? "skriver…"
          : ph === "dots1" || ph === "dots2"
            ? "tänker…"
            : "",
      chatCtrl: this.state.paused ? this.resume : this.skip,
      chatCtrlLabel: this.state.paused ? "Spela igen" : "Pausa",
      setStories: this.setStories,
      storiesCls: this.state.stories,
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div className="mjuk" lang="sv">
    <div style={{ width: "100%", background: "#F6E9DA", color: "#2B1E16", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "18px", lineHeight: "1.55", overflowX: "hidden" }}>
      <header style={{ paddingTop: "88px", background: "#F6E9DA", borderBottom: "1px solid rgba(43,30,22,0.08)" }}>
        <nav aria-label="Mjuk" style={{ maxWidth: "1240px", margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
          <a href="#top" className="navlink soft" style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "32px", fontWeight: "700", letterSpacing: "-0.02em", lineHeight: "1" }}>mjuk</a>
          <p className="navtag" style={{ margin: "0 auto 0 4px", paddingLeft: "16px", borderLeft: "1px solid rgba(43,30,22,0.2)", fontSize: "14px", lineHeight: "1.3", color: "#6B5446" }}>En AI som lyssnar, från <a href="/" className="navlink" style={{ color: "#2B1E16", fontWeight: "600", textDecoration: "underline", textUnderlineOffset: "3px", textDecorationThickness: "1px" }}>SK Good Tech</a></p>
          <div className="navlinks" style={{ display: "flex", gap: "36px", fontSize: "16px" }}>
            <a href="#sa-funkar-det" className="navlink">Så funkar det</a>
            <a href="#funktioner" className="navlink">Funktioner</a>
            <a href="#integritet" className="navlink">Integritet</a>
            <a href="#organisationer" className="navlink">För organisationer</a>
          </div>
          <a href="mailto:sathvik@skgood.tech?subject=Demo%20av%20Mjuk" className="btn btn-ink" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 20px", borderRadius: "999px", background: "#2B1E16", color: "#FFF4E8", fontWeight: "700", fontSize: "16px", textDecoration: "none" }}>Boka en demo</a>
        </nav>
      </header>
      <section id="top" style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(32px, 5vw, 72px) 24px clamp(64px, 7vw, 104px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "clamp(48px, 6vw, 96px)" }}>
        <div className="enter" style={{ flex: "1 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "30px" }}>
          <h1 className="soft" style={{ margin: "0", fontWeight: "650", fontSize: "clamp(58px, 8.4vw, 128px)", lineHeight: "0.98", letterSpacing: "-0.03em" }}>
            <span style={{ display: "block" }}>Berätta om</span>
            <span style={{ display: "block" }}>din dag.</span>
            <span style={{ display: "block", paddingLeft: "clamp(24px, 6vw, 96px)", color: "#C65A28" }}>Mjuk lyssnar.</span>
          </h1>
          <p style={{ margin: "0", maxWidth: "36ch", fontSize: "clamp(19px, 1.5vw, 21px)", color: "#6B5446" }}>Prata eller skriv i din egen takt. Mjuk ställer en fråga i taget och gör en kort dagbok av det du berättar. Du kan också få tips från filmer, poddar och texter som andra i samma situation har delat i appen.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a href="mailto:sathvik@skgood.tech?subject=Demo%20av%20Mjuk" className="btn btn-ink" style={{ display: "inline-flex", alignItems: "center", minHeight: "54px", padding: "0 28px", borderRadius: "999px", background: "#2B1E16", color: "#FFF4E8", fontWeight: "700", textDecoration: "none" }}>Boka en demo</a>          </div>
          <p style={{ margin: "0", fontSize: "15px", color: "#6B5446" }}>Mjuk är en AI, ingen människa och ingen terapeut. Den ger inga råd.</p>
        </div>
        <div className="enter-2" style={{ flex: "0 1 460px", minWidth: "280px", position: "relative", margin: "0 auto" }}>
          <div style={{ position: "relative", width: "100%", aspectRatio: "0.8", borderRadius: "1000px 1000px 36px 36px", overflow: "hidden", background: "radial-gradient(ellipse 90% 70% at 50% 38%, #DECBC4 0%, #D3BBB4 55%, #C6ADA5 100%)", boxShadow: "0 0 0 10px #F4D27A, 0 0 0 11.5px rgba(43,30,22,0.15)" }}>
            {v.poses.map((p, pi) => (
              <React.Fragment key={pi}>
                <img src={p.src} alt={p.alt} aria-hidden={p.hidden} className="pose felt breathe" style={css(p.style)} />
              </React.Fragment>
            ))}
            <div role="status" style={{ position: "absolute", left: "50%", top: "11%", transform: "translateX(-50%)", display: "inline-flex", alignItems: "center", gap: "9px", padding: "7px 14px 7px 11px", borderRadius: "999px", background: "rgba(255,248,240,0.76)", backdropFilter: "blur(12px) saturate(150%)", WebkitBackdropFilter: "blur(12px) saturate(150%)", fontSize: "15px", fontWeight: "500", whiteSpace: "nowrap" }}><span aria-hidden="true" style={css(`width: 9px; height: 9px; border-radius: 50%; background: ${v.dotColor}; box-shadow: 0 0 0 1.5px #2B1E16`)}></span>{v.heroLabel}</div>
          </div>
          <div aria-hidden="true" style={{ position: "absolute", top: "-18px", left: "-34px", width: "136px", height: "136px" }}>
            <svg className="spin" width="136" height="136" viewBox="0 0 136 136" style={{ display: "block" }}>
              <circle cx="68" cy="68" r="66" fill="#C65A28"></circle>
              <circle cx="68" cy="68" r="58" fill="none" stroke="#FFF4E8" strokeWidth="1" strokeDasharray="2 4"></circle>
              <path id="stamp-ring" d="M68 68 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" fill="none"></path>
              <text fontFamily="Inter, sans-serif" fontSize="12.5" fontWeight="700" letterSpacing="2.6" fill="#FFF4E8">
                <textPath href="#stamp-ring">NU I DRIFT • EN AI SOM LYSSNAR •</textPath>
              </text>
            </svg>
          </div>
          <div role="group" aria-label="Visa Mjuks lägen" style={{ position: "absolute", left: "50%", bottom: "-28px", transform: "translateX(-50%)", display: "flex", gap: "4px", padding: "5px", borderRadius: "999px", background: "rgba(255,248,240,0.9)", backdropFilter: "blur(16px) saturate(160%)", WebkitBackdropFilter: "blur(16px) saturate(160%)", boxShadow: "0 12px 30px -12px rgba(110,47,23,0.4), inset 0 0 0 1px rgba(255,255,255,0.7)" }}>
            {v.states.map((s, si) => (
              <React.Fragment key={si}>
                <button type="button" className="seg" aria-pressed={s.pressed} onClick={s.pick} style={css(s.style)}>{s.label}</button>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
      <div aria-hidden="true" className="scallop-terra"></div>
      <section aria-label="I korthet" style={{ background: "#C65A28", color: "#FFF4E8" }}>
        <ul style={{ maxWidth: "1240px", margin: "0 auto", padding: "30px 24px 34px", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "20px 32px" }}>
          <li style={{ display: "flex", alignItems: "center", gap: "14px", fontWeight: "700", fontSize: "17px" }}><span aria-hidden="true" style={{ flex: "0 0 auto", width: "46px", height: "46px", borderRadius: "50%", boxShadow: "inset 0 0 0 1.5px rgba(255,244,232,0.7)", display: "grid", placeItems: "center" }}>
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFF4E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="3" width="6" height="11" rx="3"></rect>
    <path d="M5 11a7 7 0 0 0 14 0"></path>
    <path d="M12 18v3"></path>
  </svg>
</span>Prata eller skriv</li>
          <li style={{ display: "flex", alignItems: "center", gap: "14px", fontWeight: "700", fontSize: "17px" }}><span aria-hidden="true" style={{ flex: "0 0 auto", width: "46px", height: "46px", borderRadius: "50%", boxShadow: "inset 0 0 0 1.5px rgba(255,244,232,0.7)", display: "grid", placeItems: "center" }}>
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFF4E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"></path>
  </svg>
</span>En fråga i taget</li>
          <li style={{ display: "flex", alignItems: "center", gap: "14px", fontWeight: "700", fontSize: "17px" }}><span aria-hidden="true" style={{ flex: "0 0 auto", width: "46px", height: "46px", borderRadius: "50%", boxShadow: "inset 0 0 0 1.5px rgba(255,244,232,0.7)", display: "grid", placeItems: "center" }}>
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFF4E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12l4 4 10-10"></path>
  </svg>
</span>Du godkänner dagboken</li>
          <li style={{ display: "flex", alignItems: "center", gap: "14px", fontWeight: "700", fontSize: "17px" }}><span aria-hidden="true" style={{ flex: "0 0 auto", width: "46px", height: "46px", borderRadius: "50%", boxShadow: "inset 0 0 0 1.5px rgba(255,244,232,0.7)", display: "grid", placeItems: "center" }}>
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFF4E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4v11"></path>
    <path d="M7 10l5 5 5-5"></path>
    <path d="M5 20h14"></path>
  </svg>
</span>Ladda ner eller radera</li>
        </ul>
      </section>
      <section aria-label="Vad Mjuk är" style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(72px, 9vw, 136px) 24px clamp(48px, 6vw, 88px)" }}>
        <p className="soft" style={{ margin: "0", maxWidth: "21ch", fontWeight: "560", fontSize: "clamp(36px, 5vw, 76px)", lineHeight: "1.04", letterSpacing: "-0.022em" }}>Ingen chattbot som vet bäst. En lyssnare i filt, som frågar en gång till när du verkar ha mer att säga.</p>
        <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: "clamp(28px, 4vw, 56px)" }}>
          <p style={{ margin: "0", maxWidth: "34ch", color: "#6B5446", fontSize: "18px" }}>Byggd för unga och unga vuxna, med lättläst språk, stora ytor att trycka på och tal och text som lika bra vägar in.</p>
        </div>
      </section>
      <section id="sa-funkar-det" style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(40px, 6vw, 80px) 24px clamp(96px, 11vw, 160px)" }}>
        <h2 className="soft" style={{ margin: "0 0 clamp(48px, 6vw, 88px)", fontWeight: "650", fontSize: "clamp(42px, 5.6vw, 84px)", lineHeight: "0.98", letterSpacing: "-0.025em", maxWidth: "13ch" }}>Tre steg. Du bestämmer takten.</h2>
        <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column" }}>
          <li style={{ display: "flex", gap: "clamp(16px, 3vw, 40px)" }}>
            <div aria-hidden="true" style={{ flex: "0 0 52px", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span className="soft" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#C65A28", color: "#FFF4E8", display: "grid", placeItems: "center", fontSize: "24px", fontWeight: "700" }}>1</span>
              <span className="stitch" style={{ flex: "1 1 auto", width: "2px", marginTop: "10px" }}></span>
            </div>
            <div style={{ flex: "1 1 auto", minWidth: "0", display: "flex", flexWrap: "wrap", gap: "clamp(28px, 5vw, 72px)", paddingBottom: "clamp(64px, 8vw, 120px)" }}>
              <div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px", paddingTop: "8px" }}>
                <h3 className="soft" style={{ margin: "0", fontWeight: "620", fontSize: "clamp(30px, 3.2vw, 44px)", lineHeight: "1.02", letterSpacing: "-0.02em" }}>Prata eller skriv om din dag</h3>
                <p style={{ margin: "0", maxWidth: "40ch", color: "#6B5446" }}>Tryck på mikrofonen och börja prata, eller skriv om du hellre vill det. Mjuk lyssnar, bekräftar det du sagt och ställer en följdfråga. Orden dyker upp på skärmen medan du pratar, och du kan rätta dem innan de skickas. Inga råd, inga tester, ingen tom ruta att stirra på.</p>
              </div>
              <div style={{ flex: "1.35 1 480px", minWidth: "0", background: "#F0C4BC", borderRadius: "36px", padding: "clamp(18px, 3vw, 40px)" }}>
                <div ref={v.setChat} style={{ background: "#FFF8F0", borderRadius: "26px 26px 26px 8px", padding: "clamp(22px, 3vw, 36px)", display: "flex", flexDirection: "column", gap: "20px", boxShadow: "0 24px 50px -36px rgba(122,52,40,0.55)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ width: "46px", height: "46px", borderRadius: "50%", overflow: "hidden", background: "#D3BBB4", display: "block" }}>
                      <img src="/mjuk/mjuk-fragar.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 38%", transform: "scale(1.35)", display: "block" }} />
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: "700" }}>Mjuk</span>
                    <span style={{ fontSize: "13px", padding: "2px 8px", borderRadius: "6px", background: "#F0C4BC", color: "#6A2E28" }}>AI</span>
                    <span aria-hidden="true" style={{ fontSize: "14px", color: "#6B5446" }}>{v.chatStatus}</span>
                    <button type="button" className="btn btn-line" onClick={v.chatCtrl} style={{ marginLeft: "auto", minHeight: "44px", padding: "0 16px", borderRadius: "999px", border: "0", background: "transparent", boxShadow: "inset 0 0 0 1.5px rgba(43,30,22,0.25)", font: "inherit", fontSize: "14px", fontWeight: "500", color: "#2B1E16", cursor: "pointer" }}>{v.chatCtrlLabel}</button>
                  </div>
                  <p className="calm" style={{ margin: "0", position: "relative", fontWeight: "520", fontSize: "clamp(26px, 2.6vw, 34px)", lineHeight: "1.12", letterSpacing: "-0.02em" }}>
                    <span style={{ color: "transparent" }}>Hur var det i skolan i dag?</span>
                    <span aria-hidden="true" style={{ position: "absolute", inset: "0" }}>{v.dots1 && (
  <>
    <span className="dots">
      <span></span>
      <span></span>
      <span></span>
    </span>
  </>
)}{v.q1Text}{v.caret1 && (
  <>
    <span className="caret"></span>
  </>
)}</span>
                  </p>
                  <p className="pop" style={css(v.bubbleStyle)}>Rätt okej. Men hissen var trasig igen, så jag missade början av första lektionen.</p>
                  <p className="calm" style={{ margin: "0", position: "relative", fontWeight: "480", fontSize: "clamp(22px, 2.2vw, 28px)", lineHeight: "1.18", letterSpacing: "-0.015em" }}>
                    <span style={{ color: "transparent" }}>Det låter tröttsamt. Hur kändes det när du kom in sent?</span>
                    <span aria-hidden="true" style={{ position: "absolute", inset: "0" }}>{v.dots2 && (
  <>
    <span className="dots">
      <span></span>
      <span></span>
      <span></span>
    </span>
  </>
)}{v.q2Text}{v.caret2 && (
  <>
    <span className="caret"></span>
  </>
)}</span>
                  </p>
                  <form aria-label="Svara Mjuk" style={{ display: "flex", alignItems: "center", gap: "10px", margin: "0" }}>
                    <label htmlFor="svar" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Ditt svar</label>
                    <input id="svar" type="text" value={v.draftVal} onChange={v.onDraft} placeholder="Skriv här, eller tryck på mikrofonen" style={{ flex: "1 1 auto", minWidth: "0", minHeight: "54px", padding: "0 20px", borderRadius: "999px", border: "1.5px solid rgba(43,30,22,0.22)", background: "#FFFFFF", font: "inherit", fontSize: "16px", color: "#2B1E16" }} />
                    <button type="button" className="btn" aria-label="Prata med Mjuk" style={{ flex: "0 0 auto", width: "54px", height: "54px", borderRadius: "50%", border: "0", background: "#F2873A", boxShadow: "inset 0 0 0 2px #2B1E16, 0 0 0 6px rgba(242,135,58,0.25)", display: "grid", placeItems: "center", cursor: "pointer" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2B1E16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="3" width="6" height="11" rx="3"></rect>
                        <path d="M5 11a7 7 0 0 0 14 0"></path>
                        <path d="M12 18v3"></path>
                      </svg>
                    </button>
                  </form>
                  <p style={{ margin: "-6px 0 0", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 14px", fontSize: "14px", color: "#6B5446" }}>
                    <span>Dina ord dyker upp här medan du pratar.</span>
                    <button type="button" className="btn" style={{ minHeight: "32px", padding: "0 2px", border: "0", background: "transparent", font: "inherit", fontSize: "14px", fontWeight: "600", color: "#2B1E16", textDecoration: "underline", textUnderlineOffset: "3px", cursor: "pointer" }}>Rätta orden</button>
                  </p>
                </div>
              </div>
            </div>
          </li>
          <li style={{ display: "flex", gap: "clamp(16px, 3vw, 40px)" }}>
            <div aria-hidden="true" style={{ flex: "0 0 52px", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span className="soft" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#C65A28", color: "#FFF4E8", display: "grid", placeItems: "center", fontSize: "24px", fontWeight: "700" }}>2</span>
              <span className="stitch" style={{ flex: "1 1 auto", width: "2px", marginTop: "10px" }}></span>
            </div>
            <div style={{ flex: "1 1 auto", minWidth: "0", display: "flex", flexWrap: "wrap", gap: "clamp(28px, 5vw, 72px)", paddingBottom: "clamp(64px, 8vw, 120px)" }}>
              <div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px", paddingTop: "8px" }}>
                <h3 className="soft" style={{ margin: "0", fontWeight: "620", fontSize: "clamp(30px, 3.2vw, 44px)", lineHeight: "1.02", letterSpacing: "-0.02em" }}>Läs, ändra och godkänn dagens sida</h3>
                <p style={{ margin: "0", maxWidth: "40ch", color: "#6B5446" }}>När du är klar blir samtalet en kort sammanfattning i jag-form. Den är ett förslag: du ändrar det som inte stämmer, och inget sparas förrän du säger ja.</p>
              </div>
              <div style={{ flex: "1.35 1 480px", minWidth: "0", background: "#F4D27A", borderRadius: "36px", padding: "clamp(18px, 3vw, 40px)", display: "flex", flexDirection: "column", gap: "18px" }}>
                <div style={{ background: "#FFFAF4", borderRadius: "8px 8px 26px 26px", boxShadow: "0 24px 50px -36px rgba(122,80,10,0.6)", overflow: "hidden", transform: "rotate(-0.8deg)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap", padding: "22px clamp(22px, 3vw, 36px) 18px", borderBottom: "2px solid rgba(198,90,40,0.45)" }}>
                    <p style={{ margin: "0", display: "flex", gap: "12px", alignItems: "baseline" }}>
                      <span className="soft" style={{ fontSize: "24px", fontWeight: "650", letterSpacing: "-0.02em" }}>Dagbok</span>
                      <span style={{ fontSize: "15px", color: "#6B5446" }}>torsdag 27 november</span>
                    </p>
                    <p style={{ margin: "0", fontSize: "14px", padding: "3px 10px", borderRadius: "6px", background: "#F8DCC4", color: "#6E2F17" }}>Utkast</p>
                  </div>
                  <p className="calm" style={{ margin: "0", padding: "12px clamp(22px, 3vw, 36px) 28px", fontWeight: "420", fontSize: "clamp(20px, 1.9vw, 24px)", lineHeight: "44px", letterSpacing: "-0.005em", background: "repeating-linear-gradient(to bottom, transparent 0 43px, rgba(43,30,22,0.1) 43px 44px)", backgroundPosition: "0 12px" }}>Hissen var trasig igen och jag kom in sent. Det störde mig mer än jag trodde. På eftermiddagen gick det bättre, Sara hjälpte mig med labben och vi skrattade åt hela grejen.</p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
                  <button type="button" className="btn btn-line" style={{ minHeight: "48px", padding: "0 20px", borderRadius: "999px", border: "0", background: "transparent", boxShadow: "inset 0 0 0 1.5px rgba(43,30,22,0.5)", font: "inherit", fontSize: "16px", fontWeight: "500", color: "#2B1E16", cursor: "pointer" }}>Ändra</button>
                  <button type="button" className="btn btn-ink" style={{ minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "0", background: "#2B1E16", font: "inherit", fontSize: "16px", fontWeight: "700", color: "#FFF4E8", cursor: "pointer" }}>Spara i dagboken</button>
                  <span style={{ fontSize: "15px", color: "#4A3324", paddingLeft: "4px" }}>Inget sparas förrän du säger ja.</span>
                </div>
              </div>
            </div>
          </li>
          <li style={{ display: "flex", gap: "clamp(16px, 3vw, 40px)" }}>
            <div aria-hidden="true" style={{ flex: "0 0 52px", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span className="soft" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#C65A28", color: "#FFF4E8", display: "grid", placeItems: "center", fontSize: "24px", fontWeight: "700" }}>3</span>
            </div>
            <div style={{ flex: "1 1 auto", minWidth: "0", display: "flex", flexWrap: "wrap", gap: "clamp(28px, 5vw, 72px)" }}>
              <div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px", paddingTop: "8px" }}>
                <h3 className="soft" style={{ margin: "0", fontWeight: "620", fontSize: "clamp(30px, 3.2vw, 44px)", lineHeight: "1.02", letterSpacing: "-0.02em" }}>Hitta berättelser från andra som varit där</h3>
                <p style={{ margin: "0", maxWidth: "40ch", color: "#6B5446" }}>Under fliken För dig visar Mjuk filmer, poddar och tips från människor i samma situation, utifrån det du själv har berättat. Innehållet kommer både från människor med egen erfarenhet och från myndigheter, ideella organisationer och andra aktörer i civilsamhället. Där står också nästa träff hos organisationen. Öppnar du en berättelse får du hela texten i kapitel, med källan angiven, och kan markera ”Det här hjälpte mig”.</p>
              </div>
              <div style={{ flex: "1.35 1 480px", minWidth: "0", background: "#F7C9A3", borderRadius: "36px", padding: "clamp(18px, 3vw, 40px)" }}>
                <div ref={v.setStories} style={{ background: "#FFF8F0", borderRadius: "26px", padding: "clamp(18px, 2.4vw, 28px) clamp(20px, 2.6vw, 32px)", boxShadow: "0 24px 50px -36px rgba(122,59,28,0.6)" }}>
                  <p className={`rv d0 ${v.storiesCls}`} style={{ margin: "0 0 10px", fontSize: "16px", color: "#6B5446" }}>Du sa <span className="soft" style={{ fontSize: "23px", fontWeight: "600", color: "#C65A28", letterSpacing: "-0.01em" }}>”kom in sent”</span></p>
                  <a href="#sa-funkar-det" className={`note rv d1 ${v.storiesCls}`} style={{ display: "flex", gap: "18px", alignItems: "center", padding: "14px", margin: "0 -14px", textDecoration: "none", color: "#2B1E16", borderRadius: "18px" }}>
                    <span aria-hidden="true" style={{ flex: "0 0 auto", width: "104px", height: "70px", borderRadius: "14px", background: "radial-gradient(ellipse at 50% 40%, #DECBC4, #C6ADA5)", display: "grid", placeItems: "center" }}>
                      <span style={{ width: "34px", height: "34px", borderRadius: "50%", background: "rgba(255,248,240,0.9)", display: "grid", placeItems: "center" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="#2B1E16">
                          <path d="M7 4v16l13-8z"></path>
                        </svg>
                      </span>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
                      <span style={{ display: "flex", gap: "10px", fontSize: "14px", color: "#6B5446" }}>
                        <span>Film, 3 min</span>
                        <span>Exempel</span>
                      </span>
                      <span className="calm" style={{ fontSize: "20px", fontWeight: "500", lineHeight: "1.2", letterSpacing: "-0.01em" }}>”Jag mejlar läraren innan, så slipper jag förklara i dörren”</span>
                    </span>
                  </a>
                  <a href="#sa-funkar-det" className={`note rv d2 ${v.storiesCls}`} style={{ display: "flex", gap: "18px", alignItems: "center", padding: "14px", margin: "0 -14px", textDecoration: "none", color: "#2B1E16", borderRadius: "18px" }}>
                    <span aria-hidden="true" style={{ flex: "0 0 auto", width: "104px", height: "70px", display: "grid", placeItems: "center" }}>
                      <span style={{ width: "70px", height: "70px", borderRadius: "50%", background: "#F0C4BC", display: "grid", placeItems: "center" }}>
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#6A2E28" strokeWidth="2" strokeLinecap="round">
                          <path d="M3 14v-2a9 9 0 0 1 18 0v2"></path>
                          <rect x="3" y="14" width="4" height="6" rx="1.5"></rect>
                          <rect x="17" y="14" width="4" height="6" rx="1.5"></rect>
                        </svg>
                      </span>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
                      <span style={{ display: "flex", gap: "10px", fontSize: "14px", color: "#6B5446" }}>
                        <span>Podd, 12 min</span>
                        <span>Exempel</span>
                      </span>
                      <span className="calm" style={{ fontSize: "20px", fontWeight: "500", lineHeight: "1.2", letterSpacing: "-0.01em" }}>Att be om anpassningar utan att känna sig jobbig</span>
                    </span>
                  </a>
                  <a href="#sa-funkar-det" className={`note rv d3 ${v.storiesCls}`} style={{ display: "flex", gap: "18px", alignItems: "center", padding: "14px", margin: "0 -14px", textDecoration: "none", color: "#2B1E16", borderRadius: "18px" }}>
                    <span aria-hidden="true" style={{ flex: "0 0 auto", width: "104px", height: "70px", display: "grid", placeItems: "center" }}>
                      <span style={{ width: "62px", height: "70px", borderRadius: "31px 31px 10px 10px", background: "#4A5A2A", display: "grid", placeItems: "center" }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F4D27A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 18h6"></path>
                          <path d="M10 21h4"></path>
                          <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"></path>
                        </svg>
                      </span>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
                      <span style={{ display: "flex", gap: "10px", fontSize: "14px", color: "#6B5446" }}>
                        <span>Tips</span>
                        <span>Exempel</span>
                      </span>
                      <span className="calm" style={{ fontSize: "20px", fontWeight: "500", lineHeight: "1.2", letterSpacing: "-0.01em" }}>Så felanmäler du en trasig hiss, och vem som ska svara</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </li>
        </ol>
      </section>
      <section id="sok" aria-labelledby="sok-rubrik" style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px clamp(96px, 11vw, 152px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "clamp(40px, 6vw, 104px)" }}>
        <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
          <h2 id="sok-rubrik" className="soft" style={{ margin: "0", maxWidth: "12ch", fontWeight: "650", fontSize: "clamp(42px, 5.6vw, 84px)", lineHeight: "0.98", letterSpacing: "-0.025em" }}>Fråga, så letar Mjuk bland godkända källor.</h2>
          <p style={{ margin: "0", maxWidth: "42ch", color: "#6B5446" }}>Det finns ingen söksida. Du frågar med egna ord i chatten, och Mjuk letar bara hos organisationer som vårt team har godkänt, till exempel 1177 och UMO. Det som hittas visas som kort med organisationens egna ord och en länk dit. Mjuk skriver inget eget svar och ger inga råd.</p>
          <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
            <li style={{ display: "flex", gap: "14px", alignItems: "baseline" }}><span aria-hidden="true" style={{ flex: "0 0 auto", width: "8px", height: "8px", borderRadius: "50%", background: "#C65A28", position: "relative", top: "-2px" }}></span>Börja med ”Hitta information”, så frågar Mjuk vad du vill hitta.</li>
            <li style={{ display: "flex", gap: "14px", alignItems: "baseline" }}><span aria-hidden="true" style={{ flex: "0 0 auto", width: "8px", height: "8px", borderRadius: "50%", background: "#C65A28", position: "relative", top: "-2px" }}></span>Mitt i ett samtal kan Mjuk erbjuda sig att leta. Inget söks förrän du har sagt ja.</li>
            <li style={{ display: "flex", gap: "14px", alignItems: "baseline" }}><span aria-hidden="true" style={{ flex: "0 0 auto", width: "8px", height: "8px", borderRadius: "50%", background: "#C65A28", position: "relative", top: "-2px" }}></span>Ett till tre kort från 28 godkända källor, inte andras filmer och poddar.</li>
          </ul>
          <div aria-label="Exempel på hur Mjuk erbjuder sig att leta" style={{ maxWidth: "440px", background: "#FFF8F0", borderRadius: "26px 26px 26px 8px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 24px 50px -36px rgba(122,52,40,0.45)" }}>
            <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "#6B5446" }}><span aria-hidden="true" style={{ width: "26px", height: "26px", borderRadius: "50%", overflow: "hidden", background: "#D3BBB4", flex: "0 0 auto" }}>
  <img src="/mjuk/mjuk-fragar.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 38%", transform: "scale(1.35)", display: "block" }} />
</span>Mjuk kan också fråga själv, mitt i samtalet</p>
            <p className="calm" style={{ margin: "0", fontWeight: "500", fontSize: "20px", lineHeight: "1.2", letterSpacing: "-0.015em" }}>Vill du att jag letar upp vad som står om färdtjänst?</p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ minHeight: "40px", padding: "0 16px", borderRadius: "999px", background: "#2B1E16", color: "#FFF4E8", fontSize: "15px", fontWeight: "600", display: "inline-flex", alignItems: "center" }}>Ja, leta</span>
              <span style={{ minHeight: "40px", padding: "0 16px", borderRadius: "999px", boxShadow: "inset 0 0 0 1.5px rgba(43,30,22,0.3)", fontSize: "15px", fontWeight: "500", display: "inline-flex", alignItems: "center" }}>Nej tack</span>
            </div>
          </div>
        </div>
        <div style={{ flex: "0 0 auto", margin: "0 auto", padding: "10px", borderRadius: "52px", background: "#2B1E16", boxShadow: "0 40px 70px -40px rgba(110,47,23,0.6)" }}>
          <div style={{ width: "300px", height: "620px", borderRadius: "42px", overflow: "hidden", background: "#FFF8F0", display: "flex", flexDirection: "column", padding: "24px 16px 18px", boxSizing: "border-box", gap: "12px" }}>
            <p style={{ margin: "0 2px", display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ width: "34px", height: "34px", borderRadius: "50%", overflow: "hidden", background: "#D3BBB4", display: "block" }}>
                <img src="/mjuk/mjuk-fragar.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 38%", transform: "scale(1.35)", display: "block" }} />
              </span>
              <span style={{ fontSize: "15px", fontWeight: "700" }}>Mjuk</span>
              <span style={{ fontSize: "12px", padding: "2px 7px", borderRadius: "6px", background: "#F0C4BC", color: "#6A2E28" }}>AI</span>
              <span style={{ marginLeft: "auto", fontSize: "12px", color: "#6B5446" }}>Bara godkända källor</span>
            </p>
            <div aria-hidden="true" style={{ display: "flex", gap: "6px", flexWrap: "wrap", fontSize: "12px" }}>
              <span style={{ padding: "6px 11px", borderRadius: "999px", background: "#F8DCC4" }}>Det har varit en tung dag</span>
              <span style={{ padding: "6px 11px", borderRadius: "999px", background: "#2B1E16", color: "#FFF4E8", fontWeight: "600" }}>Hitta information</span>
            </div>
            <p className="calm" style={{ margin: "4px 2px 0", fontWeight: "520", fontSize: "22px", lineHeight: "1.15", letterSpacing: "-0.015em" }}>Vad vill du hitta?</p>
            <p style={{ margin: "0 0 0 auto", maxWidth: "84%", padding: "10px 14px", borderRadius: "18px 18px 6px 18px", background: "#F8DCC4", fontSize: "14px", lineHeight: "1.4" }}>Hur söker man färdtjänst?</p>
            <p className="calm" style={{ margin: "0 2px", fontWeight: "480", fontSize: "18px", lineHeight: "1.2", letterSpacing: "-0.01em" }}>Det här hittade jag hos 1177.</p>
            <div style={{ padding: "14px", borderRadius: "18px", background: "#FFFFFF", boxShadow: "inset 0 0 0 1.5px rgba(43,30,22,0.1)", display: "flex", flexDirection: "column", gap: "6px" }}>
              <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.02em", color: "#6E2F17" }}>1177</p>
              <p style={{ margin: "0", fontSize: "15px", fontWeight: "600", lineHeight: "1.3" }}>Färdtjänst</p>
              <blockquote cite="https://www.1177.se/sa-fungerar-varden/sjukresor-och-fardtjanst/fardtjanst/" style={{ margin: "0", paddingLeft: "10px", borderLeft: "2px solid #F4D27A", fontSize: "13px", lineHeight: "1.45", color: "#4A3324" }}>Du ansöker om färdtjänst hos kommunen. Oftast finns en färdtjänsthandläggare som kan hjälpa dig med ansökningen.</blockquote>
              <p style={{ margin: "4px 0 0", display: "flex", justifyContent: "space-between", gap: "8px", fontSize: "13px" }}>
                <a href="https://www.1177.se/sa-fungerar-varden/sjukresor-och-fardtjanst/fardtjanst/" target="_blank" rel="noopener noreferrer" style={{ fontWeight: "600", textDecoration: "underline", textUnderlineOffset: "3px" }}>Läs hos 1177</a>
                <span style={{ color: "#6B5446" }}>Hämtad 28 nov 2026</span>
              </p>
            </div>
            <p className="calm" style={{ margin: "0 2px", fontWeight: "480", fontSize: "18px", lineHeight: "1.2", letterSpacing: "-0.01em" }}>Vad tänker du om det?</p>
            <div aria-hidden="true" style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ flex: "1 1 auto", minHeight: "46px", padding: "0 16px", borderRadius: "999px", background: "#FFFFFF", boxShadow: "inset 0 0 0 1.5px rgba(43,30,22,0.16)", display: "flex", alignItems: "center", fontSize: "14px", color: "#6B5446" }}>Skriv till Mjuk</span>
              <span style={{ flex: "0 0 auto", width: "46px", height: "46px", borderRadius: "50%", background: "#F2873A", boxShadow: "inset 0 0 0 2px #2B1E16", display: "grid", placeItems: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2B1E16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="3" width="6" height="11" rx="3"></rect>
                  <path d="M5 11a7 7 0 0 0 14 0"></path>
                  <path d="M12 18v3"></path>
                </svg>
              </span>
            </div>
          </div>
        </div>
      </section>
      <section id="appen" aria-labelledby="appen-rubrik" style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px clamp(96px, 11vw, 152px)" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px 40px", marginBottom: "clamp(36px, 4vw, 56px)" }}>
          <h2 id="appen-rubrik" className="soft" style={{ margin: "0", maxWidth: "13ch", fontWeight: "650", fontSize: "clamp(42px, 5.6vw, 84px)", lineHeight: "0.98", letterSpacing: "-0.025em" }}>Så ser Mjuk ut i telefonen.</h2>
          <p style={{ margin: "0", maxWidth: "36ch", color: "#6B5446" }}>Fyra flikar, stora knappar och en sak i taget. Skärmarna är skisser och ändras när funktionerna är bestämda.</p>
        </div>
        <ul style={{ listStyle: "none", margin: "0 -24px", padding: "8px 24px 24px", display: "flex", gap: "24px", overflowX: "auto", scrollSnapType: "x mandatory", scrollPadding: "0 24px" }}>
          <li style={{ flex: "0 0 280px", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div role="img" aria-label="Startskärm: Mjuk frågar om du vill berätta om din dag, med en stor mikrofonknapp" style={{ padding: "10px", borderRadius: "52px", background: "#2B1E16", boxShadow: "0 40px 70px -40px rgba(110,47,23,0.6)" }}>
              <div style={{ height: "600px", borderRadius: "42px", overflow: "hidden", background: "#FFF8F0", display: "flex", flexDirection: "column" }}>
                <div style={{ padding: "26px 20px 0", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "14px", flex: "1 1 auto", minHeight: "0", overflow: "hidden" }}>
                  <p style={{ margin: "0", fontSize: "13px", color: "#6B5446" }}>torsdag 27 november</p>
                  <span style={{ width: "150px", height: "170px", borderRadius: "1000px 1000px 18px 18px", overflow: "hidden", background: "#D3BBB4", boxShadow: "0 0 0 5px #F4D27A", display: "block" }}>
                    <img src="/mjuk/mjuk-lyssnar.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
                  </span>
                  <p className="soft" style={{ margin: "6px 0 0", fontSize: "25px", fontWeight: "620", lineHeight: "1.1", letterSpacing: "-0.02em" }}>Hej! Vill du berätta om din dag?</p>
                  <span style={{ marginTop: "8px", width: "84px", height: "84px", borderRadius: "50%", background: "#F2873A", boxShadow: "inset 0 0 0 2px #2B1E16, 0 0 0 8px rgba(242,135,58,0.22)", display: "grid", placeItems: "center" }}>
                    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2B1E16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="3" width="6" height="11" rx="3"></rect>
                      <path d="M5 11a7 7 0 0 0 14 0"></path>
                      <path d="M12 18v3"></path>
                    </svg>
                  </span>
                  <p style={{ margin: "0", fontSize: "14px", fontWeight: "500" }}>Tryck och prata</p>
                  <p style={{ margin: "0 0 14px", fontSize: "14px", color: "#6B5446", textDecoration: "underline", textUnderlineOffset: "4px" }}>Skriv istället</p>
                </div>
                <nav aria-label="Appens flikar" style={{ flex: "0 0 auto", marginTop: "auto", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", padding: "10px 6px 14px", borderTop: "1px solid rgba(43,30,22,0.08)", background: "rgba(255,248,240,0.92)" }}>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "700", color: "#C65A28" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C65A28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <rect x="9" y="3" width="6" height="11" rx="3"></rect>
  <path d="M5 11a7 7 0 0 0 14 0"></path>
  <path d="M12 18v3"></path>
</svg>Prata</span>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "500", color: "#6B5446" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B5446" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"></path>
  <path d="M9 9h6M9 13h6"></path>
</svg>Dagbok</span>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "500", color: "#6B5446" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B5446" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"></path>
</svg>För dig</span>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "500", color: "#6B5446" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B5446" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="12" cy="8" r="4"></circle>
  <path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"></path>
</svg>Du</span>
                </nav>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "0 6px" }}>
              <h3 className="soft" style={{ margin: "0", fontWeight: "620", fontSize: "24px", lineHeight: "1.1", letterSpacing: "-0.02em" }}>Start</h3>
              <p style={{ margin: "0", fontSize: "16px", color: "#6B5446" }}>En knapp för att prata, en länk för att skriva.</p>
            </div>
          </li>
          <li style={{ flex: "0 0 280px", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div role="img" aria-label="Dagboken med en veckorad och tre korta sidor" style={{ padding: "10px", borderRadius: "52px", background: "#2B1E16", boxShadow: "0 40px 70px -40px rgba(110,47,23,0.6)" }}>
              <div style={{ height: "600px", borderRadius: "42px", overflow: "hidden", background: "#FFF8F0", display: "flex", flexDirection: "column" }}>
                <div style={{ padding: "26px 16px 0", display: "flex", flexDirection: "column", gap: "14px", flex: "1 1 auto", minHeight: "0", overflow: "hidden", background: "#F6E9DA" }}>
                  <p className="soft" style={{ margin: "0 4px", fontSize: "30px", fontWeight: "650", letterSpacing: "-0.02em" }}>Dagbok</p>
                  <div aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", padding: "10px 8px", borderRadius: "16px", background: "#FFF8F0", fontSize: "12px", color: "#6B5446" }}>
                    <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "5px" }}>mån<span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#C65A28" }}></span></span>
                    <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "5px" }}>tis<span style={{ width: "7px", height: "7px", borderRadius: "50%", boxShadow: "inset 0 0 0 1.5px #C65A28" }}></span></span>
                    <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "5px" }}>ons<span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#C65A28" }}></span></span>
                    <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "5px", color: "#2B1E16", fontWeight: "700" }}>tor<span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#C65A28" }}></span></span>
                    <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "5px" }}>fre<span style={{ width: "7px", height: "7px", borderRadius: "50%", boxShadow: "inset 0 0 0 1.5px rgba(43,30,22,0.25)" }}></span></span>
                  </div>
                  <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
                    <li style={{ padding: "14px 16px", borderRadius: "18px", background: "#FFFFFF", boxShadow: "0 1px 0 rgba(43,30,22,0.05)" }}>
                      <p style={{ margin: "0 0 4px", display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#6B5446" }}>
                        <span>torsdag 27 nov</span>
                        <span style={{ padding: "1px 8px", borderRadius: "6px", background: "#F8DCC4", color: "#6E2F17" }}>Ny</span>
                      </p>
                      <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.45", display: "-webkit-box", WebkitLineClamp: "2", WebkitBoxOrient: "vertical", overflow: "hidden" }}>Hissen var trasig igen och jag kom in sent. Det störde mig mer än jag trodde.</p>
                    </li>
                    <li style={{ padding: "14px 16px", borderRadius: "18px", background: "#FFFFFF", boxShadow: "0 1px 0 rgba(43,30,22,0.05)" }}>
                      <p style={{ margin: "0 0 4px", display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#6B5446" }}>
                        <span>onsdag 26 nov</span>
                      </p>
                      <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.45", display: "-webkit-box", WebkitLineClamp: "2", WebkitBoxOrient: "vertical", overflow: "hidden" }}>Vi hade prov i svenska. Det gick bättre än jag trodde, och jag fick sitta i ett eget rum.</p>
                    </li>
                    <li style={{ padding: "14px 16px", borderRadius: "18px", background: "#FFFFFF", boxShadow: "0 1px 0 rgba(43,30,22,0.05)" }}>
                      <p style={{ margin: "0 0 4px", display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#6B5446" }}>
                        <span>måndag 24 nov</span>
                      </p>
                      <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.45", display: "-webkit-box", WebkitLineClamp: "2", WebkitBoxOrient: "vertical", overflow: "hidden" }}>Trött efter helgen. Pratade med mamma om sommarjobbet.</p>
                    </li>
                  </ul>
                </div>
                <nav aria-label="Appens flikar" style={{ flex: "0 0 auto", marginTop: "auto", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", padding: "10px 6px 14px", borderTop: "1px solid rgba(43,30,22,0.08)", background: "rgba(255,248,240,0.92)" }}>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "500", color: "#6B5446" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B5446" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <rect x="9" y="3" width="6" height="11" rx="3"></rect>
  <path d="M5 11a7 7 0 0 0 14 0"></path>
  <path d="M12 18v3"></path>
</svg>Prata</span>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "700", color: "#C65A28" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C65A28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"></path>
  <path d="M9 9h6M9 13h6"></path>
</svg>Dagbok</span>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "500", color: "#6B5446" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B5446" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"></path>
</svg>För dig</span>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "500", color: "#6B5446" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B5446" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="12" cy="8" r="4"></circle>
  <path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"></path>
</svg>Du</span>
                </nav>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "0 6px" }}>
              <h3 className="soft" style={{ margin: "0", fontWeight: "620", fontSize: "24px", lineHeight: "1.1", letterSpacing: "-0.02em" }}>Dagbok</h3>
              <p style={{ margin: "0", fontSize: "16px", color: "#6B5446" }}>Dagens sida och veckan i korthet.</p>
            </div>
          </li>
          <li style={{ flex: "0 0 280px", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div role="img" aria-label="För dig-fliken med nästa träff, en film och en podd" style={{ padding: "10px", borderRadius: "52px", background: "#2B1E16", boxShadow: "0 40px 70px -40px rgba(110,47,23,0.6)" }}>
              <div style={{ height: "600px", borderRadius: "42px", overflow: "hidden", background: "#FFF8F0", display: "flex", flexDirection: "column" }}>
                <div style={{ padding: "26px 16px 0", display: "flex", flexDirection: "column", gap: "12px", flex: "1 1 auto", minHeight: "0", overflow: "hidden" }}>
                  <p className="soft" style={{ margin: "0 4px", fontSize: "30px", fontWeight: "650", letterSpacing: "-0.02em" }}>För dig</p>
                  <p style={{ margin: "-6px 4px 0", fontSize: "13px", color: "#6B5446" }}>Utifrån det du berättat den här veckan</p>
                  <div aria-hidden="true" style={{ display: "flex", gap: "6px", fontSize: "13px" }}>
                    <span style={{ padding: "6px 12px", borderRadius: "999px", background: "#2B1E16", color: "#FFF4E8" }}>Allt</span>
                    <span style={{ padding: "6px 12px", borderRadius: "999px", background: "#F8DCC4" }}>Film</span>
                    <span style={{ padding: "6px 12px", borderRadius: "999px", background: "#F8DCC4" }}>Podd</span>
                    <span style={{ padding: "6px 12px", borderRadius: "999px", background: "#F8DCC4" }}>Tips</span>
                  </div>
                  <p style={{ margin: "2px 4px -6px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.02em", color: "#6E2F17" }}>Nästa träff</p>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "10px 12px", borderRadius: "18px", background: "#F4D27A" }}>
                    <span aria-hidden="true" style={{ flex: "0 0 auto", width: "40px", height: "40px", borderRadius: "12px", background: "#FFF8F0", display: "grid", placeItems: "center" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2B1E16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="5" width="18" height="12" rx="2"></rect>
                        <path d="M8 21h8"></path>
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", minWidth: "0" }}>
                      <span style={{ fontSize: "14px", fontWeight: "600", lineHeight: "1.3" }}>Digitalt Häng</span>
                      <span style={{ fontSize: "12px", color: "#5A4210" }}><b>onsdag 19:00</b> · Ingen anmälan · Google Meet</span>
                    </span>
                  </div>
                  <div style={{ borderRadius: "20px", overflow: "hidden", background: "#FFFFFF" }}>
                    <div aria-hidden="true" style={{ height: "96px", background: "radial-gradient(ellipse at 50% 40%, #DECBC4, #C6ADA5)", display: "grid", placeItems: "center" }}>
                      <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgba(255,248,240,0.9)", display: "grid", placeItems: "center" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="#2B1E16">
                          <path d="M7 4v16l13-8z"></path>
                        </svg>
                      </span>
                    </div>
                    <p style={{ margin: "0", padding: "10px 14px 0", fontSize: "12px", color: "#6B5446" }}>Film, 3 min</p>
                    <p className="calm" style={{ margin: "0", padding: "2px 14px 14px", fontSize: "16px", fontWeight: "520", lineHeight: "1.25" }}>”Jag mejlar läraren innan, så slipper jag förklara i dörren”</p>
                  </div>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "10px", borderRadius: "18px", background: "#FFFFFF" }}>
                    <span aria-hidden="true" style={{ flex: "0 0 auto", width: "52px", height: "52px", borderRadius: "50%", background: "#F0C4BC", display: "grid", placeItems: "center" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6A2E28" strokeWidth="2" strokeLinecap="round">
                        <path d="M3 14v-2a9 9 0 0 1 18 0v2"></path>
                        <rect x="3" y="14" width="4" height="6" rx="1.5"></rect>
                        <rect x="17" y="14" width="4" height="6" rx="1.5"></rect>
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", minWidth: "0" }}>
                      <span style={{ fontSize: "12px", color: "#6B5446" }}>Podd, 12 min</span>
                      <span style={{ fontSize: "14px", fontWeight: "500", lineHeight: "1.3" }}>Att be om anpassningar utan att känna sig jobbig</span>
                    </span>
                  </div>
                </div>
                <nav aria-label="Appens flikar" style={{ flex: "0 0 auto", marginTop: "auto", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", padding: "10px 6px 14px", borderTop: "1px solid rgba(43,30,22,0.08)", background: "rgba(255,248,240,0.92)" }}>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "500", color: "#6B5446" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B5446" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <rect x="9" y="3" width="6" height="11" rx="3"></rect>
  <path d="M5 11a7 7 0 0 0 14 0"></path>
  <path d="M12 18v3"></path>
</svg>Prata</span>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "500", color: "#6B5446" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B5446" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"></path>
  <path d="M9 9h6M9 13h6"></path>
</svg>Dagbok</span>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "700", color: "#C65A28" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C65A28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"></path>
</svg>För dig</span>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "500", color: "#6B5446" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B5446" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="12" cy="8" r="4"></circle>
  <path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"></path>
</svg>Du</span>
                </nav>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "0 6px" }}>
              <h3 className="soft" style={{ margin: "0", fontWeight: "620", fontSize: "24px", lineHeight: "1.1", letterSpacing: "-0.02em" }}>För dig</h3>
              <p style={{ margin: "0", fontSize: "16px", color: "#6B5446" }}>Nästa träff, och filmer, poddar och tips utifrån din vecka.</p>
            </div>
          </li>
          <li style={{ flex: "0 0 280px", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div role="img" aria-label="En öppnad berättelse: texten i kapitel, källa och knappen Det här hjälpte mig" style={{ padding: "10px", borderRadius: "52px", background: "#2B1E16", boxShadow: "0 40px 70px -40px rgba(110,47,23,0.6)" }}>
              <div style={{ height: "600px", borderRadius: "42px", overflow: "hidden", background: "#FFF8F0", display: "flex", flexDirection: "column" }}>
                <div style={{ padding: "26px 16px 0", display: "flex", flexDirection: "column", gap: "10px", flex: "1 1 auto", minHeight: "0", overflow: "hidden" }}>
                  <p style={{ margin: "0 4px", fontSize: "13px", color: "#6B5446" }}>‹ Berättelser för dig</p>
                  <p className="soft" style={{ margin: "0 4px", fontSize: "24px", fontWeight: "650", lineHeight: "1.08", letterSpacing: "-0.02em" }}>De första veckorna i egen lägenhet</p>
                  <p style={{ margin: "-4px 4px 0", fontSize: "12px", color: "#6B5446" }}>Källa: Exempeltext för prototypen</p>
                  <div style={{ padding: "14px", borderRadius: "18px", background: "#FFFFFF", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <p style={{ margin: "0 0 2px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.02em", color: "#6E2F17" }}>Första veckan</p>
                    <p style={{ margin: "0", display: "flex", gap: "10px", fontSize: "13px", lineHeight: "1.45" }}><span style={{ flex: "0 0 auto", fontVariantNumeric: "tabular-nums", color: "#6B5446" }}>0:00</span><span>Jag hade packat i tre veckor och glömde ändå kuddarna.</span></p>
                    <p style={{ margin: "0", display: "flex", gap: "10px", fontSize: "13px", lineHeight: "1.45" }}><span style={{ flex: "0 0 auto", fontVariantNumeric: "tabular-nums", color: "#6B5446" }}>0:06</span><span>När de åkte hem blev det så tyst att jag hörde kylskåpet.</span></p>
                    <p style={{ margin: "0", display: "flex", gap: "10px", fontSize: "13px", lineHeight: "1.45" }}><span style={{ flex: "0 0 auto", fontVariantNumeric: "tabular-nums", color: "#6B5446" }}>0:12</span><span>Första natten låg jag vaken och lyssnade på hissen.</span></p>
                    <p style={{ margin: "4px 0 2px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.02em", color: "#6E2F17" }}>Andra veckan</p>
                    <p style={{ margin: "0", display: "flex", gap: "10px", fontSize: "13px", lineHeight: "1.45" }}><span style={{ flex: "0 0 auto", fontVariantNumeric: "tabular-nums", color: "#6B5446" }}>0:21</span><span>Andra veckan lagade jag mat själv.</span></p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "0 4px" }}>
                    <span style={{ alignSelf: "flex-start", minHeight: "40px", padding: "0 16px", borderRadius: "999px", boxShadow: "inset 0 0 0 1.5px rgba(43,30,22,0.3)", fontSize: "14px", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "8px" }}>
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2B1E16" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>Det här hjälpte mig
                    </span>
                    <span style={{ fontSize: "12px", color: "#6B5446", lineHeight: "1.4" }}>Ditt svar stannar på den här telefonen och skickas ingenstans.</span>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "0 6px" }}>
              <h3 className="soft" style={{ margin: "0", fontWeight: "620", fontSize: "24px", lineHeight: "1.1", letterSpacing: "-0.02em" }}>Berättelse</h3>
              <p style={{ margin: "0", fontSize: "16px", color: "#6B5446" }}>Hela texten i kapitel, med källa. Spelaren med ljud kommer senare.</p>
            </div>
          </li>
          <li style={{ flex: "0 0 280px", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div role="img" aria-label="Inställningar för att ladda ner eller ta bort allt, språk och lättläst läge" style={{ padding: "10px", borderRadius: "52px", background: "#2B1E16", boxShadow: "0 40px 70px -40px rgba(110,47,23,0.6)" }}>
              <div style={{ height: "600px", borderRadius: "42px", overflow: "hidden", background: "#FFF8F0", display: "flex", flexDirection: "column" }}>
                <div style={{ padding: "26px 16px 0", display: "flex", flexDirection: "column", gap: "14px", flex: "1 1 auto", minHeight: "0", overflow: "hidden" }}>
                  <p className="soft" style={{ margin: "0 4px", fontSize: "30px", fontWeight: "650", letterSpacing: "-0.02em" }}>Dina uppgifter</p>
                  <div style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "14px", borderRadius: "18px", background: "#F8DCC4" }}>
                    <span style={{ fontSize: "12px", fontWeight: "700", padding: "2px 7px", borderRadius: "6px", background: "#FFF8F0", color: "#6E2F17" }}>AI</span>
                    <p style={{ margin: "0", fontSize: "13px", lineHeight: "1.45" }}>Mjuk är en AI, ingen människa och ingen terapeut. Den ger inga råd.</p>
                  </div>
                  <ul style={{ listStyle: "none", margin: "0", padding: "0", borderRadius: "18px", overflow: "hidden", background: "#FFFFFF" }}>
                    <li style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "11px 14px", borderBottom: "1px solid rgba(43,30,22,0.07)" }}>
                      <span style={{ display: "flex", flexDirection: "column" }}>
                        <span style={{ fontSize: "15px", fontWeight: "600", color: "#2B1E16" }}>Ladda ner allt</span>
                        <span style={{ fontSize: "12px", color: "#6B5446" }}>Din dagbok som en fil</span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B5446" strokeWidth="2" strokeLinecap="round">
                        <path d="M9 6l6 6-6 6"></path>
                      </svg>
                    </li>
                    <li style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "11px 14px", borderBottom: "1px solid rgba(43,30,22,0.07)" }}>
                      <span style={{ display: "flex", flexDirection: "column" }}>
                        <span style={{ fontSize: "15px", fontWeight: "600", color: "#A33A3A" }}>Ta bort allt</span>
                        <span style={{ fontSize: "12px", color: "#6B5446" }}>Raderar hela dagboken</span>
                      </span>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B5446" strokeWidth="2" strokeLinecap="round">
                        <path d="M9 6l6 6-6 6"></path>
                      </svg>
                    </li>
                    <li style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "11px 14px", borderBottom: "1px solid rgba(43,30,22,0.07)" }}>
                      <span style={{ display: "flex", flexDirection: "column" }}>
                        <span style={{ fontSize: "15px", fontWeight: "600", color: "#2B1E16" }}>Lättläst läge</span>
                        <span style={{ fontSize: "12px", color: "#6B5446" }}>Kortare frågor och bildstöd</span>
                      </span>
                      <span aria-hidden="true" style={{ flex: "0 0 auto", width: "44px", height: "26px", borderRadius: "999px", background: "#E9DCCB", position: "relative" }}>
                        <span style={{ position: "absolute", left: "3px", top: "3px", width: "20px", height: "20px", borderRadius: "50%", background: "#FFFFFF", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }}></span>
                      </span>
                    </li>
                  </ul>
                  <p style={{ margin: "0 6px", fontSize: "12px", color: "#6B5446", lineHeight: "1.45" }}>Det du berättar skickas som text till vår server. Ljud skickas aldrig.</p>
                </div>
                <nav aria-label="Appens flikar" style={{ flex: "0 0 auto", marginTop: "auto", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", padding: "10px 6px 14px", borderTop: "1px solid rgba(43,30,22,0.08)", background: "rgba(255,248,240,0.92)" }}>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "500", color: "#6B5446" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B5446" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <rect x="9" y="3" width="6" height="11" rx="3"></rect>
  <path d="M5 11a7 7 0 0 0 14 0"></path>
  <path d="M12 18v3"></path>
</svg>Prata</span>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "500", color: "#6B5446" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B5446" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"></path>
  <path d="M9 9h6M9 13h6"></path>
</svg>Dagbok</span>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "500", color: "#6B5446" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B5446" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"></path>
</svg>För dig</span>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "12px", fontWeight: "700", color: "#C65A28" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C65A28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="12" cy="8" r="4"></circle>
  <path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"></path>
</svg>Du</span>
                </nav>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "0 6px" }}>
              <h3 className="soft" style={{ margin: "0", fontWeight: "620", fontSize: "24px", lineHeight: "1.1", letterSpacing: "-0.02em" }}>Dina uppgifter</h3>
              <p style={{ margin: "0", fontSize: "16px", color: "#6B5446" }}>Ladda ner, ta bort och välj lättläst läge.</p>
            </div>
          </li>
        </ul>
      </section>
      <div aria-hidden="true" className="scallop-rose"></div>
      <section id="funktioner" style={{ background: "#F0C4BC" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(72px, 8vw, 120px) 24px clamp(88px, 10vw, 140px)", display: "flex", flexDirection: "column", gap: "clamp(40px, 5vw, 64px)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "28px" }}>
            <h2 className="soft" style={{ margin: "0", maxWidth: "15ch", fontWeight: "650", fontSize: "clamp(42px, 5.6vw, 84px)", lineHeight: "0.98", letterSpacing: "-0.025em" }}>Det lilla som gör det lätt att komma tillbaka.</h2>
            <p style={{ margin: "0", maxWidth: "30ch", fontSize: "17px", color: "#5E3A33" }}>Det här ingår i Mjuk.</p>
          </div>
          <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))", gap: "0 clamp(32px, 5vw, 72px)", borderTop: "2px solid #2B1E16" }}>
            {v.features.map((f, fi) => (
              <React.Fragment key={fi}>
                <li style={{ display: "flex", gap: "18px", padding: "26px 0 28px", borderBottom: "1px solid rgba(106,46,40,0.2)" }}>
                  <span aria-hidden="true" style={{ flex: "0 0 auto", width: "26px", height: "26px", borderRadius: "50%", background: "#C65A28", display: "grid", placeItems: "center", position: "relative", top: "2px" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFF4E8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l4 4 10-10"></path>
                    </svg>
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
                    <span style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "4px 14px" }}>
                      <h3 className="soft" style={{ margin: "0", fontWeight: "620", fontSize: "clamp(24px, 2.4vw, 30px)", lineHeight: "1.08", letterSpacing: "-0.025em" }}>{f.title}</h3>
                    </span>
                    <span style={{ color: "#5E3A33", fontSize: "17px", maxWidth: "44ch" }}>{f.body}</span>
                  </span>
                </li>
              </React.Fragment>
            ))}
          </ul>
        </div>
      </section>
      <section id="integritet" style={{ background: "#6E2F17", color: "#FFF1E4" }}>
        <svg aria-hidden="true" viewBox="0 0 1440 48" preserveAspectRatio="none" shapeRendering="geometricPrecision" style={{ display: "block", position: "relative", width: "100%", height: "clamp(24px, 3vw, 48px)", margin: "-1px 0 -1px", background: "#F0C4BC" }}>
          <path d="M0 50V22C120 2 240 2 360 22s240 20 360 0 240-20 360 0 240 20 360 0v28z" fill="#6E2F17"></path>
        </svg>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(64px, 8vw, 120px) 24px clamp(88px, 10vw, 144px)", display: "flex", flexDirection: "column", gap: "clamp(56px, 7vw, 96px)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "32px clamp(40px, 6vw, 96px)", alignItems: "flex-end", justifyContent: "space-between" }}>
            <h2 className="soft" style={{ margin: "0", maxWidth: "13ch", fontWeight: "620", fontSize: "clamp(46px, 6vw, 92px)", lineHeight: "0.96", letterSpacing: "-0.03em" }}>Byggd för att spara så lite som möjligt.</h2>
            <p style={{ margin: "0", maxWidth: "40ch", color: "#F6D6C0", fontSize: "19px" }}>Det du skriver eller säger skickas som text till vår server, där en AI ställer följdfrågorna och skriver dagens sammanfattning. Ljud skickas aldrig, bara text. Mjuk startar först när du har sagt ja. Vi gör en konsekvensbedömning innan Mjuk lanseras.</p>
          </div>
          <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "40px 32px" }}>
            <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <span aria-hidden="true" className="stitch-x" style={{ height: "2px", width: "100%" }}></span>
              <strong className="soft" style={{ fontWeight: "620", fontSize: "25px", lineHeight: "1.12", letterSpacing: "-0.02em", color: "#F4D27A" }}>Säger alltid att den är en AI</strong>
              <span style={{ color: "#F6D6C0", fontSize: "17px" }}>Redan på första skärmen. Mjuk låtsas aldrig vara en människa.</span>
            </li>
            <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <span aria-hidden="true" className="stitch-x" style={{ height: "2px", width: "100%" }}></span>
              <strong className="soft" style={{ fontWeight: "620", fontSize: "25px", lineHeight: "1.12", letterSpacing: "-0.02em", color: "#F4D27A" }}>Krisregler går först</strong>
              <span style={{ color: "#F6D6C0", fontSize: "17px" }}>Om det du säger tyder på att du mår väldigt dåligt slutar Mjuk fråga och visar var du kan få hjälp direkt.</span>
            </li>
            <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <span aria-hidden="true" className="stitch-x" style={{ height: "2px", width: "100%" }}></span>
              <strong className="soft" style={{ fontWeight: "620", fontSize: "25px", lineHeight: "1.12", letterSpacing: "-0.02em", color: "#F4D27A" }}>Bara text, aldrig ljud</strong>
              <span style={{ color: "#F6D6C0", fontSize: "17px" }}>Talet blir text innan det skickas. Inget ljud når vår server.</span>
            </li>
            <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <span aria-hidden="true" className="stitch-x" style={{ height: "2px", width: "100%" }}></span>
              <strong className="soft" style={{ fontWeight: "620", fontSize: "25px", lineHeight: "1.12", letterSpacing: "-0.02em", color: "#F4D27A" }}>Loggar bara fel</strong>
              <span style={{ color: "#F6D6C0", fontSize: "17px" }}>Servern loggar bara tekniska fel, inte samtalen.</span>
            </li>
            <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <span aria-hidden="true" className="stitch-x" style={{ height: "2px", width: "100%" }}></span>
              <strong className="soft" style={{ fontWeight: "620", fontSize: "25px", lineHeight: "1.12", letterSpacing: "-0.02em", color: "#F4D27A" }}>Dagboken stannar i webbläsaren</strong>
              <span style={{ color: "#F6D6C0", fontSize: "17px" }}>Det du sparar finns bara i din egen webbläsare. Vi kan inte se det. Rensar du webbläsaren försvinner det.</span>
            </li>
          </ul>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "32px clamp(40px, 6vw, 96px)", alignItems: "center" }}>
            <div style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
              <h3 className="soft" style={{ margin: "0", fontWeight: "620", fontSize: "clamp(28px, 3vw, 40px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#F4D27A" }}>Så ser kriskortet ut</h3>
              <p style={{ margin: "0", maxWidth: "40ch", color: "#F6D6C0", fontSize: "17px" }}>Krisreglerna körs på allt som sägs eller skrivs, innan någon AI ser det. Vid träff slutar Mjuk fråga och visar det här kortet. Berättelserna finns kvar nedanför.</p>
            </div>
            <div aria-label="Kriskortet i Mjuk" style={{ flex: "1 1 360px", maxWidth: "520px", minWidth: "0", background: "#FFF8F0", color: "#2B1E16", borderRadius: "28px", padding: "clamp(22px, 3vw, 32px)", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 30px 60px -40px rgba(0,0,0,0.5)" }}>
              <p className="calm" style={{ margin: "0", fontWeight: "520", fontSize: "clamp(20px, 2vw, 24px)", lineHeight: "1.2", letterSpacing: "-0.015em" }}>Det låter tungt just nu. Det finns människor som kan prata med dig i kväll.</p>
              <p style={{ margin: "0", fontSize: "15px", color: "#6B5446" }}>Berättelserna finns kvar nedanför. Du väljer själv vad du vill göra först.</p>
              <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px", fontSize: "15px" }}>
                <li style={{ display: "flex", flexDirection: "column", padding: "10px 14px", borderRadius: "14px", background: "#FFFFFF" }}><b>Mind Självmordslinjen</b><span style={{ color: "#4A3324" }}>Ring 90101, chatt på mind.se, dygnet runt</span></li>
                <li style={{ display: "flex", flexDirection: "column", padding: "10px 14px", borderRadius: "14px", background: "#FFFFFF" }}><b>1177</b><span style={{ color: "#4A3324" }}>Ring 1177 för råd om vård, dygnet runt</span></li>
                <li style={{ display: "flex", flexDirection: "column", padding: "10px 14px", borderRadius: "14px", background: "#FFFFFF" }}><b>BRIS</b><span style={{ color: "#4A3324" }}>Ring 116 111 om du är under 18</span></li>
                <li style={{ display: "flex", flexDirection: "column", padding: "10px 14px", borderRadius: "14px", background: "#FFFFFF" }}><b>112</b><span style={{ color: "#4A3324" }}>Om det är fara för liv just nu</span></li>
              </ul>
            </div>
          </div>
        </div>
        <svg aria-hidden="true" viewBox="0 0 1440 48" preserveAspectRatio="none" shapeRendering="geometricPrecision" style={{ display: "block", position: "relative", width: "100%", height: "clamp(24px, 3vw, 48px)", margin: "-1px 0 -1px", background: "#6E2F17" }}>
          <path d="M0 50V22C120 2 240 2 360 22s240 20 360 0 240-20 360 0 240 20 360 0v28z" fill="#F6E9DA"></path>
        </svg>
      </section>
      <section id="organisationer" style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(80px, 9vw, 136px) 24px", display: "flex", flexWrap: "wrap", gap: "clamp(40px, 6vw, 112px)", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
          <h2 className="soft" style={{ margin: "0", maxWidth: "16ch", fontWeight: "650", fontSize: "clamp(42px, 5.6vw, 84px)", lineHeight: "0.98", letterSpacing: "-0.025em" }}>Ni samlar redan erfarenheter. Mjuk är vägen in till dem.</h2>
          <p style={{ margin: "0", maxWidth: "44ch", color: "#6B5446" }}>Många projekt filmar, poddar och skriver ner hur det är att leva med något. Svårare är att få rätt berättelse till rätt person. Mjuk kopplas till ert eget innehåll och föreslår det när någon berättar om något liknande.</p>
          <p style={{ margin: "0", maxWidth: "44ch", color: "#6B5446" }}>Mjuk anpassas efter er. Frågorna, tonen, språket och utseendet formas efter era behov och de personer ni finns till för, så att det känns som ert eget verktyg.</p>
          <p style={{ margin: "0", maxWidth: "44ch", color: "#6B5446" }}>När någon vill hitta information letar Mjuk bara i källor som vårt team har godkänt, i dag 28 organisationer som 1177, UMO och Försäkringskassan. AI:n skriver aldrig en berättelse eller ett svar, och skriver aldrig om något. Det som visas är alltid berättarens eller organisationens egna ord.</p>
        </div>
        <dl style={{ flex: "1 1 400px", minWidth: "0", margin: "0", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
          <div style={{ background: "#F8DCC4", borderRadius: "28px 28px 28px 8px", padding: "26px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <dt style={{ fontSize: "15px", color: "#6B5446" }}>Ert innehåll</dt>
            <dd className="calm" style={{ margin: "0", fontSize: "24px", fontWeight: "520", lineHeight: "1.15", letterSpacing: "-0.015em" }}>Filmer, poddar, texter och tips</dd>
          </div>
          <div style={{ background: "#F0C4BC", borderRadius: "28px 28px 8px 28px", padding: "26px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <dt style={{ fontSize: "15px", color: "#5E3A33" }}>Upplägg</dt>
            <dd className="calm" style={{ margin: "0", fontSize: "24px", fontWeight: "520", lineHeight: "1.15", letterSpacing: "-0.015em" }}>Licens eller månadstjänst</dd>
          </div>
          <div style={{ background: "#F4D27A", borderRadius: "28px 8px 28px 28px", padding: "26px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <dt style={{ fontSize: "15px", color: "#5A4210" }}>Pris</dt>
            <dd className="calm" style={{ margin: "0", fontSize: "24px", fontWeight: "520", lineHeight: "1.15", letterSpacing: "-0.015em" }}>Sätts per projekt, efter antal användare</dd>
          </div>
          <div style={{ background: "#4A5A2A", color: "#FFF4E8", borderRadius: "8px 28px 28px 28px", padding: "26px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <dt style={{ fontSize: "15px", color: "#E3E8C8" }}>Första steget</dt>
            <dd className="calm" style={{ margin: "0", fontSize: "24px", fontWeight: "520", lineHeight: "1.15", letterSpacing: "-0.015em" }}>Ett samtal på 20 minuter</dd>
          </div>
        </dl>
      </section>
      <div aria-hidden="true" className="scallop-terra"></div>
      <section id="demo" style={{ background: "#C65A28", color: "#FFF4E8", padding: "clamp(72px, 9vw, 128px) 24px 0", overflow: "hidden" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px" }}>
          <h2 className="soft" style={{ margin: "0", maxWidth: "12ch", fontWeight: "650", fontSize: "clamp(50px, 7vw, 112px)", lineHeight: "0.94", letterSpacing: "-0.03em" }}>Vill du träffa Mjuk på riktigt?</h2>
          <p style={{ margin: "0", maxWidth: "40ch", fontSize: "19px", color: "#FFF4E8" }}>Boka 20 minuter med den som byggt den. Vi visar prototypen live, chattdagboken och hur man söker tips i chatten, och pratar om hur den kan passa ert projekt.</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px 20px", alignItems: "center" }}>
            <a href="mailto:sathvik@skgood.tech?subject=Demo%20av%20Mjuk" className="btn btn-cream" style={{ display: "inline-flex", alignItems: "center", minHeight: "54px", padding: "0 30px", borderRadius: "999px", background: "#FFF4E8", color: "#2B1E16", fontWeight: "700", textDecoration: "none" }}>Boka en demo</a>          </div>
          <div style={{ width: "min(100%, 500px)", aspectRatio: "1 / 1.02", marginTop: "clamp(28px, 4vw, 56px)", borderRadius: "1000px 1000px 0 0", overflow: "hidden", background: "radial-gradient(ellipse 90% 70% at 50% 40%, #DECBC4 0%, #D3BBB4 55%, #C6ADA5 100%)", position: "relative", boxShadow: "0 0 0 10px #F4D27A" }}>
            <img src="/mjuk/mjuk-vinkar.jpg" alt="Mjuk vinkar och ler" className="felt" style={{ position: "absolute", left: "3%", top: "8%", width: "94%", height: "auto", display: "block" }} />
          </div>
        </div>
      </section>
    </div>
      </div>
    );
  }
}
