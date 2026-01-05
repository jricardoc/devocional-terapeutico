import { useEffect, useRef } from "react";
import "./FinalCTASection.css";

const FinalCTASection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="final-cta section" id="comprar" ref={sectionRef}>
      <div className="final-cta__bg">
        <div className="final-cta__glow final-cta__glow--1"></div>
        <div className="final-cta__glow final-cta__glow--2"></div>
      </div>

      <div className="container">
        <div className="final-cta__header reveal">
          <p className="final-cta__tagline">
            Se você quer viver melhor, esse é o caminho
          </p>
          <h2 className="final-cta__title">
            <span>O ÚNICO</span>
            <span className="gradient-text">DEVOCIONAL</span>
            <span className="gradient-text">TERAPÊUTICO</span>
          </h2>
          <p className="final-cta__subtitle">
            A única forma de viver a fé sem fingir, usando a maior arma de
            transformação:
            <strong> A Bíblia Aplicada.</strong>
          </p>
        </div>

        <div className="final-cta__content">
          <div className="final-cta__image reveal">
            <img
              src="https://www.acervodopsicologo.com/wp-content/uploads/2025/12/banner-semfundo.png"
              alt="Capa do livro Devocional Terapêutico"
              width="400"
              height="480"
            />
          </div>

          <div className="final-cta__details reveal">
            <ul className="final-cta__features">
              <li>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Acesso Imediato e Vitalício
              </li>
              <li>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Diário de Aplicação Prática Incluso
              </li>
            </ul>

            <div className="final-cta__pricing">
              <span className="final-cta__promo-tag">
                🔥 Promoção de Lançamento
              </span>
              <span className="final-cta__price-original">de R$199,00</span>
              <span className="final-cta__price-label">por apenas</span>
              <span className="final-cta__price">R$47,00</span>
            </div>

            <a
              href="https://pay.hotmart.com/P103483642O?checkoutMode=10"
              title="Comprar Devocional Terapêutico na Hotmart"
              className="btn btn--primary btn--large final-cta__button animate-glow"
            >
              COMPRAR AGORA
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
