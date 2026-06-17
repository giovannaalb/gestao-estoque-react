import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Produto.css";
import FormProduto from "../components/FormProduto"; 
import TabelaProdutos from "../components/TabelaProdutos";

function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [produtoEditando, setProdutoEditando] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  useEffect(() => {

    async function carregarProdutos() {

      try {

        const resposta = await api.get("/produtos");

        setProdutos(resposta.data);

      } catch (erro) {

        console.error(erro);
        setErro("Não foi possível carregar os produtos.");

      } finally {

        setCarregando(false);

      }
    }

    carregarProdutos();

  }, []);

  async function salvarProduto(produto) {

    try {

      if (produtoEditando) {

        await api.put(
          `/produtos/${produtoEditando.id}`,
          produto
        );

        setProdutos(
          produtos.map(p =>
            p.id === produtoEditando.id
              ? { ...p, ...produto }
              : p
          )
        );

        setProdutoEditando(null);
        setMostrarFormulario(false);

      } else {

        const resposta = await api.post(
          "/produtos",
          produto
        );

        setProdutos([
          ...produtos,
          resposta.data
        ]);

        setMostrarFormulario(false);
      }

    } catch (erro) {

      console.error(erro);

      alert("Erro ao salvar produto.");

    }
  }

  async function excluirProduto(id) {

    const confirmar = window.confirm(
      "Deseja realmente excluir este produto?"
    );

    if (!confirmar) {
      return;
    }

    try {

      await api.delete(`/produtos/${id}`);

      setProdutos(
        produtos.filter(p => p.id !== id)
      );

    } catch (erro) {

      console.error(erro);

      alert(
        "Erro ao excluir produto."
      );

    }
  }


  function editarProduto(produto) {

    setProdutoEditando(produto);

    setMostrarFormulario(true);

  }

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
        <h1>Produtos</h1>

        <div className="header-dashboard-container">
          {/* Botão de voltar */}
          <a href="/" className="btn-voltar">
            <span className="icone-seta">←</span>
            <span>Voltar para o Dashboard</span>
          </a></div>

        {/* <p>
          Total de produtos cadastrados: {produtos.length}
        </p> */}
      </div>

      <button
        className="btn-novo-produto"
        onClick={() => {
          setProdutoEditando(null);

          setMostrarFormulario(true);
        }}
      >
        + Novo Produto
      </button>

      <TabelaProdutos
        produtos={produtos}
        editarProduto={editarProduto}
        excluirProduto={excluirProduto}
      />

      {mostrarFormulario && (

        <FormProduto
          produtoEditando={produtoEditando}
          onSalvar={salvarProduto}
          onCancelar={() => {
            setProdutoEditando(null);
            setMostrarFormulario(false);
          }}
        />

      )}
    </div>

  );
}

export default Produtos;