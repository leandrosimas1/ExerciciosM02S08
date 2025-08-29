import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-info">
        <h3>Energia Solar 365</h3>
        <p>CNPJ: 00.000.000/0001-99</p>
        <p>Email: contato@energiasolar365.com</p>
        <p>Endereço: Rua das Estrelas, 123 - Estrelas, SC</p>
      </div>

      <div className="footer-social">
        <a href="https://facebook.com" target="_blank" rel="noreferrer">🌐 Facebook</a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer">📸 Instagram</a>
      </div>

      <p className="footer-copy">&copy; {new Date().getFullYear()} Energia Solar 365 - Todos os direitos reservados.</p>
    </footer>
  );
}

export default Footer;
