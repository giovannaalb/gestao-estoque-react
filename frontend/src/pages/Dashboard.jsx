import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Dashboard.css";

function Dashboard() {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregarDashboard() {
      try {
        const resposta = await api.get("/produtos/dashboard");
        setDados(resposta.data);
      } catch (erro) {
        console.error(erro);
        setErro("Não foi possível carregar os dados do dashboard.");
      } finally {
        setCarregando(false);
      }
    }

    carregarDashboard();
  }, []);

  if (carregando) {
    return <div className="mensagem carregando">Carregando indicadores...</div>;
  }

  if (erro) {
    return <div className="mensagem erro">{erro}</div>;
  }

  return (
    <div className="container-produtos">
      <div className="cabecalho-produtos">
        <h1>Dashboard de Estoque</h1>
      </div>

      <div className="cards-resumo">
        
        <div className="card-info card-total">
          <h3><a href="/produtos">Total de Produtos</a></h3>
          <p className="valor-total">{dados.totalProdutos}</p>
        </div>

        <div className="card-info card-vencidos">
          <h3><a href="Vencidos">Produtos Vencidos</a></h3>
          <p className="valor-vencidos">{dados.produtosVencidos}</p>
        </div>

        <div className="card-info card-vencendo">
          <h3><a href="Vencendo">Produtos Vencendo</a></h3>
          <p className="valor-vencendo">{dados.produtosVencendo}</p>
        </div>

        <div className="card-info card-comprar">
          <h3><a href="/lista-compras">Itens Para Comprar</a></h3>
          <p className="valor-comprar">{dados.itensParaComprar}</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;