import "./Invest.css";

function Invest() {
  return (
    <section id="porque-investir" className="pq-investir">
      <h2>Por que investir em Energia Solar?</h2>
      <div className="beneficios">
        <div className="card">
          <span className="icon">💰</span>
          <h3>Economia na Conta</h3>
          <p>Reduza até 95% da sua conta de luz investindo em energia limpa.</p>
        </div>

        <div className="card">
          <span className="icon">🌎</span>
          <h3>Sustentabilidade</h3>
          <p>Contribua para a preservação do meio ambiente usando energia renovável.</p>
        </div>

        <div className="card">
          <span className="icon">🏡</span>
          <h3>Valorização do Imóvel</h3>
          <p>Imóveis com energia solar têm maior valor de mercado.</p>
        </div>

        <div className="card">
          <span className="icon">⚡</span>
          <h3>Independência Energética</h3>
          <p>Menos dependência das concessionárias e de aumentos na tarifa.</p>
        </div>
      </div>
    </section>
  );
}

export default Invest;
