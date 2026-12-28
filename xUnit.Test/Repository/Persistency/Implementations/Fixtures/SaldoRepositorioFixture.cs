using Repository.Persistency.Abstractions;
using Microsoft.EntityFrameworkCore;
using Domain.Core.ValueObject;
using Repository.Mapping.Abstractions;
using xUnit.Test.__mock__.Repository;
using Repository.Persistency.Implementations;

namespace xUnit.Test.Repository.Persistency.Implementations.Fixtures;
public sealed class SaldoRepositorioFixture : IDisposable
{
    public RegisterContext Context { get; private set; }
    public Mock<ISaldoRepositorio> MockRepository { get; private set; }
    public Mock<SaldoRepositorioImpl> Repository { get; private set; }
    public DateTime MockAnoMes { get; private set; } = DateTime.Today;

    public SaldoRepositorioFixture()
    {
        var options = new DbContextOptionsBuilder<RegisterContext>().UseInMemoryDatabase(databaseName: "SaldoRepoDatabaseInMemory").Options;
        Context = new RegisterContext(options, DatabaseProvider.MySql, Usings.GetLogerFactory());
        var usaurio = MockUsuario.Instance.GetUsuario();
        Context.AddRange(usaurio);
        Context.SaveChanges();
        Context.TipoCategoria.AddRange(
            new TipoCategoria(TipoCategoria.CategoriaType.Despesa),
            new TipoCategoria(TipoCategoria.CategoriaType.Receita));
        Context.SaveChanges();

        var expenseCategory = new Categoria
        {
            Descricao = "Test expense",
            UsuarioId = usaurio.Id,
            Usuario = usaurio,
            TipoCategoriaId = (int)TipoCategoria.CategoriaType.Despesa,
            TipoCategoria = Context.TipoCategoria.Single(type => type.Id == (int)TipoCategoria.CategoriaType.Despesa)
        };
        var incomeCategory = new Categoria
        {
            Descricao = "Test income",
            UsuarioId = usaurio.Id,
            Usuario = usaurio,
            TipoCategoriaId = (int)TipoCategoria.CategoriaType.Receita,
            TipoCategoria = Context.TipoCategoria.Single(type => type.Id == (int)TipoCategoria.CategoriaType.Receita)
        };
        Context.Categoria.AddRange(expenseCategory, incomeCategory);
        Context.SaveChanges();

        var despesas = MockDespesa.Instance.GetDespesas();
        foreach (var despesa in despesas)
        {
            despesa.Usuario = usaurio;
            despesa.UsuarioId = usaurio.Id;
            despesa.Data = MockAnoMes;
            despesa.Valor = 10m;
            despesa.Categoria = expenseCategory;
            despesa.CategoriaId = expenseCategory.Id;
        }
        Context.AddRange(despesas);

        var receitas = MockReceita.Instance.GetReceitas();
        foreach (var receita in receitas)
        {
            receita.Usuario = usaurio;
            receita.UsuarioId = usaurio.Id;
            receita.Data = MockAnoMes;
            receita.Valor = 20m;
            receita.Categoria = incomeCategory;
            receita.CategoriaId = incomeCategory.Id;
        }
        Context.AddRange(receitas);
        Context.SaveChanges();
        Repository = new Mock<SaldoRepositorioImpl>(MockBehavior.Default, Context);
        MockRepository = Mock.Get<ISaldoRepositorio>(Repository.Object);
    }

    public void Dispose()
    {
        Context.Dispose();
    }
}
