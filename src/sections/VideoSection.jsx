import { useEffect, useRef } from "react";
import "./VideoSection.css";

const VideoSection = () => {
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
    <section className="video section" ref={sectionRef}>
      <div className="video__bg">
        <div className="video__gradient-top"></div>
        <div className="video__gradient-bottom"></div>
      </div>

      <div className="container">
        <div className="video__header reveal">
          <div className="video__titles">
            <h2 className="video__title">
              O livro te dá <span className="gradient-text">clareza</span>
            </h2>
            <h2 className="video__title">
              As aulas te dão <span className="gradient-text">visão</span>
            </h2>
          </div>
        </div>

        <div className="video__content reveal">
          <p className="video__description">
            Essas 10 aulas existem porque para alguns, só ler não basta. Você
            precisa ver o processo.
          </p>
          <p className="video__description">
            Ver como a Bíblia se conecta com a mente, como a neurociência
            explica o padrão e te dá um método.
          </p>
          <p className="video__highlight">
            É aqui que a fé deixa de ser só inspiração e vira{" "}
            <strong>reconstrução consciente</strong>.
          </p>
          <p className="video__description">
            É aqui que você entende como transformar qualquer gatilho comum num
            caminho real de transformação.
          </p>
        </div>

        <div className="video__cta reveal">
          <a
            href="#comprar"
            title="Ir para seção de compra"
            className="btn btn--primary btn--large"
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
      </div>
    </section>
  );
};

export default VideoSection;
