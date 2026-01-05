import { useEffect, useRef } from "react";
import "./ProblemSection.css";

const ProblemSection = () => {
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
    <section className="problem section section--dark" ref={sectionRef}>
      <div className="container">
        <div className="problem__header reveal">
          <p className="problem__intro">
            Tem gente demais tentando parecer forte…
          </p>
          <h2 className="problem__title">
            O QUE FALTA É{" "}
            <span className="gradient-text">RECONSTRUÇÃO REAL</span>
          </h2>
        </div>

        <div className="problem__content reveal">
          <div className="problem__text">
            <p>
              O que você vê hoje é sempre a mesma coisa: Os mesmos versículos
              repetidos por pessoas diferentes tentando parecer profundas.
            </p>
            <p className="problem__highlight">A fé virou conteúdo genérico.</p>
          </div>

          <div className="problem__divider"></div>

          <div className="problem__text">
            <p>
              É por isso que tanta gente acha que a vida emocional e espiritual
              está estagnada.
            </p>
            <p className="problem__emphasis">
              Não é falta de Deus.
              <br />
              Não é falta de oração.
            </p>
            <p className="problem__highlight-pink">
              É falta de profundidade.
              <br />
              É falta de método.
              <br />É falta de encarar as raízes.
            </p>
            <p>
              O coração não está cansado de Deus.
              <strong> Ele está cansado do "mais do mesmo".</strong>
            </p>
            <p className="problem__conclusion">
              E é exatamente aqui que você se reconstrói: quando aprender a
              olhar sua fé, sua mente, seus padrões, sua história, por um ângulo
              que você nunca enxergou antes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
