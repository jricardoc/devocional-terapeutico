import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__main">
          <div className="footer__brand">
            <h3 className="footer__logo">
              <span className="gradient-text">Acervo</span> do Psicólogo
            </h3>
            <p className="footer__description">
              Acervo do Psicólogo é uma marca especializada em recursos práticos
              para psicólogos e terapeutas, com foco em materiais aplicáveis à
              clínica, ética profissional e desenvolvimento contínuo. Nosso
              compromisso é entregar clareza, responsabilidade e utilidade real
              para cada cliente.
            </p>
          </div>

          <div className="footer__info">
            <div className="footer__contact">
              <p>
                <strong>CNPJ:</strong> 50.486.581.0001-91
              </p>
              <p>
                <strong>E-mail de Suporte:</strong>{" "}
                recursosbiblicosterapeutas@gmail.com
              </p>
            </div>
          </div>
        </div>

        <div className="footer__legal">
          <div className="footer__legal-section">
            <h4>Aviso Legal</h4>
            <p>
              Este site não garante resultados específicos. A evolução
              profissional e os resultados na prática dependem de fatores
              individuais, como experiência, contexto de atuação, aplicação do
              conteúdo e constância.
            </p>
            <p>
              Os materiais disponíveis têm caráter educacional e informativo e
              não substituem formação acadêmica, supervisão clínica, diretrizes
              do seu Conselho Profissional ou acompanhamento técnico quando
              necessário.
            </p>
          </div>

          <div className="footer__legal-section">
            <h4>Proteção e Segurança</h4>
            <p>
              Este site utiliza criptografia padrão SSL, garantindo uma
              navegação e compra seguras. Todas as transações são processadas
              por plataformas de pagamento confiáveis, com proteção de dados e
              segurança nas operações.
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2025 Acervo do Psicólogo – Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
