import { useEffect, useRef } from "react";
import "./HeroSection.css";

const HeroSection = () => {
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
    <section className="hero" ref={sectionRef}>
      <div className="hero__bg">
        <div className="hero__glow hero__glow--1"></div>
        <div className="hero__glow hero__glow--2"></div>
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          <p className="hero__badge reveal">✨ Transformação Real</p>

          <h1 className="hero__title reveal">
            <span className="hero__title-line">O ÚNICO</span>
            <span className="hero__title-line gradient-text">DEVOCIONAL</span>
            <span className="hero__title-line gradient-text">TERAPÊUTICO</span>
          </h1>

          <div className="hero__image reveal">
            <div className="hero__image-wrapper">
              <img
                src="https://www.acervodopsicologo.com/wp-content/uploads/2025/12/banner-semfundo.png"
                alt="Capa do livro Devocional Terapêutico"
                width="500"
                height="600"
              />
              <div className="hero__image-glow"></div>
            </div>
          </div>

          <p className="hero__description reveal">
            Esse devocional não foi feito pra te empolgar. Foi feito pra te
            transformar. Você entenderá por que repete os mesmos ciclos, por que
            certos pensamentos te dominam, e como usar a Bíblia aliada a
            Neurociência como ferramentas de reconstrução emocional. Porque às
            vezes o que falta não é mais oração… é uma nova forma de organizar a
            mente diante de Deus.
          </p>

          <a
            href="#comprar"
            title="Ir para seção de compra"
            className="btn btn--primary btn--large hero__cta reveal animate-glow"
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

      <div className="hero__scroll-indicator">
        <span>Scroll</span>
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  );
};

export default HeroSection;
