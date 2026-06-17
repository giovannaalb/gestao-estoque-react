namespace EstoqueApi.Dtos;

public class DashboardDto
{
    public int TotalProdutos { get; set; }

    public int ProdutosVencidos { get; set; }

    public int ProdutosVencendo { get; set; }

    public int ItensParaComprar { get; set; }
}