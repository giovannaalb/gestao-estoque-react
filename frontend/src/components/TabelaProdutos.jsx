import "../styles/Produto.css";
import api from "../services/api";

function TabelaProdutos({
  produtos,
  editarProduto,
  excluirProduto
}) {

  const categorias = {
    1: "Alimentos",
    2: "Limpeza",
    3: "Higiene Pessoal",
    4: "Bebidas",
    5: "Outros"
  };

  function obterNomeCategoria(categoria) {
    return categorias[categoria] || "Desconhecida";
  }

  const estoqueBaixo = (atual, minimo) => {
    return atual <= minimo;
  };

  const vencendo = (data) => {
    const hoje = new Date();
    const validade = new Date(data);

    const diff = validade.getTime() - hoje.getTime();

    const dias = Math.ceil(
      diff / (1000 * 60 * 60 * 24)
    );

    return dias <= 30 && dias >= 0;
  };

  const vencido = (data) => {
    return new Date(data) <
      new Date(new Date().setHours(0, 0, 0, 0));
  };

  return (
    <div className="card-tabela">

      <table className="tabela-produtos">
<thead>
  <tr>
    <th>Nome</th>
    <th>Categoria</th>
    <th>Qtd Atual</th>
    <th>Status</th>
    <th>Qtd Mínima</th>
    <th>Validade</th>
    <th>Status</th>
    <th>Ações</th>
  </tr>
</thead>

<tbody>
  {produtos.length === 0 ? (
    <tr>
      <td colSpan="8" className="mensagem">
        Nenhum produto encontrado.
      </td>
    </tr>
  ) : (
    produtos.map((produto) => {
      const baixo = estoqueBaixo(
        produto.quantidadeAtual,
        produto.quantidadeMinima
      );

      const estaVencendo = vencendo(
        produto.dataValidade
      );

      const estaVencido = vencido(
        produto.dataValidade
      );

      return (
        <tr key={produto.id}>
          <td>{produto.nome}</td>

          <td>
            {obterNomeCategoria(
              produto.categoria
            )}
          </td>

          <td>{produto.quantidadeAtual}</td>

          <td>
            {produto.quantidadeAtual === 0 ? (
              <span className="badge badge-zerado">
                Esgotado
              </span>
            ) : baixo ? (
              <span className="badge badge-baixo">
                Estoque Baixo
              </span>
            ) : (
              <span className="badge badge-normal">
                Normal
              </span>
            )}
          </td>

          <td>{produto.quantidadeMinima}</td>

          <td>
            {new Date(
              produto.dataValidade
            ).toLocaleDateString("pt-BR")}
          </td>

          <td>
            {estaVencido ? (
              <span className="badge badge-vencido">
                Vencido
              </span>
            ) : estaVencendo ? (
              <span className="badge badge-vencendo">
                Vencendo
              </span>
            ) : (
              <span className="badge badge-valido">
                Válido
              </span>
            )}
          </td>

          <td>
            <div className="acoes-produto">
              <button
                className="btn-editar"
                onClick={() =>
                  editarProduto(produto)
                }
              >
                Editar
              </button>

              <button
                className="btn-excluir"
                onClick={() =>
                  excluirProduto(produto.id)
                }
              >
                Excluir
              </button>
            </div>
          </td>
        </tr>
      );
    })
  )}
</tbody>

      </table>

    </div>
  );
}

export default TabelaProdutos;