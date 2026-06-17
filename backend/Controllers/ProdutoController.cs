using EstoqueApi.Data;
using Microsoft.AspNetCore.Mvc;
using EstoqueApi.Models;
using EstoqueApi.Dtos;
using Microsoft.EntityFrameworkCore;

namespace EstoqueApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProdutosController : ControllerBase
{
    private readonly AppDbContext _context;

    public ProdutosController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var produtos = await _context.Produtos.ToListAsync();

        var resposta = produtos.Select(p => new ProdutoResponseDto
        {
            Id = p.Id,
            Nome = p.Nome,
            Categoria = p.Categoria,
            QuantidadeAtual = p.QuantidadeAtual,
            QuantidadeMinima = p.QuantidadeMinima,
            DataValidade = p.DataValidade
        });

        return Ok(resposta);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> BuscarPorId(int id)
    {
        var produto = await _context.Produtos.FindAsync(id);

        if (produto == null)
        {
            return NotFound();
        }

        return Ok(produto);
    }

    [HttpPost]
    public async Task<IActionResult> Criar(ProdutoCreateDto dto)
    {
        var produto = new Produto
        {
            Nome = dto.Nome,
            Categoria = dto.Categoria,
            QuantidadeAtual = dto.QuantidadeAtual,
            QuantidadeMinima = dto.QuantidadeMinima,
            DataValidade = dto.DataValidade
        };

        _context.Produtos.Add(produto);
        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(BuscarPorId),
            new { id = produto.Id },
            produto);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Atualizar(int id, Produto produtoAtualizado)
    {
        var produto = await _context.Produtos.FindAsync(id);

        if (produto == null)
        {
            return NotFound();
        }

        produto.Nome = produtoAtualizado.Nome;
        produto.Categoria = produtoAtualizado.Categoria;
        produto.QuantidadeAtual = produtoAtualizado.QuantidadeAtual;
        produto.QuantidadeMinima = produtoAtualizado.QuantidadeMinima;
        produto.DataValidade = produtoAtualizado.DataValidade;

        await _context.SaveChangesAsync();

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Excluir(int id)
    {
        var produto = await _context.Produtos.FindAsync(id);

        if (produto == null)
        {
            return NotFound();
        }

        _context.Produtos.Remove(produto);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    [HttpGet("lista-compras")]
    public async Task<IActionResult> ListaCompras()
    {
        var lista = await _context.Produtos
            .Where(p => p.QuantidadeAtual < p.QuantidadeMinima)
            .Select(p => new
            {
                p.Nome,
                QuantidadeAComprar = p.QuantidadeMinima - p.QuantidadeAtual
            })
            .ToListAsync();

        return Ok(lista);
    }

    [HttpGet("vencendo")]
    public async Task<IActionResult> ListarVencendo()
    {
        var hoje = DateTime.Today;
        var limiteAlerta = hoje.AddDays(7);

        var produtosDoBanco = await _context.Produtos
            .Where(p => p.DataValidade >= hoje && p.DataValidade <= limiteAlerta)
            .ToListAsync();

        var lista = produtosDoBanco
            .Select(p => new
            {
                p.Nome,
                DataValidade = p.DataValidade,
                Status = p.DataValidade == hoje
                    ? "Vence HOJE!"
                    : $"Vence em {(p.DataValidade - hoje).Days} dias"
            })
            .ToList();

        return Ok(lista);
    }

    [HttpGet("vencido")]
    public async Task<IActionResult> ListarVencidos()
    {
        var hoje = DateTime.Today;

        var produtosDoBanco = await _context.Produtos
            .Where(p => p.DataValidade < hoje)
            .ToListAsync();

        var lista = produtosDoBanco
            .Select(p => new
            {
                p.Nome,
                DataValidade = p.DataValidade,
                Status = "Vencido!!"
            })
            .ToList();

        return Ok(lista);
    }

    [HttpGet("dashboard")]
public async Task<IActionResult> Dashboard()
{
    var hoje = DateTime.Today;
    var limiteAlerta = hoje.AddDays(7);

    var dashboard = new DashboardDto
    {
        TotalProdutos = await _context.Produtos.CountAsync(),

        ProdutosVencidos = await _context.Produtos
            .CountAsync(p => p.DataValidade < hoje),

        ProdutosVencendo = await _context.Produtos
            .CountAsync(p =>
                p.DataValidade >= hoje &&
                p.DataValidade <= limiteAlerta),

        ItensParaComprar = await _context.Produtos
            .CountAsync(p =>
                p.QuantidadeAtual < p.QuantidadeMinima)
    };

    return Ok(dashboard);
}
}