import { useState, useEffect } from "react";

function FormProduto({
    onSalvar,
    produtoEditando,
    onCancelar
}) {

    const [produto, setProduto] = useState({
        nome: "",
        categoria: 1,
        quantidadeAtual: 0,
        quantidadeMinima: 1,
        dataValidade: ""
    });

    useEffect(() => {

        if (produtoEditando) {

            setProduto({
                nome: produtoEditando.nome,
                categoria: produtoEditando.categoria,
                quantidadeAtual: produtoEditando.quantidadeAtual,
                quantidadeMinima: produtoEditando.quantidadeMinima,
                dataValidade:
                    produtoEditando.dataValidade.split("T")[0]
            });

        } else {

            setProduto({
                nome: "",
                categoria: 1,
                quantidadeAtual: 0,
                quantidadeMinima: 1,
                dataValidade: ""
            });

        }

    }, [produtoEditando]);

    function enviar(e) {
        e.preventDefault();
        onSalvar(produto);
    }

    return (
        <div className="card-formulario">

            <h2>
                {produtoEditando
                    ? "Editar Produto"
                    : "Cadastrar Produto"}
            </h2>

            <form onSubmit={enviar}>

                <div className="grupo-formulario">
                    <label>Nome</label>

                    <input
                        type="text"
                        value={produto.nome}
                        onChange={(e) =>
                            setProduto({
                                ...produto,
                                nome: e.target.value
                            })
                        }
                        required
                    />
                </div>

                <div className="grupo-formulario">
                    <label>Categoria</label>

                    <select
                        value={produto.categoria}
                        onChange={(e) =>
                            setProduto({
                                ...produto,
                                categoria: Number(e.target.value)
                            })
                        }
                    >
                        <option value={1}>Alimentos</option>
                        <option value={2}>Limpeza</option>
                        <option value={3}>Higiene Pessoal</option>
                        <option value={4}>Bebidas</option>
                        <option value={5}>Outros</option>
                    </select>
                </div>

                <div className="grupo-formulario">
                    <label>Quantidade Atual</label>

                    <input
                        type="number"
                        min="0"
                        value={produto.quantidadeAtual}
                        onChange={(e) =>
                            setProduto({
                                ...produto,
                                quantidadeAtual: Number(e.target.value)
                            })
                        }
                    />
                </div>

                <div className="grupo-formulario">
                    <label>Quantidade Mínima</label>

                    <input
                        type="number"
                        min="1"
                        value={produto.quantidadeMinima}
                        onChange={(e) =>
                            setProduto({
                                ...produto,
                                quantidadeMinima: Number(e.target.value)
                            })
                        }
                    />
                </div>

                <div className="grupo-formulario">
                    <label>Validade</label>

                    <input
                        type="date"
                        value={produto.dataValidade}
                        onChange={(e) =>
                            setProduto({
                                ...produto,
                                dataValidade: e.target.value
                            })
                        }
                        required
                    />
                </div>

                <div className="acoes-formulario">

                    <button
                        type="submit"
                        className="btn-salvar"
                    >
                        {produtoEditando
                            ? "Salvar Alterações"
                            : "Cadastrar Produto"}
                    </button>

                    {produtoEditando && (
                        <button
                            type="button"
                            className="btn-cancelar"
                            onClick={onCancelar}
                        >
                            Cancelar
                        </button>
                    )}

                </div>

            </form>

        </div>
    );
}

export default FormProduto;