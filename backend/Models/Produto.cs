using System.ComponentModel.DataAnnotations;

namespace EstoqueApi.Models;

public class Produto
{
    public int Id { get; set; }

    [Required(ErrorMessage = "O nome é obrigatório.")]
    [StringLength(100, ErrorMessage = "O nome deve ter no máximo 100 caracteres.")]
    public string Nome { get; set; } = string.Empty;

    [EnumDataType(typeof(CategoriaProduto))]
    public CategoriaProduto Categoria { get; set; }

    [Range(0, 9999,
     ErrorMessage = "A quantidade atual não pode ser negativa.")]
    public int QuantidadeAtual { get; set; }

    [Range(1, 9999,
    ErrorMessage = "A quantidade mínima deve ser maior que zero.")]
    public int QuantidadeMinima { get; set; }
   
    [Required(ErrorMessage = "A data de validade é obrigatória.")]
    public DateTime DataValidade { get; set; }

}