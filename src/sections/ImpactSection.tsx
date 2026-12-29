import { useEffect, useRef } from 'react';
import { clients, steps } from '../data/site';

export function ImpactSection() {
  const logosRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const logos = logosRef.current;
    if (!logos) return;
    if (!('IntersectionObserver' in window)) {
      logos.classList.add('is-in-view');
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      logos.classList.toggle('is-in-view', entry.isIntersecting);
    });
    observer.observe(logos);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="impact" aria-labelledby="impact-title">
      <div className="client-list">
        <p className="overline">Marcas que confiaron en nosotros</p>
        <div className="client-logos" ref={logosRef} aria-label="Marcas que confiaron en Kanaro Studio">
          <div className="client-logos-track">
            {[false, true].map((duplicate) => (
              <div className="client-logos-group" key={String(duplicate)} aria-hidden={duplicate}>
                {clients.map(({ name, image, compact, extraCompact }) => (
                  <div className={`client-logo${compact ? ' is-compact' : ''}${extraCompact ? ' is-extra-compact' : ''}`} key={name}>
                    <img src={image} alt={duplicate ? '' : name} loading="lazy" decoding="async" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="impact-grid">
        <div className="impact-image">
          <img className="impact-photo" src="/images/studio-team-impact.webp" alt="Equipo de KanaroStudio colaborando en estrategia, diseño y tecnología" width="1098" height="780" loading="lazy" decoding="async" />
          <div className="floating-note">
            <span>Somos Kanaro</span>
            <strong>Tu equipo completo</strong>
            <i><b /></i>
          </div>
        </div>
        <div className="impact-copy">
          <div className="section-heading section-heading-dark">
            <span className="kicker">Nuestro team</span>
            <h2 id="impact-title">3 Piezas<br />Una forma <em>de construir</em></h2>
          </div>
          <div className="steps">
            {steps.map(({ number, title, icon, tagline, description }) => (
              <article className="step-card" key={number}>
                <div className="step-title"><h3><b>{number}</b> — <span>{title}</span></h3><img src={`/assets/${icon}`} alt="" /></div>
                <p className="step-tagline">{tagline}</p>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
