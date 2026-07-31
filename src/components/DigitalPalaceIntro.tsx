import './DigitalPalaceIntro.css'

/**
 * EverAfter — Digital Palace Opening
 * A cinematic 20-second prologue. No UI. No navigation. Emotion only.
 *
 * Timeline:
 *  0.0–2.0s  Black silence
 *  2.0–5.5s  Logo reveal
 *  5.0–7.5s  Welcome line
 *  7.2–10.0s Dedication line
 *  10.0–12.0s Soft dissolve of titles
 *  11.5–15.5s Palace doors open
 *  14.8–19.2s Slow camera advance into the hall
 *  18.8–21.0s Fade to close
 */
export function DigitalPalaceIntro() {
  return (
    <main className="palace" aria-label="EverAfter — Ouverture du Palais Numérique">
      <div className="palace__stage" aria-hidden="true">
        {/* Scene 4 backdrop — palace hall, revealed as doors open */}
        <section className="hall">
          <div className="hall__camera">
            <div className="hall__world">
              <div className="hall__sky" />
              <div className="hall__ceiling" />
              <div className="hall__back-wall">
                <div className="hall__window hall__window--left" />
                <div className="hall__window hall__window--center" />
                <div className="hall__window hall__window--right" />
                <div className="hall__staircase">
                  <div className="hall__stair hall__stair--1" />
                  <div className="hall__stair hall__stair--2" />
                  <div className="hall__stair hall__stair--3" />
                  <div className="hall__stair hall__stair--4" />
                  <div className="hall__rail hall__rail--left" />
                  <div className="hall__rail hall__rail--right" />
                </div>
                <div className="hall__bouquet hall__bouquet--left">
                  <span className="hall__bloom" />
                  <span className="hall__leaf" />
                </div>
                <div className="hall__bouquet hall__bouquet--right">
                  <span className="hall__bloom" />
                  <span className="hall__leaf" />
                </div>
              </div>

              <div className="hall__column hall__column--far-left" />
              <div className="hall__column hall__column--far-right" />
              <div className="hall__column hall__column--mid-left" />
              <div className="hall__column hall__column--mid-right" />
              <div className="hall__column hall__column--near-left" />
              <div className="hall__column hall__column--near-right" />

              <div className="hall__chandelier hall__chandelier--main">
                <div className="hall__chandelier-glow" />
                <div className="hall__chandelier-body" />
                <div className="hall__crystal hall__crystal--1" />
                <div className="hall__crystal hall__crystal--2" />
                <div className="hall__crystal hall__crystal--3" />
                <div className="hall__crystal hall__crystal--4" />
                <div className="hall__crystal hall__crystal--5" />
              </div>
              <div className="hall__chandelier hall__chandelier--left">
                <div className="hall__chandelier-glow" />
                <div className="hall__chandelier-body" />
              </div>
              <div className="hall__chandelier hall__chandelier--right">
                <div className="hall__chandelier-glow" />
                <div className="hall__chandelier-body" />
              </div>

              <div className="hall__floor">
                <div className="hall__floor-shine" />
                <div className="hall__rug" />
              </div>

              <div className="hall__depth-haze" />
            </div>
          </div>

          <div className="hall__particles">
            {Array.from({ length: 24 }, (_, i) => (
              <span key={i} className={`particle particle--${i + 1}`} />
            ))}
          </div>
        </section>

        {/* Scene 3 — monumental doors */}
        <section className="doors">
          <div className="doors__glow" />
          <div className="doors__gap-light" />
          <div className="door door--left">
            <div className="door__panel">
              <div className="door__molding door__molding--outer" />
              <div className="door__molding door__molding--inner" />
              <div className="door__medallion" />
              <div className="door__handle door__handle--right" />
            </div>
          </div>
          <div className="door door--right">
            <div className="door__panel">
              <div className="door__molding door__molding--outer" />
              <div className="door__molding door__molding--inner" />
              <div className="door__medallion" />
              <div className="door__handle door__handle--left" />
            </div>
          </div>
          <div className="doors__frame" />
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

        {/* Opening black + closing fade */}
        <div className="veil veil--open" />
        <div className="veil veil--close" />
      </div>
    </main>
  )
}
