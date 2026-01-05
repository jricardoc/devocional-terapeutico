import { useEffect, useRef } from "react";
import "./MethodSection.css";

const MethodSection = () => {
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

    const elements = sectionRef.current?.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right"
    );
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="method section section--dark" ref={sectionRef}>
      <div className="container">
        <div className="method__header reveal">
          <h2 className="method__title">
            Você não precisa de mais{" "}
            <span className="gradient-text">motivação</span>
          </h2>
          <p className="method__subtitle">Você precisa de clareza</p>
        </div>

        <div className="method__content">
          <div className="method__text reveal-left">
            <p className="method__intro">
              Aqui você não recebe só versículos. Você aprende a usar princípios
              bíblicos com técnicas de <strong>neurociência</strong>,{" "}
              <strong>TCC</strong> e <strong>psicanálise</strong> pra enxergar o
              que quase ninguém enxerga:
            </p>

            <ul className="method__list">
              <li>
                <span className="method__bullet"></span> o gatilho
              </li>
              <li>
                <span className="method__bullet"></span> o padrão
              </li>
              <li>
                <span className="method__bullet"></span> a raiz
              </li>
              <li>
                <span className="method__bullet"></span> o sentido emocional por
                trás do ciclo
              </li>
            </ul>

            <p className="method__conclusion">
              É por isso que esse devocional não te transforma em mais uma
              pessoa inspirada por 5 minutos…
              <strong>
                {" "}
                ele te transforma em alguém que finalmente tem um método pra
                mudar por dentro.
              </strong>
            </p>

            <a
              href="#comprar"
              title="Ir para seção de compra"
              className="btn btn--primary btn--large method__cta"
            >
              RECEBER LIVRO + 10 AULAS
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

          <div className="method__image reveal-right">
            <div className="method__image-wrapper">
              <img
                src="https://www.acervodopsicologo.com/wp-content/uploads/2025/12/banner-semfundo.png"
                alt="Capa do livro Devocional Terapêutico"
                width="450"
                height="540"
              />
              <div className="method__image-glow"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodSection;
