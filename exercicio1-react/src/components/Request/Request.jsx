import "./Request.css";

function Request() {
  return (
    <section id="orcamento" className="orcamento">
      <h2>Solicite seu Orçamento</h2>
      <form className="form-orcamento">
        <div className="form-group">
          <label htmlFor="nome">Nome</label>
          <input type="text" id="nome" name="nome" placeholder="Digite seu nome" required />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="Digite seu email" required />
        </div>

        <div className="form-group">
          <label htmlFor="telefone">Telefone</label>
          <input type="tel" id="telefone" name="telefone" placeholder="(xx) xxxxx-xxxx" required />
        </div>

        <div className="form-group">
          <label htmlFor="tipo">Tipo de Sistema</label>
          <select id="tipo" name="tipo" required>
            <option value="">Selecione...</option>
            <option value="residencial">Residencial</option>
            <option value="comercial">Comercial</option>
            <option value="industrial">Industrial</option>
          </select>
        </div>

        <button type="submit" className="btn-enviar">Enviar</button>
      </form>
    </section>
  );
}

export default Request;
