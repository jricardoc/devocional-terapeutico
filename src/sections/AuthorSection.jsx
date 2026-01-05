import { useEffect, useRef } from "react";
import "./AuthorSection.css";

const AuthorSection = () => {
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
    <section className="author section section--light" ref={sectionRef}>
      <div className="container">
        <div className="author__content">
          {/* Author Image */}
          <div className="author__image reveal">
            <div className="author__image-wrapper">
              <img
                src="https://i.imgur.com/2ekQMrE.jpeg"
                alt="Marcelle Costa - Psicóloga e criadora do Devocional Terapêutico"
                width="320"
                height="320"
              />
            </div>
          </div>

          {/* Author Content */}
          <div className="author__text reveal">
            <h2 className="author__title">
              Quem é <span className="gradient-text">Marcelle Costa</span>
            </h2>

            <div className="author__bio">
              <p>
                Marcelle Costa é psicóloga cristã, terapeuta
                cognitivo-comportamental e pesquisadora de neurociência aplicada
                à espiritualidade.
              </p>

              <p>
                Há mais de 10 anos ajuda pessoas a compreenderem os processos
                mentais por trás da fé e a transformarem crenças em
                comportamento.
              </p>

              <p>
                Criadora do método Neuroterapia Bíblica, Marcelle acredita que a
                verdadeira cura mental vem quando ciência e fé caminham juntas.
              </p>
            </div>

            {/* Signature Quote */}
            <blockquote className="author__quote">
              <p className="author__quote-text">
                "Renovar a mente é um ato de fé, e também de consciência."
              </p>
              <footer className="author__quote-author">— Marcelle Costa</footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthorSection;
