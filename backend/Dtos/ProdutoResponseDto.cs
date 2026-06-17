using EstoqueApi.Models;

namespace EstoqueApi.Dtos;

public class ProdutoResponseDto
{
    public int Id { get; set; }

    public string Nome { get; set; } = string.Empty;

    public CategoriaProduto Categoria { get; set; }

    public int QuantidadeAtual { get; set; }

    public int QuantidadeMinima { get; set; }

    public DateTime DataValidade { get; set; }
}