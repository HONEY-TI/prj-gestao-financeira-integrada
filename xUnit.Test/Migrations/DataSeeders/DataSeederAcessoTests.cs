using Domain.Core.ValueObject;
using EasyCryptoSalt;
using Infrastructure.DatabaseContexts;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging.Abstractions;
using Migrations.DataSeeders.Seeders;
using Repository.Mapping.Abstractions;

namespace xUnit.Test.Migrations.DataSeeders;

public sealed class DataSeederAcessoTests
{
    [Fact]
    public void Seed_CreatesUsersOnlyOnceAndReusesExistingProfilesAndCategoryTypes()
    {
        using var context = CreateContext();
        var crypto = new Mock<ICrypto>();
        crypto.Setup(item => item.Encrypt(It.IsAny<string>())).Returns("hashed-password");
        var seeder = new DataSeederAcesso(context, crypto.Object);

        seeder.Seed();
        seeder.Seed();

        Assert.Equal(2, context.Acesso.Count());
        Assert.Equal(2, context.Usuario.Count());
        Assert.Equal(2, context.PerfilUsuario.Count());
        Assert.Equal(2, context.TipoCategoria.Count());
        Assert.All(context.Acesso, account => Assert.Equal("hashed-password", account.Senha));
    }

    private static RegisterContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<RegisterContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        return new RegisterContext(options, DatabaseProvider.InMemory, NullLoggerFactory.Instance);
    }
}
