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
 *  11.0–16.2s Palace doors open (slow, noble)
 *  14.6–19.4s Slow camera advance into the hall
 *  18.8–21.0s Fade to close
 */
export function DigitalPalaceIntro() {
  return (
    <main className="palace" aria-label="EverAfter — Ouverture du Palais Numérique">
      <div className="palace__stage" aria-hidden="true">
        {/* Scene 4 — Grand Hall opening onto the garden */}
        <section className="hall">
          <div className="hall__camera">
            <div className="hall__world">
              <div className="hall__ambience" />
              <div className="hall__ceiling">
                <div className="hall__cove" />
                <div className="hall__ceiling-beam" />
              </div>

              {/* Far wall — bay windows + garden promise */}
              <div className="hall__back">
                <div className="hall__bay">
                  <div className="garden" aria-hidden="true">
                    <div className="garden__sky" />
                    <div className="garden__haze" />
                    <div className="garden__horizon" />
                    <div className="garden__lawn" />
                    <div className="garden__path" />
                    <div className="garden__fountain">
                      <span className="garden__stem" />
                      <span className="garden__basin garden__basin--upper" />
                      <span className="garden__basin" />
                      <span className="garden__plume" />
                      <span className="garden__spray" />
                    </div>
                    <div className="garden__cypress garden__cypress--1" />
                    <div className="garden__cypress garden__cypress--2" />
                    <div className="garden__cypress garden__cypress--3" />
                    <div className="garden__cypress garden__cypress--4" />
                    <div className="garden__flora garden__flora--left" />
                    <div className="garden__flora garden__flora--right" />
                    <div className="garden__bloom garden__bloom--a" />
                    <div className="garden__bloom garden__bloom--b" />
                    <div className="garden__bloom garden__bloom--c" />
                  </div>
                  <div className="hall__mullion hall__mullion--v hall__mullion--v1" />
                  <div className="hall__mullion hall__mullion--v hall__mullion--v2" />
                  <div className="hall__mullion hall__mullion--h" />
                  <div className="hall__sill" />
                  <div className="hall__glass-sheen" />
                </div>

                <div className="hall__apron" />

                <div className="curtain curtain--left">
                  <span className="curtain__panel" />
                  <span className="curtain__fold" />
                  <span className="curtain__tie" />
                </div>
                <div className="curtain curtain--right">
                  <span className="curtain__panel" />
                  <span className="curtain__fold" />
                  <span className="curtain__tie" />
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
              <div className="hall__light-pool hall__light-pool--garden" />
              <div className="hall__light-pool hall__light-pool--left" />
              <div className="hall__light-pool hall__light-pool--right" />

              <div className="chandelier chandelier--main">
                <div className="chandelier__chain" />
                <div className="chandelier__canopy" />
                <div className="chandelier__arms" />
                <div className="chandelier__ring" />
                <div className="chandelier__glow" />
                <div className="chandelier__crystals">
                  <i /><i /><i /><i /><i /><i /><i /><i /><i />
                </div>
              </div>
              <div className="chandelier chandelier--side chandelier--side-left">
                <div className="chandelier__chain" />
                <div className="chandelier__canopy" />
                <div className="chandelier__arms" />
                <div className="chandelier__glow" />
                <div className="chandelier__crystals chandelier__crystals--side">
                  <i /><i /><i /><i /><i />
                </div>
              </div>
              <div className="chandelier chandelier--side chandelier--side-right">
                <div className="chandelier__chain" />
                <div className="chandelier__canopy" />
                <div className="chandelier__arms" />
                <div className="chandelier__glow" />
                <div className="chandelier__crystals chandelier__crystals--side">
                  <i /><i /><i /><i /><i />
                </div>
              </div>

              <div className="bouquet bouquet--left">
                <span className="bouquet__vase" />
                <span className="bouquet__green" />
                <span className="bouquet__stem bouquet__stem--1" />
                <span className="bouquet__stem bouquet__stem--2" />
                <span className="bouquet__bloom bouquet__bloom--1" />
                <span className="bouquet__bloom bouquet__bloom--2" />
                <span className="bouquet__bloom bouquet__bloom--3" />
                <span className="bouquet__bloom bouquet__bloom--4" />
              </div>
              <div className="bouquet bouquet--right">
                <span className="bouquet__vase" />
                <span className="bouquet__green" />
                <span className="bouquet__stem bouquet__stem--1" />
                <span className="bouquet__stem bouquet__stem--2" />
                <span className="bouquet__bloom bouquet__bloom--1" />
                <span className="bouquet__bloom bouquet__bloom--2" />
                <span className="bouquet__bloom bouquet__bloom--3" />
                <span className="bouquet__bloom bouquet__bloom--4" />
              </div>

              <div className="hall__floor">
                <div className="hall__marble" />
                <div className="hall__veins" />
                <div className="hall__runner" />
                <div className="hall__reflection" />
                <div className="hall__reflection hall__reflection--garden" />
                <div className="hall__reflection hall__reflection--chand" />
              </div>

              <div className="hall__haze" />
              <div className="hall__vignette" />
            </div>
          </div>

          <div className="hall__particles">
            {Array.from({ length: 36 }, (_, i) => (
              <span key={i} className={`particle particle--${i + 1}`} />
            ))}
          </div>
        </section>

        {/* Scene 3 — monumental palace doors */}
        <section className="doors">
          <div className="doors__stage">
            <div className="doors__warmth" />
            <div className="doors__bloom" />
            <div className="doors__seam" />

            <div className="door door--left">
              <div className="door__face">
                <div className="door__patina" />
                <div className="door__edge" />
                <div className="door__outer-molding" />
                <div className="door__inner-molding" />
                <div className="door__panel door__panel--top" />
                <div className="door__panel door__panel--mid" />
                <div className="door__panel door__panel--bot" />
                <div className="door__carve door__carve--1" />
                <div className="door__carve door__carve--2" />
                <div className="door__ornament">
                  <span className="door__ring" />
                  <span className="door__ring door__ring--inner" />
                  <span className="door__diamond" />
                </div>
                <div className="door__handle">
                  <span className="door__plate" />
                  <span className="door__grip" />
                  <span className="door__finial door__finial--top" />
                  <span className="door__finial door__finial--bot" />
                </div>
              </div>
            </div>

            <div className="door door--right">
              <div className="door__face">
                <div className="door__patina" />
                <div className="door__edge" />
                <div className="door__outer-molding" />
                <div className="door__inner-molding" />
                <div className="door__panel door__panel--top" />
                <div className="door__panel door__panel--mid" />
                <div className="door__panel door__panel--bot" />
                <div className="door__carve door__carve--1" />
                <div className="door__carve door__carve--2" />
                <div className="door__ornament">
                  <span className="door__ring" />
                  <span className="door__ring door__ring--inner" />
                  <span className="door__diamond" />
                </div>
                <div className="door__handle">
                  <span className="door__plate" />
                  <span className="door__grip" />
                  <span className="door__finial door__finial--top" />
                  <span className="door__finial door__finial--bot" />
                </div>
              </div>
            </div>

            <div className="doors__lintel" />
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
