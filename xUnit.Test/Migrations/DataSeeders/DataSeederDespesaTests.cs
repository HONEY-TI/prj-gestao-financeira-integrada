using Domain.Core.ValueObject;
using Domain.Entities;
using Infrastructure.DatabaseContexts;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging.Abstractions;
using Migrations.DataSeeders.Seeders;
using Repository.Mapping.Abstractions;

namespace xUnit.Test.Migrations.DataSeeders;

public sealed class DataSeederDespesaTests
{
    [Fact]
    public void Seed_WhenUserHasNoExpenseCategories_DoesNotCreateExpenses()
    {
        using var context = CreateContext();
        context.Usuario.Add(new Usuario
        {
            Nome = "Test",
            SobreNome = "User",
            Email = "test@example.com",
            Telefone = "123",
            StatusUsuario = StatusUsuario.Ativo
        });
        context.SaveChanges();

        new DataSeederDespesa(context).Seed();

        Assert.Empty(context.Despesa);
    }

    [Fact]
    public void Insert_WhenUserHasExpenseCategories_CreatesExpensesAcrossConfiguredYears()
    {
        using var context = CreateContext();
        var user = new Usuario
        {
            Nome = "Test",
            SobreNome = "User",
            Email = "test@example.com",
            Telefone = "123",
            StatusUsuario = StatusUsuario.Ativo
        };
        context.Usuario.Add(user);
        context.SaveChanges();
        context.Categoria.AddRange(
            CreateCategory(user.Id, "Casa"),
            CreateCategory(user.Id, "Serviços"),
            CreateCategory(user.Id, "Saúde"),
            CreateCategory(user.Id, "Imposto"),
            CreateCategory(user.Id, "Transporte"),
            CreateCategory(user.Id, "Lazer"),
            CreateCategory(user.Id, "Outros"));
        context.SaveChanges();

        new DataSeederDespesa(context).Insert();

        Assert.Equal(360, context.Despesa.Count());
        Assert.All(context.Despesa, expense => Assert.Equal(user.Id, expense.UsuarioId));
    }

    private static RegisterContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<RegisterContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        return new RegisterContext(options, DatabaseProvider.InMemory, NullLoggerFactory.Instance);
    }

    private static Categoria CreateCategory(Guid userId, string description) => new()
    {
        UsuarioId = userId,
        Descricao = description,
        TipoCategoriaId = (int)TipoCategoria.CategoriaType.Despesa
    };
}
