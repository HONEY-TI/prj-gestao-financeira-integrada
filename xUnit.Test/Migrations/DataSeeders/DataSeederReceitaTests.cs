using Domain.Core.ValueObject;
using Domain.Entities;
using Infrastructure.DatabaseContexts;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging.Abstractions;
using Migrations.DataSeeders.Seeders;
using Repository.Mapping.Abstractions;

namespace xUnit.Test.Migrations.DataSeeders;

public sealed class DataSeederReceitaTests
{
    [Fact]
    public void Seed_WhenUserHasNoIncomeCategories_DoesNotCreateIncome()
    {
        using var context = CreateContext();
        context.Usuario.Add(CreateUser());
        context.SaveChanges();

        new DataSeederReceita(context).Seed();

        Assert.Empty(context.Receita);
    }

    [Fact]
    public void Insert_WhenUserHasIncomeCategories_CreatesIncomeAcrossConfiguredYears()
    {
        using var context = CreateContext();
        var user = CreateUser();
        context.Usuario.Add(user);
        context.SaveChanges();
        context.Categoria.AddRange(
            CreateCategory(user.Id, "Salário"),
            CreateCategory(user.Id, "Investimento"),
            CreateCategory(user.Id, "Benefício"),
            CreateCategory(user.Id, "Outros"));
        context.SaveChanges();

        new DataSeederReceita(context).Insert();

        Assert.Equal(180, context.Receita.Count());
        Assert.All(context.Receita, income => Assert.Equal(user.Id, income.UsuarioId));
    }

    private static RegisterContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<RegisterContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        return new RegisterContext(options, DatabaseProvider.InMemory, NullLoggerFactory.Instance);
    }

    private static Usuario CreateUser() => new()
    {
        Nome = "Test",
        SobreNome = "User",
        Email = "test@example.com",
        Telefone = "123",
        StatusUsuario = StatusUsuario.Ativo
    };

    private static Categoria CreateCategory(Guid userId, string description) => new()
    {
        UsuarioId = userId,
        Descricao = description,
        TipoCategoriaId = (int)TipoCategoria.CategoriaType.Receita
    };
}
