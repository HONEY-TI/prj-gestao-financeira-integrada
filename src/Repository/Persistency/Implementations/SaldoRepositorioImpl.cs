using System.Data;
using Domain.Core.ValueObject;
using Infrastructure.DatabaseContexts;
using Repository.Persistency.Abstractions;

namespace Repository.Persistency.Implementations;
public class SaldoRepositorioImpl : ISaldoRepositorio
{
    public RegisterContext Context { get; }
    public SaldoRepositorioImpl(RegisterContext context)
    {
        Context = context;
    }

    public decimal GetSaldo(Guid idUsuario)
    {
        decimal sumDespesa = Context.Despesa
            .Where(d => d.UsuarioId == idUsuario && d.Categoria.TipoCategoriaId == (int)TipoCategoria.CategoriaType.Despesa)
            .AsEnumerable().Sum(d => d.Valor);
        decimal sumReceita = Context.Receita
            .Where(r => r.UsuarioId == idUsuario && r.Categoria.TipoCategoriaId == (int)TipoCategoria.CategoriaType.Receita)
            .AsEnumerable().Sum(r => r.Valor);
        return (sumReceita - sumDespesa);
    }

    public decimal GetSaldoByAno(DateTime mesAno, Guid idUsuario)
    {
        int ano = mesAno.Year;
        decimal sumDespesa = Context.Despesa
            .Where(d => d.UsuarioId == idUsuario && d.Data.Year == ano && d.Categoria.TipoCategoriaId == (int)TipoCategoria.CategoriaType.Despesa)
            .AsEnumerable().Sum(d => d.Valor);
        decimal sumReceita = Context.Receita
            .Where(r => r.UsuarioId == idUsuario && r.Data.Year == ano && r.Categoria.TipoCategoriaId == (int)TipoCategoria.CategoriaType.Receita)
            .AsEnumerable().Sum(r => r.Valor);
        return (sumReceita - sumDespesa);
    }

    public decimal GetSaldoByMesAno(DateTime mesAno, Guid idUsuario)
    {
        int mes = mesAno.Month;
        int ano = mesAno.Year;
        decimal sumDespesa = Context.Despesa
            .Where(d => d.UsuarioId == idUsuario && d.Data.Year == ano && d.Data.Month == mes && d.Categoria.TipoCategoriaId == (int)TipoCategoria.CategoriaType.Despesa)
            .AsEnumerable().Sum(d => d.Valor);
        decimal sumReceita = Context.Receita
            .Where(r => r.UsuarioId == idUsuario && r.Data.Year == ano && r.Data.Month == mes && r.Categoria.TipoCategoriaId == (int)TipoCategoria.CategoriaType.Receita)
            .AsEnumerable().Sum(r => r.Valor);
        return (sumReceita - sumDespesa);
    }
}

