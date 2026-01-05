import { useState, useEffect, useRef } from "react";
import "./FAQSection.css";

const faqData = [
  {
    question: "O que é o Devocional Terapêutico?",
    answer:
      "É um devocional que combina princípios bíblicos com técnicas de neurociência, TCC (Terapia Cognitivo-Comportamental) e psicanálise. Diferente dos devocionais tradicionais, ele foi criado para te ajudar a entender os padrões emocionais, gatilhos e ciclos que te impedem de crescer espiritualmente e emocionalmente.",
  },
  {
    question: "Como recebo o material?",
    answer:
      "O produto é 100% digital! Imediatamente após a confirmação do pagamento, você receberá um e-mail com o acesso ao e-book e às 10 aulas exclusivas. Você pode acessar de qualquer dispositivo, quando e quantas vezes quiser.",
  },
  {
    question: "Em quanto tempo recebo o acesso?",
    answer:
      "A entrega é imediata! Assim que o pagamento for confirmado, você receberá automaticamente um e-mail com todas as instruções de acesso ao material. No caso de PIX e cartão, o acesso é liberado em poucos minutos.",
  },
  {
    question: "As aulas complementam o e-book?",
    answer:
      "Sim! As 10 aulas foram criadas especialmente para aprofundar cada conceito do e-book. Elas trazem exemplos práticos, explicações mais detalhadas e exercícios guiados que vão potencializar sua experiência de transformação.",
  },
  {
    question: "Existe garantia?",
    answer:
      "Sim, oferecemos garantia total. Se por qualquer motivo você não ficar satisfeito com o produto, basta entrar em contato conosco que resolveremos a situação da melhor forma possível.",
  },
  {
    question: "Posso parcelar o pagamento?",
    answer:
      "Sim! Você pode parcelar em até 12x no cartão de crédito. Também aceitamos PIX e boleto bancário para pagamento à vista.",
  },
];

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`faq__item ${isOpen ? "faq__item--open" : ""}`}>
      <button
        className="faq__question"
        onClick={onClick}
        aria-expanded={isOpen}
        aria-label={`Expandir pergunta: ${question}`}
      >
        <span>{question}</span>
        <svg
          className="faq__icon"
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
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div className="faq__answer">
        <p>{answer}</p>
      </div>
    </div>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);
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

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq section section--dark" ref={sectionRef}>
      <div className="container">
        <div className="faq__header reveal">
          <h2 className="faq__title">
            Suas dúvidas merecem{" "}
            <span className="gradient-text">respostas claras</span>
          </h2>
        </div>

        <div className="faq__list reveal">
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </div>

        <div className="faq__cta reveal">
          <a
            href="#comprar"
            title="Ir para seção de compra"
            className="btn btn--primary btn--large"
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
    </section>
  );
};

export default FAQSection;
