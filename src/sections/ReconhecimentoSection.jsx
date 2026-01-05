import { useState, useEffect, useRef } from "react";
import "./ReconhecimentoSection.css";

const ReconhecimentoSection = () => {
  const sectionRef = useRef(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [expandedImage, setExpandedImage] = useState(null);
  const [autoPlay, setAutoPlay] = useState(true);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const minSwipeDistance = 50;

  const images = [
    "https://www.acervodopsicologo.com/wp-content/uploads/2025/12/acervo-4.jpeg",
    "https://www.acervodopsicologo.com/wp-content/uploads/2025/12/acervo-5.jpeg",
    "https://www.acervodopsicologo.com/wp-content/uploads/2025/12/acervo-6.jpeg",
    "https://www.acervodopsicologo.com/wp-content/uploads/2025/12/acervo-7.jpeg",
    "https://www.acervodopsicologo.com/wp-content/uploads/2025/12/acervo-8.jpeg",
    "https://www.acervodopsicologo.com/wp-content/uploads/2025/12/acervo-9.jpeg",
    "https://www.acervodopsicologo.com/wp-content/uploads/2025/12/acervo-10.jpeg",
    "https://www.acervodopsicologo.com/wp-content/uploads/2025/12/acervo-11.jpeg",
    "https://www.acervodopsicologo.com/wp-content/uploads/2025/12/acervo-12.jpeg",
    "https://www.acervodopsicologo.com/wp-content/uploads/2025/12/acervo-13.jpeg",
    "https://www.acervodopsicologo.com/wp-content/uploads/2025/12/acervo-1.jpeg",
    "https://www.acervodopsicologo.com/wp-content/uploads/2025/12/acervo-2.jpeg",
    "https://www.acervodopsicologo.com/wp-content/uploads/2025/12/acervo-3.jpeg",
  ];

  const nextImage = () =>
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  const prevImage = () =>
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);

  // Scroll reveal animation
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

  // Auto-play carousel
  useEffect(() => {
    if (!autoPlay || expandedImage) return;
    const interval = setInterval(() => nextImage(), 5000);
    return () => clearInterval(interval);
  }, [autoPlay, expandedImage, images.length]);

  // Touch handlers for swipe
  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
    setAutoPlay(false);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) nextImage();
    if (distance < -minSwipeDistance) prevImage();
  };

  // Get visible images for carousel (2 at a time)
  const getVisibleImages = () => {
    const secondIndex = (currentImageIndex + 1) % images.length;
    return [
      { url: images[currentImageIndex], index: currentImageIndex },
      { url: images[secondIndex], index: secondIndex },
    ];
  };

  return (
    <section className="reconhecimento section section--dark" ref={sectionRef}>
      <div className="container">
        <div className="reconhecimento__header reveal">
          <h2 className="reconhecimento__title">
            Reconhecimento que{" "}
            <span className="gradient-text">não se compra</span>
          </h2>
          <p className="reconhecimento__subtitle">
            Gente que aplicou o que aprendeu e viu resultado de verdade:
            pensamentos que finalmente começaram a se organizar, crises
            emocionais que perderam força, e uma mente cada vez mais alinhada
            com Deus.
          </p>
        </div>

        {/* Carousel */}
        <div
          className="reconhecimento__carousel reveal"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div className="reconhecimento__carousel-wrapper">
            {getVisibleImages().map((imgObj, idx) => (
              <div
                key={`${imgObj.index}-${idx}`}
                className="reconhecimento__carousel-item"
              >
                <img
                  src={imgObj.url}
                  alt={`Depoimento da comunidade ${imgObj.index + 1}`}
                  width="400"
                  height="400"
                  onClick={() => setExpandedImage(imgObj.url)}
                  onMouseEnter={() => setAutoPlay(false)}
                  onMouseLeave={() => setAutoPlay(true)}
                  draggable="false"
                />
              </div>
            ))}
          </div>

          {/* Navigation arrows */}
          <button
            className="reconhecimento__nav reconhecimento__nav--prev"
            aria-label="Depoimento anterior"
            onClick={() => {
              prevImage();
              setAutoPlay(false);
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            className="reconhecimento__nav reconhecimento__nav--next"
            aria-label="Próximo depoimento"
            onClick={() => {
              nextImage();
              setAutoPlay(false);
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          {/* Dots indicators */}
          <div className="reconhecimento__dots">
            {images.map((_, index) => (
              <button
                key={index}
                aria-label={`Ir para depoimento ${index + 1}`}
                onClick={() => {
                  setCurrentImageIndex(index);
                  setAutoPlay(false);
                }}
                className={`reconhecimento__dot ${
                  index === currentImageIndex
                    ? "reconhecimento__dot--active"
                    : ""
                }`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="reconhecimento__cta reveal">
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
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      {/* Modal for expanded image */}
      {expandedImage && (
        <div
          className="reconhecimento__modal"
          onClick={() => setExpandedImage(null)}
        >
          <button
            className="reconhecimento__modal-close"
            aria-label="Fechar imagem ampliada"
            onClick={() => setExpandedImage(null)}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <img
            src={expandedImage}
            alt="Depoimento da comunidade ampliado"
            width="800"
            height="800"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default ReconhecimentoSection;
