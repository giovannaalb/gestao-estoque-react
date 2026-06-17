using System.ComponentModel.DataAnnotations;
using EstoqueApi.Models;

namespace EstoqueApi.Dtos;

public class ProdutoCreateDto
{
    [Required]
    [StringLength(100)]
    public string Nome { get; set; } = string.Empty;

    public CategoriaProduto Categoria { get; set; }

    [Range(0, 9999)]
    public int QuantidadeAtual { get; set; }

    [Range(1, 9999)]
    public int QuantidadeMinima { get; set; }

    public DateTime DataValidade { get; set; }
}