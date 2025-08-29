import "./Products.css";

function Products() {
  const listaProdutos = [
    {
      nome: "Painel Solar 450W",
      imagem: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTwhGCbVDjWmRT4cPyMM-71pEgpdTW_p_5tiaFecX0EKkI8dkABl8CFfFcuvWrfZv0ywFZdeDa5nAAFC3Hzvl8k9MUhfC8fG3bYPkUQJrgJoAtnR5P4IOwEVg",
      descricao: "Alta eficiência e durabilidade para geração de energia limpa."
    },
    {
      nome: "Inversor Solar 5kW",
      imagem: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRkp1uyKx8sUXL3SN-g7tsvLq1PsvLfMHiURIkTZfCjrTxoYNPynuMxfWVys7BtHmfYF1ntmnsGYge2EIh6yQHHm_8EoXxO_1HgvTr8-ezLChYaNxyH0aLRrA",
      descricao: "Converte a energia dos painéis solares em eletricidade para sua casa."
    },
    {
      nome: "Bateria Solar",
      imagem: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSKVzJRrzBmBFkFAcah4JL5prLzHT-NWkrEY5DnM8roUFyKyd-ZU-TsyA_xXK_AQsCz_K6mWhS7AmvDCymyR3tzYDAy3zGSK5ChPqepU4Y39IiNXTp3lcPVNA",
      descricao: "Armazene energia excedente e use quando precisar."
    },
    {
      nome: "Estrutura de Fixação",
      imagem: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRsZZvbxcJlE1j8-fs3r59meO81PmnVSuDpqQGtiQot_iqAd_S6VNzMdHkumamqnFbnNolk4u1VbHgKCDAyoIS3eUJ8O7LL0GMVd88k2hwu7vosQo01IJlQ",
      descricao: "Suporte seguro e resistente para instalação dos painéis."
    }
  ];

  return (
    <section id="produtos" className="produtos">
      <h2>Nossos Produtos</h2>
      <div className="grid-produtos">
        {listaProdutos.map((produto, index) => (
          <div className="card-produto" key={index}>
            <img src={produto.imagem} alt={produto.nome} />
            <h3>{produto.nome}</h3>
            <p>{produto.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
