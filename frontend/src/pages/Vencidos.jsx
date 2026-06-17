import { useEffect, useState } from "react";
import api from "../services/api";
// import "../styles/Produto.css";
import "../styles/Vencidos.css";

function Vencidos() {

  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {

    async function carregarVencidos() {

      try {

        const resposta = await api.get("/produtos/vencido");

        setProdutos(resposta.data);

      } catch (erro) {

        console.error(erro);

        setErro("Não foi possível carregar os produtos vencidos.");

      } finally {

        setCarregando(false);

      }
    }

    carregarVencidos();

  }, []);

  if (carregando) {
    return (
      <div className="mensagem carregando">
        Carregando produtos vencidos...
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
        <h1>Produtos Vencidos</h1>
        <div className="header-dashboard-container">
          {/* Botão de voltar */}
          <a href="/" className="btn-voltar">
            <span className="icone-seta">←</span>
            <span>Voltar para o Dashboard</span>
          </a></div>
{/* 
        <p>
          Total de produtos vencidos: {produtos.length}
        </p> */}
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
                  Nenhum produto vencido encontrado.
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
                    <span className="badge badge-vencido">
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

export default Vencidos;