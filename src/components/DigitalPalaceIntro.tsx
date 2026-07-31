import './DigitalPalaceIntro.css'

/**
 * EverAfter — Digital Palace Opening
 * A cinematic ~20-second prologue. No UI. No navigation. Emotion only.
 *
 * Timeline:
 *  0.0–2.0s   Black silence
 *  2.0–5.5s   Logo reveal
 *  5.0–7.5s   Welcome line
 *  7.2–10.0s  Dedication line
 *  10.0–12.0s Soft dissolve of titles
 *  11.2–15.8s Palace doors open
 *  14.8–19.2s Slow camera advance into the hall
 *  18.8–21.0s Fade to close
 */
export function DigitalPalaceIntro() {
  return (
    <main className="palace" aria-label="EverAfter — Ouverture du Palais Numérique">
      <div className="palace__stage" aria-hidden="true">
        {/* Scene 4 — palace hall */}
        <section className="hall">
          <div className="hall__camera">
            <div className="hall__world">
              <div className="hall__ambience" />
              <div className="hall__ceiling">
                <div className="hall__cove" />
              </div>

              <div className="hall__back">
                <div className="hall__mural" />
                <div className="hall__windows">
                  <span className="hall__window" />
                  <span className="hall__window hall__window--tall" />
                  <span className="hall__window" />
                </div>
                <div className="hall__landing" />
                <div className="hall__stairs">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <div className="hall__banister hall__banister--left" />
                <div className="hall__banister hall__banister--right" />
              </div>

              <div className="hall__col hall__col--a" />
              <div className="hall__col hall__col--b" />
              <div className="hall__col hall__col--c" />
              <div className="hall__col hall__col--d" />
              <div className="hall__col hall__col--e" />
              <div className="hall__col hall__col--f" />

              <div className="hall__light-pool hall__light-pool--center" />
              <div className="hall__light-pool hall__light-pool--left" />
              <div className="hall__light-pool hall__light-pool--right" />

              <div className="chandelier chandelier--main">
                <div className="chandelier__chain" />
                <div className="chandelier__canopy" />
                <div className="chandelier__arms" />
                <div className="chandelier__glow" />
                <div className="chandelier__crystals">
                  <i /><i /><i /><i /><i /><i /><i />
                </div>
              </div>
              <div className="chandelier chandelier--side chandelier--side-left">
                <div className="chandelier__chain" />
                <div className="chandelier__canopy" />
                <div className="chandelier__glow" />
              </div>
              <div className="chandelier chandelier--side chandelier--side-right">
                <div className="chandelier__chain" />
                <div className="chandelier__canopy" />
                <div className="chandelier__glow" />
              </div>

              <div className="bouquet bouquet--left">
                <span className="bouquet__vase" />
                <span className="bouquet__green" />
                <span className="bouquet__bloom bouquet__bloom--1" />
                <span className="bouquet__bloom bouquet__bloom--2" />
                <span className="bouquet__bloom bouquet__bloom--3" />
              </div>
              <div className="bouquet bouquet--right">
                <span className="bouquet__vase" />
                <span className="bouquet__green" />
                <span className="bouquet__bloom bouquet__bloom--1" />
                <span className="bouquet__bloom bouquet__bloom--2" />
                <span className="bouquet__bloom bouquet__bloom--3" />
              </div>

              <div className="hall__floor">
                <div className="hall__marble" />
                <div className="hall__runner" />
                <div className="hall__reflection" />
              </div>

              <div className="hall__haze" />
              <div className="hall__vignette" />
            </div>
          </div>

          <div className="hall__particles">
            {Array.from({ length: 28 }, (_, i) => (
              <span key={i} className={`particle particle--${i + 1}`} />
            ))}
          </div>
        </section>

        {/* Scene 3 — monumental doors */}
        <section className="doors">
          <div className="doors__stage">
            <div className="doors__warmth" />
            <div className="doors__seam" />

            <div className="door door--left">
              <div className="door__face">
                <div className="door__edge" />
                <div className="door__frame-gold" />
                <div className="door__recess" />
                <div className="door__ornament">
                  <span className="door__ring" />
                  <span className="door__diamond" />
                </div>
                <div className="door__knob" />
              </div>
            </div>

            <div className="door door--right">
              <div className="door__face">
                <div className="door__edge" />
                <div className="door__frame-gold" />
                <div className="door__recess" />
                <div className="door__ornament">
                  <span className="door__ring" />
                  <span className="door__diamond" />
                </div>
                <div className="door__knob" />
              </div>
            </div>

            <div className="doors__architrave" />
          </div>
        </section>

        {/* Scenes 1–2 — logo & welcome */}
        <section className="prologue">
          <div className="prologue__logo">
            <div className="prologue__halo" />
            <h1 className="prologue__brand">EVERAFTER</h1>
          </div>
          <div className="prologue__copy">
            <p className="prologue__line prologue__line--welcome">
              Bienvenue, Anastasie.
            </p>
            <p className="prologue__line prologue__line--dedication">
              Nous sommes très heureux que tu fasses partie de notre histoire.
            </p>
          </div>
        </section>

        <div className="veil veil--open" />
        <div className="veil veil--close" />
      </div>
    </main>
  )
}
