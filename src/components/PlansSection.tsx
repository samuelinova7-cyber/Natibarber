import { useEffect, useRef, useState } from 'react';
import {
  PLAN_RULES,
  SUBSCRIPTION_PLANS,
  buildWhatsAppUrl,
} from '../data/barbershop';

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function PlansSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardsRowRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Native 2D canvas amber perspective wireframe ground with mouse parallax
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = section.clientWidth || window.innerWidth;
    let height = section.clientHeight || window.innerHeight;
    let rafId = 0;

    const camera = {
      x: 0,
      y: -140,
      z: -300,
      fov: 460,
    };

    const mouse = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
    };

    const updateSize = () => {
      width = section.clientWidth || window.innerWidth;
      height = section.clientHeight || window.innerHeight;
      canvas.width = width;
      canvas.height = height;

      if (window.innerWidth < 768) {
        camera.y = -95;
        camera.fov = 360;
      } else {
        camera.y = -140;
        camera.fov = 460;
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.targetX = (event.clientX / window.innerWidth - 0.5) * 40;
      mouse.targetY = (event.clientY / window.innerHeight - 0.5) * 30;
    };

    const getElevation = (x: number, z: number) => {
      const hill = Math.exp(-Math.pow((x + 450) / 420, 2)) * 75;
      const ripple = Math.sin(z * 0.003 + x * 0.002) * 8;
      return hill + ripple;
    };

    const project = (x: number, y: number, z: number) => {
      const camX = x - (camera.x + mouse.x);
      const camY = y - (camera.y + mouse.y);
      const camZ = z - camera.z;

      if (camZ <= 10) return null;

      const scale = camera.fov / camZ;
      return {
        x: width * 0.5 + camX * scale,
        y: height * 0.72 + camY * scale,
      };
    };

    let time = 0;

    const render = () => {
      time += 0.006;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const bgGrad = ctx.createRadialGradient(
        width * 0.4,
        height * 0.85,
        50,
        width * 0.4,
        height * 0.85,
        width * 0.9
      );
      bgGrad.addColorStop(0, '#150904');
      bgGrad.addColorStop(0.5, '#0b0604');
      bgGrad.addColorStop(1, '#050505');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      const minX = -1400;
      const maxX = 1400;
      const minZ = 120;
      const maxZ = 1800;

      // Longitudinal lines
      for (let x = minX; x <= maxX; x += 70) {
        ctx.beginPath();
        let started = false;
        const alpha = 0.32 * Math.max(0, 1 - Math.abs(x) / (maxX * 1.15));
        ctx.strokeStyle = `rgba(220, 105, 30, ${alpha})`;
        ctx.lineWidth = 1.1;

        for (let z = minZ; z <= maxZ; z += 40) {
          const y = getElevation(x, z);
          const pt = project(x, y, z);
          if (!pt) continue;
          if (!started) {
            ctx.moveTo(pt.x, pt.y);
            started = true;
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        }
        if (started) ctx.stroke();
      }

      // Crosswise lines
      for (let z = minZ; z <= maxZ; z += 55) {
        const factor = Math.pow(1 - (z - minZ) / (maxZ - minZ), 1.6);
        if (factor <= 0.01) continue;

        ctx.beginPath();
        let started = false;
        ctx.strokeStyle = `rgba(235, 115, 35, ${factor * 0.52})`;
        ctx.lineWidth = 1 + factor * 0.6;

        for (let x = minX; x <= maxX; x += 35) {
          const y = getElevation(x, z);
          const pt = project(x, y, z);
          if (!pt) continue;
          if (!started) {
            ctx.moveTo(pt.x, pt.y);
            started = true;
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        }
        if (started) ctx.stroke();
      }

      void time;
      rafId = window.requestAnimationFrame(render);
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateSize) : null;
    resizeObserver?.observe(section);

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver?.disconnect();
    };
  }, []);

  // Fine-pointer 3D card tilt + horizontal scroll/dot synchronization
  useEffect(() => {
    const cardsContainer = cardsRowRef.current;
    const cards = cardRefs.current.filter((el): el is HTMLElement => Boolean(el));
    const cleanups: (() => void)[] = [];

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      cards.forEach((card) => {
        const handleMove = (event: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left - rect.width / 2;
          const y = event.clientY - rect.top - rect.height / 2;
          const tiltX = (y / (rect.height / 2)) * -4;
          const tiltY = (x / (rect.width / 2)) * 4;
          card.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-6px)`;
        };

        const handleLeave = () => {
          card.style.transform = '';
        };

        card.addEventListener('mousemove', handleMove);
        card.addEventListener('mouseleave', handleLeave);
        cleanups.push(() => {
          card.removeEventListener('mousemove', handleMove);
          card.removeEventListener('mouseleave', handleLeave);
        });
      });
    }

    if (cardsContainer) {
      let scrollTimer: number | undefined;

      const handleScroll = () => {
        if (scrollTimer !== undefined) {
          window.clearTimeout(scrollTimer);
        }
        scrollTimer = window.setTimeout(() => {
          const scrollLeft = cardsContainer.scrollLeft;
          let closestIndex = 0;
          let minDistance = Number.POSITIVE_INFINITY;

          cards.forEach((card, index) => {
            const cardLeft = card.offsetLeft - cardsContainer.offsetLeft;
            const distance = Math.abs(cardLeft - scrollLeft);
            if (distance < minDistance) {
              minDistance = distance;
              closestIndex = index;
            }
          });

          setActiveIndex(closestIndex);
        }, 40);
      };

      cardsContainer.addEventListener('scroll', handleScroll, { passive: true });
      cleanups.push(() => {
        if (scrollTimer !== undefined) {
          window.clearTimeout(scrollTimer);
        }
        cardsContainer.removeEventListener('scroll', handleScroll);
      });
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const handleDotClick = (index: number) => {
    const targetCard = cardRefs.current[index];
    if (targetCard) {
      targetCard.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
    setActiveIndex(index);
  };

  return (
    <section
      id="planos"
      ref={sectionRef}
      className="pq-pricing-section"
    >
      {/* Native 2D Canvas Perspective Wireframe Ground */}
      <canvas
        id="gridCanvas"
        ref={canvasRef}
        className="grid-canvas"
        aria-hidden="true"
      />

      {/* Radial darkening overlay */}
      <div className="pq-bg-overlay" aria-hidden="true" />

      <div className="pq-pricing-page">
        <div className="pq-pricing-container">
          {/* Left Heading Block */}
          <header className="pq-pricing-header">
            <h2 className="pq-pricing-title">
              Planos
              <br />
              <span>Sob Medida</span>
            </h2>
            <p className="pq-pricing-subtitle">
              Assinaturas mensais ilimitadas da Nati Barber para manter corte e barba sempre em dia.
            </p>
          </header>

          {/* Right Scrolling Card Row */}
          <div className="pq-pricing-cards-wrapper">
            <div
              ref={cardsRowRef}
              className="pq-pricing-cards"
              role="region"
              aria-label="Planos de Assinatura"
            >
              {SUBSCRIPTION_PLANS.map((plan, index) => {
                const isFeatured = Boolean(plan.featuredLabel);
                const whatsappHref = buildWhatsAppUrl(plan.whatsappMessage);

                return (
                  <article
                    key={plan.id}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className={`pq-pricing-card${isFeatured ? ' is-featured' : ''}`}
                  >
                    {isFeatured && (
                      <div className="pq-featured-glow" aria-hidden="true" />
                    )}

                    <div className="pq-card-inner">
                      <div className="pq-card-header">
                        {isFeatured ? (
                          <div className="pq-card-header-row">
                            <h3 className="pq-plan-name">{plan.name}</h3>
                            <span className="pq-popular-badge">
                              {plan.featuredLabel}
                            </span>
                          </div>
                        ) : (
                          <h3 className="pq-plan-name">{plan.name}</h3>
                        )}
                        <p className="pq-billing-label">{plan.billingLabel}</p>
                      </div>

                      <div className="pq-price-row">
                        <span className="pq-price-currency">R$</span>
                        <span className="pq-price-amount">
                          {plan.priceInteger}
                        </span>
                        <span className="pq-price-cents">{plan.priceCents}</span>
                        <span className="pq-price-period">{plan.period}</span>
                      </div>

                      <p className="pq-plan-desc">{plan.description}</p>

                      <ul className="pq-feature-list">
                        {plan.features.map((feature) => (
                          <li key={feature} className="pq-feature-item">
                            <span className="pq-check-circle" aria-hidden="true">
                              <CheckIcon />
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pq-card-action">
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            console.log(`Plano selecionado: ${plan.name}`);
                          }}
                          className={`pq-action-btn${isFeatured ? ' is-featured' : ''}`}
                        >
                          {plan.ctaLabel}
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Navigation dots (visible only on tablet 769px–1024px) */}
            <div className="pq-dots" aria-label="Navegação dos planos">
              {SUBSCRIPTION_PLANS.map((plan, index) => (
                <button
                  key={plan.id}
                  type="button"
                  data-index={index}
                  aria-label={`Plano ${plan.name}`}
                  onClick={() => handleDotClick(index)}
                  className={`pq-dot${activeIndex === index ? ' is-active' : ''}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Subscription rules footer line */}
        <ul className="pq-rules-bar">
          {PLAN_RULES.map((rule) => (
            <li key={rule} className="pq-rules-item">
              <span className="pq-rules-dot" aria-hidden="true" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
