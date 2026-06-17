import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Produto.css";

function Vencendo() {

  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {

    async function carregarVencendo() {

      try {

        const resposta = await api.get("/produtos/vencendo");

        setProdutos(resposta.data);

      } catch (erro) {

        console.error(erro);

        setErro("Não foi possível carregar os produtos próximos ao vencimento.");

      } finally {

        setCarregando(false);

      }
    }

    carregarVencendo();

  }, []);

  if (carregando) {
    return (
      <div className="mensagem carregando">
        Carregando produtos...
      </div>
    );
  }

  if (erro) {
    return (
      <div className="mensagem erro">
        {erro}
      </div>
    );
  }

  return (
    <div className="container-produtos">

      <div className="cabecalho-produtos">
        <h1>Produtos Próximos ao Vencimento</h1>

        <div className="header-dashboard-container">
          {/* Botão de voltar */}
          <a href="/" className="btn-voltar">
            <span className="icone-seta">←</span>
            <span>Voltar para o Dashboard</span>
          </a></div>

      </div>

      <div className="card-tabela">

        <table className="tabela-produtos">

          <thead>
            <tr>
              <th>Nome</th>
              <th>Data de Validade</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {produtos.length === 0 ? (

              <tr>
                <td colSpan="3" className="mensagem">
                  Nenhum produto próximo ao vencimento.
                </td>
              </tr>

            ) : (

              produtos.map((produto, index) => (

                <tr key={index}>

                  <td>
                    {produto.nome}
                  </td>

                  <td>
                    {new Date(
                      produto.dataValidade
                    ).toLocaleDateString("pt-BR")}
                  </td>

                  <td>
                    <span className="badge badge-vencendo">
                      {produto.status}
                    </span>
                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Vencendo;