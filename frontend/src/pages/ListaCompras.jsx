import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/ListaCompras.css";

function ListaCompras() {

  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {

    async function carregarListaCompras() {

      try {

        const resposta = await api.get("/produtos/lista-compras");

        setProdutos(resposta.data);

      } catch (erro) {

        console.error(erro);

        setErro("Não foi possível carregar a lista de compras.");

      } finally {

        setCarregando(false);

      }
    }

    carregarListaCompras();

  }, []);

  if (carregando) {
    return (
      <div className="mensagem carregando">
        Carregando lista de compras...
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
        <h1>Lista de Compras</h1>
      </div>

      <div className="header-dashboard-container">
        {/* Botão de voltar */}
        <a href="/" className="btn-voltar">
          <span className="icone-seta">←</span>
          <span>Voltar para o Dashboard</span>
        </a></div>

      <div className="card-tabela">

        <table className="tabela-produtos">

          <thead>
            <tr>
              <th>Produto</th>
              <th>Quantidade a Comprar</th>
            </tr>
          </thead>

          <tbody>

            {produtos.length === 0 ? (

              <tr>
                <td colSpan="2" className="mensagem">
                  Nenhum produto precisa ser comprado.
                </td>
              </tr>

            ) : (

              produtos.map((produto, index) => (

                <tr key={index}>

                  <td>
                    {produto.nome}
                  </td>

                  <td>
                    <span className="badge badge-baixo">
                      {produto.quantidadeAComprar} unidade(s)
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

export default ListaCompras;