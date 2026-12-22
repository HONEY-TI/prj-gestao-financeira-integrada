using Infrastructure.Email;
using Repository.Mapping.Abstractions;
using Domain.Core.ValueObject;
using Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Repository.Persistency.Abstractions;
using System.Linq.Expressions;
using xUnit.Test.__mock__.Entities;
using xUnit.Test.__mock__.Repository;
using xUnit.Test.Repository.Persistency.Implementations.Fixtures;
using Repository.Persistency.Implementations;

namespace xUnit.Test.Repository.Persistency.Implementations;

public sealed class AcessoRepositorioImplTest : IDisposable
{
    private readonly AcessoRepositorioFixture _fixture;

    public AcessoRepositorioImplTest()
    {
        _fixture = new AcessoRepositorioFixture();
    }

    public void Dispose()
    {
        _fixture.Dispose();
    }

    [Fact]
    public async Task Create_Should_Insert_Acesso_When_New()
    {
        // Arrange 
        var context = _fixture.Context;
        var mockRepository = _fixture.Repository.Object;
        var mockAcesso = AcessoFaker.Instance.GetNewFaker();

        // Act
        await mockRepository.Create(mockAcesso);

        // Assert
        var acesso = await mockRepository.Find(c => c.Login == mockAcesso.Login);
        Assert.NotNull(acesso);
        Assert.Equal(mockAcesso.Login, acesso.Login);
    }    
    
    [Fact]
    public async Task Create_Should_Propagate_SaveChanges_Failure()
    {
        using var context = CreateFailingContext("Create failed.");
        var repository = new AcessoRepositorioImpl(context);
        var acesso = AcessoFaker.Instance.GetNewFaker();

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(() => repository.Create(acesso));

        Assert.Equal("Create failed.", exception.Message);
    }

    [Fact]
    public async Task FindByEmail_Should_Returns_Acesso()
    {
        // Arrange and Setup Repository
        var context = _fixture.Context;
        var mockRepository = Mock.Get<IAcessoRepositorioImpl>(_fixture.MockRepository.Object);
        var mockAcesso = context.Acesso.ToList().First();

        // Act
        var result = await mockRepository.Object.Find(c => c.Equals(mockAcesso));

        // Assert
        Assert.NotNull(result);
        Assert.IsType<Acesso>(result);
        Assert.Equal(mockAcesso, result);
    }

    [Fact]
    public async Task RefreshTokenSession_Should_Be_Persisted_Found_And_Revoked()
    {
        var context = _fixture.Context;
        var acesso = await context.Acesso.FirstAsync();
        var repository = new AcessoRepositorioImpl(context);
        var session = new RefreshTokenSession
        {
            AcessoId = acesso.Id,
            TokenHash = Guid.NewGuid().ToString("N").PadRight(64, 'A'),
            TokenVerifier = "test-token-verifier",
            ExpiresAt = DateTime.UtcNow.AddDays(1),
        };

        await repository.AddRefreshTokenSession(session);
        var found = await repository.FindRefreshTokenSession(session.TokenHash);

        Assert.NotNull(found);
        Assert.Equal(session.Id, found.Id);
        Assert.Equal(acesso.Id, found.AcessoId);
        Assert.Null(found.RevokedAt);

        await repository.RevokeRefreshTokenSession(session.Id);

        var revoked = await repository.FindRefreshTokenSession(session.TokenHash);
        Assert.NotNull(revoked?.RevokedAt);
    }

    [Fact]
    public async Task RecoveryPassword_Should_Update_Password()
    {
        // Arrange
        var newPassword = "!12345";
        var options = new DbContextOptionsBuilder<RegisterContext>().UseInMemoryDatabase(databaseName: "RecoveryPassword_Should_Returns_True").Options;
        using var context = new RegisterContext(options, DatabaseProvider.MySql, Usings.GetLogerFactory());
        context.PerfilUsuario.Add(new PerfilUsuario(PerfilUsuario.Perfil.Admin));
        context.PerfilUsuario.Add(new PerfilUsuario(PerfilUsuario.Perfil.User));
        context.SaveChanges();
        var lstAcesso = MockAcesso.Instance.GetAcessos().ToList();
        lstAcesso.ForEach(c => c.Usuario.PerfilUsuario = context.PerfilUsuario.First(tc => tc.Id == c.Usuario.PerfilUsuario.Id));
        var mockAcesso = new Acesso { Login = lstAcesso.Last().Login };
        context.AddRange(lstAcesso);
        context.SaveChanges();
        var repository = new AcessoRepositorioImpl(context);

        await repository.RecoveryPassword(mockAcesso.Login, newPassword);

        Assert.Equal(newPassword, context.Acesso.Single(access => access.Login == mockAcesso.Login).Senha);
    }

    [Fact]
    public async Task RecoveryPassword_Should_Propagate_SaveChanges_Failure()
    {
        using var context = CreateFailingContext("Recovery failed.");
        var repository = new AcessoRepositorioImpl(context);
        var login = _fixture.Context.Acesso.First().Login;

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => repository.RecoveryPassword(login, "new-password"));

        Assert.Equal("Recovery failed.", exception.Message);
    }

    [Fact]
    public async Task RecoveryPassword_Should_Throw_When_Login_Does_Not_Exist()
    {
        var repository = new AcessoRepositorioImpl(_fixture.Context);

        await Assert.ThrowsAsync<InvalidOperationException>(
            () => repository.RecoveryPassword("missing@example.com", "new-password"));
    }

    [Fact]
    public async Task ChangePassword_Should_Throw_When_Access_Account_Is_Missing()
    {
        var repository = new AcessoRepositorioImpl(_fixture.Context);

        await Assert.ThrowsAsync<Exception>(
            () => repository.ChangePassword(Guid.Empty, "new-password"));
    }

    [Fact]
    public async Task ChangePassword_Should_Update_Password()
    {
        // Arrange
        var options = new DbContextOptionsBuilder<RegisterContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString()) // Banco único por teste
            .Options;

        using var context = new RegisterContext(options, DatabaseProvider.MySql, Usings.GetLogerFactory());

        context.PerfilUsuario.Add(new PerfilUsuario(PerfilUsuario.Perfil.Admin));
        context.PerfilUsuario.Add(new PerfilUsuario(PerfilUsuario.Perfil.User));
        await context.SaveChangesAsync();

        var lstAcesso = MockAcesso.Instance.GetAcessos();
        lstAcesso.ForEach(c =>
            c.Usuario.PerfilUsuario = context.PerfilUsuario.First(tc => tc.Id == c.Usuario.PerfilUsuario.Id)
        );

        context.AddRange(lstAcesso);
        await context.SaveChangesAsync();

        var repository = new AcessoRepositorioImpl(context);
        var acesso = context.Acesso.Last();

        var novaSenha = "!12345";

        // Act
        await repository.ChangePassword(acesso.UsuarioId, novaSenha);

        // Assert
        var acessoAtualizado = context.Acesso.First(c => c.UsuarioId == acesso.UsuarioId);
        Assert.Equal(novaSenha, acessoAtualizado.Senha);
    }


    [Fact]
    public async Task ChangePassword_Should_Propagate_SaveChanges_Failure()
    {
        using var context = CreateFailingContext("Change password failed.");
        var repository = new AcessoRepositorioImpl(context);
        var userId = _fixture.Context.Acesso.First().UsuarioId;

        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => repository.ChangePassword(userId, "new-password"));

        Assert.Equal("Change password failed.", exception.Message);
    }

    [Fact]
    public async Task Create_Should_Throw_When_AcessoId_IsAlreadyTracked()
    {
        var context = _fixture.Context;
        var existing = context.Acesso.Include(access => access.Usuario).First();
        var duplicate = new Acesso
        {
            Id = existing.Id,
            Login = existing.Login,
            Senha = existing.Senha,
            UsuarioId = existing.UsuarioId,
            Usuario = existing.Usuario,
        };
        var repository = new AcessoRepositorioImpl(context);

        await Assert.ThrowsAsync<InvalidOperationException>(() => repository.Create(duplicate));
    }


    [Fact]
    public async Task FindById_Should_Return_Acesso_When_User_Exists()
    {
        // Arrange
        var context = _fixture.Context;
        var mockRepository = Mock.Get<IAcessoRepositorioImpl>(_fixture.MockRepository.Object);
        var mockAcesso = context.Acesso.ToList().First();

        // Act
        var result = await mockRepository.Object.Find(acesso => acesso.Id.Equals(mockAcesso.Id));

        // Assert
        Assert.NotNull(result);
        Assert.Equal(mockAcesso, result);
    }

    [Fact]
    public async Task FindById_Should_Return_Null_When_User_Not_Exists()
    {
        // Arrange
        var context = _fixture.Context;
        var repository = new AcessoRepositorioImpl(context);
        var nonExistingId = Guid.NewGuid(); // se Id for Guid, não faz sentido usar -1

        // Act
        var result = await repository.Find(acesso => acesso.Id == nonExistingId);

        // Assert
        Assert.Null(result);
    }

    [Fact]
    public async Task RevokeToken_Should_Throw_Exception_When_User_Not_Exists()
    {
        // Arrange
        var context = _fixture.Context;
        var mockRepository = Mock.Get<IAcessoRepositorioImpl>(_fixture.MockRepository.Object);
        var nonExistingId = Guid.Empty;

        // Act
        var exception = await Assert.ThrowsAsync<ArgumentException>(() => mockRepository.Object.RevokeRefreshToken((Guid.Empty)));

        // Assert
        Assert.Equal("Token inexistente!", exception.Message);
    }

    [Fact]
    public async Task RevokeToken_Should_Remove_Token_When_User_Exists()
    {
        // Arrange
        var context = _fixture.Context;
        var mockAcesso = context.Acesso.Last();
        mockAcesso.RefreshToken = "token123";
        mockAcesso.RefreshTokenExpiry = DateTime.UtcNow.AddDays(1);

        var repository = new AcessoRepositorioImpl(context);

        // Act
        await repository.RevokeRefreshToken(mockAcesso.Id);

        // Assert
        var acessoDb = context.Acesso.Find(mockAcesso.Id);

        Assert.NotNull(acessoDb);
        Assert.Equal(string.Empty, acessoDb.RefreshToken);
        Assert.Null(acessoDb.RefreshTokenExpiry);
    }



    [Fact]
    public void Create_Should_Configure_Login_As_Unique_In_Persistence()
    {
        var loginIndex = _fixture.Context.Model
            .FindEntityType(typeof(Acesso))!
            .GetIndexes()
            .Single(index => index.Properties.Any(property => property.Name == nameof(Acesso.Login)));

        Assert.True(loginIndex.IsUnique);
    }

    [Fact]
    public void RecoveryPassword_Should_Update_Senha()
    {
        // Arrange
        var context = _fixture.Context;
        var repository = new AcessoRepositorioImpl(context);
        var mockAcesso = context.Acesso.First();
        var newPassword = "!12345";

        // Act
        repository.RecoveryPassword(mockAcesso.Login, newPassword);

        // Assert
        var result = context.Acesso.First(c => c.Login == mockAcesso.Login);
        Assert.Equal(newPassword, result.Senha);
    }

    [Fact]
    public async Task ChangePassword_Should_Update_Senha()
    {
        // Arrange
        var context = _fixture.Context;
        var repository = new AcessoRepositorioImpl(context);
        var mockAcesso = context.Acesso.First();
        var newPassword = "!54321";

        // Act
        await repository.ChangePassword(mockAcesso.UsuarioId, newPassword);

        // Assert
        var result = context.Acesso.First(c => c.Id == mockAcesso.Id);
        Assert.Equal(newPassword, result.Senha);
    }

    [Fact]
    public void RevokeToken_Should_Clear_Token_When_User_Exists()
    {
        // Arrange
        var context = _fixture.Context;
        var repository = _fixture.MockRepository.Object;
        var mockAcesso = context.Acesso.First();
        mockAcesso.RefreshToken = "valid-token";
        mockAcesso.RefreshTokenExpiry = DateTime.UtcNow.AddHours(1);

        // Act
        repository.RevokeRefreshToken(mockAcesso.Id);

        // Assert
        var result = context.Acesso.First(c => c.Id == mockAcesso.Id);
        Assert.Equal(string.Empty, result.RefreshToken);
        Assert.Null(result.RefreshTokenExpiry);
    }

    [Fact]
    public async Task FindByRefreshToken_Should_Return_Acesso()
    {
        // Arrange
        var context = _fixture.Context;
        var repository = _fixture.MockRepository.Object;
        var mockAcesso = context.Acesso.First();
        mockAcesso.RefreshToken = "refresh-123";
        context.SaveChanges();

        // Act
        var result = await repository.FindByRefreshToken("refresh-123");

        // Assert
        Assert.NotNull(result);
        Assert.Equal(mockAcesso.Login, result.Login);
    }

    [Fact]
    public async Task Find_Should_Return_Acesso_When_Exists()
    {
        // Arrange
        var context = _fixture.Context;
        var repository = new AcessoRepositorioImpl(context);
        var mockAcesso = context.Acesso.First();

        // Act
        var result = await repository.Find(c => c.Id == mockAcesso.Id);

        // Assert
        Assert.NotNull(result);
        Assert.Equal(mockAcesso.Id, result.Id);
    }

    [Fact]
    public async Task Find_Should_Return_Null_When_Not_Exists()
    {
        // Arrange
        var context = _fixture.Context;
        var repository = new AcessoRepositorioImpl(context);

        // Act
        var result = await repository.Find(c => c.Id == Guid.NewGuid());

        // Assert
        Assert.Null(result);
    }

    private RegisterContext CreateFailingContext(string failureMessage)
    {
        return new FailingSaveChangesContext(
            _fixture.Options,
            DatabaseProvider.MySql,
            Usings.GetLogerFactory(),
            failureMessage);
    }

    private sealed class FailingSaveChangesContext : RegisterContext
    {
        private readonly string _failureMessage;

        public FailingSaveChangesContext(
            DbContextOptions<RegisterContext> options,
            DatabaseProvider provider,
            ILoggerFactory loggerFactory,
            string failureMessage)
            : base(options, provider, loggerFactory)
        {
            _failureMessage = failureMessage;
        }

        public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
        {
            return Task.FromException<int>(new InvalidOperationException(_failureMessage));
        }
    }


    [Fact]
    public void RefreshTokenInfo_Should_Update_Acesso()
    {
        // Arrange
        var context = _fixture.Context;
        var repository = new AcessoRepositorioImpl(context);
        var mockAcesso = context.Acesso.First();
        var originalToken = mockAcesso.RefreshToken;

        mockAcesso.RefreshToken = "new-refresh-token";

        // Act
        repository.RefreshTokenInfo(mockAcesso);

        // Assert
        var updatedAcesso = context.Acesso.First(c => c.Id == mockAcesso.Id);
        Assert.Equal("new-refresh-token", updatedAcesso.RefreshToken);
        Assert.NotEqual(originalToken, updatedAcesso.RefreshToken);
    }

}
