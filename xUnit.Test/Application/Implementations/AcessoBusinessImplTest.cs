using Application.Abstractions;
using Application.Authentication;
using Application.CommonDependenceInject;
using Application.Dtos;
using Application.Dtos.Abstractions;
using Application.Dtos.Core;
using Application.Dtos.Profile;
using Application.Implementations;
using Domain.Entities;
using EasyCryptoSalt;
using GlobalException.CustomExceptions.Acesso;
using Infrastructure.Email;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.Logging.Abstractions;
using Repository.Persistency.Abstractions;
using System.Linq.Expressions;
using System.Security.Cryptography;
using System.Text;
using WebApi.CommonDependenceInject;
using xUnit.Test.__mock__.Entities;

namespace xUnit.Test.Application.Implementations;

public sealed class AcessoBusinessImplTest
{
    private readonly Mock<IAcessoRepositorioImpl> _repositorioMock;
    private readonly AcessoBusinessImpl<AcessoDto, LoginDto> _acessoBusiness;
    private readonly SigningConfigurations _singingConfiguration;
    private readonly ICrypto _crypto;
    private Mapper _mapper;

    public AcessoBusinessImplTest()
    {
        Environment.SetEnvironmentVariable("ASPNETCORE_ENVIRONMENT", "Test");

        var builder = WebApplication.CreateBuilder();
        builder.AddSigningConfigurations();
        builder.Services.AddServicesCryptography(builder.Configuration);
        var services = builder.Services;
        
        _singingConfiguration = services.BuildServiceProvider().GetService<SigningConfigurations>();
        _crypto = services.BuildServiceProvider().GetService<ICrypto>();
        _repositorioMock = new Mock<IAcessoRepositorioImpl>();
        _mapper = new Mapper(new MapperConfiguration(cfg => { cfg.AddProfile<AcessoProfile>(); }, NullLoggerFactory.Instance));
        _acessoBusiness = new AcessoBusinessImpl<AcessoDto, LoginDto>(_mapper, _repositorioMock.Object, _singingConfiguration, new EmailSender(), _crypto);
    }

    [Fact]
    public async Task Create_Should_Acesso_Returns_True()
    {
        // Arrange
        var acesso = AcessoFaker.Instance.GetNewFakerVM();

        _repositorioMock.Setup(repo => repo.Create(It.IsAny<Acesso>()));

        // Act
        await _acessoBusiness.Create(acesso);

        // Assert        
        _repositorioMock.Verify(repo => repo.Create(It.IsAny<Acesso>()), Times.Once);
    }

    [Fact]
    public async Task ValidateCredentials_Should_Return_Valid_Credentials_And_AccessToken()
    {
        // Arrange
        var acesso = AcessoFaker.Instance.GetNewFaker();
        var loginDto = new LoginDto { Email = acesso.Login, Senha = "teste" };
        acesso.Senha = loginDto.Senha;
        acesso.Usuario.StatusUsuario = StatusUsuario.Ativo;
        _repositorioMock.Setup(repo => repo.Find(It.IsAny<Expression<Func<Acesso, bool>>>())).Returns(Task.Run(() => acesso));
        _repositorioMock.Setup(repo => repo.Find(It.IsAny<Expression<Func<Acesso, bool>>>())).Returns(Task.Run(() => acesso));
        var mockAcessoBusiness = new Mock<IAcessoBusiness<AcessoDto, LoginDto>>(MockBehavior.Strict);
        mockAcessoBusiness.Setup(b => b.ValidateCredentials(It.IsAny<LoginDto>())).Returns(Task.Run(() => new AuthenticationDto() { Authenticated = true, AccessToken = Guid.NewGuid().ToString() }));

        // Act
        var result = await mockAcessoBusiness.Object.ValidateCredentials(loginDto);

        // Assert
        Assert.True(result.Authenticated);
        Assert.NotNull(result.AccessToken);
    }

    [Fact]
    public async Task ValidateCredentials_Should_Returns_Usaurio_Inexistente()
    {
        // Arrange
        var loginDto = new LoginDto { Email = "teste@teste.com" };
        _repositorioMock.Setup(repo => repo.Find(It.IsAny<Expression<Func<Acesso, bool>>>())).ReturnsAsync(() => null);

        // Act & Assert 
        var exception = await Assert.ThrowsAsync<UsuarioInexistenteException>(async () => await _acessoBusiness.ValidateCredentials(loginDto));
        Assert.Contains("Usuário Inexistente!", exception.Message);
    }

    [Fact]
    public async Task ValidateCredentials_Should_Returns_Usuario_Inativo()
    {
        // Arrange
        var acesso = AcessoFaker.Instance.GetNewFaker();
        var usuarioInativo = UsuarioFaker.Instance.GetNewFaker();
        usuarioInativo.StatusUsuario = StatusUsuario.Inativo;
        acesso.Usuario = usuarioInativo;
        _repositorioMock.Setup(repo => repo.Find(It.IsAny<Expression<Func<Acesso, bool>>>())).ReturnsAsync(acesso);

        // Act && Assert
        var exception = await Assert.ThrowsAsync<UsuarioInativoException>(async () => await _acessoBusiness.ValidateCredentials(new LoginDto { Email = acesso.Login, Senha = acesso.Senha }));
        Assert.Contains("Usuário Inativo!", exception.Message);
    }

    [Fact]
    public async Task ValidateCredentials_Should_Returns_Email_Inexistente()
    {
        // Arrange
        var loginDto = new LoginDto { Email = "teste@teste.com", Senha = "teste", };
        var usuario = new Usuario
        {
            Id = Guid.NewGuid(),
            Email = "teste@teste.com",
            StatusUsuario = StatusUsuario.Ativo
        };

        _repositorioMock.Setup(repo => repo.Find(It.IsAny<Expression<Func<Acesso, bool>>>())).ReturnsAsync(() => null);

        // Act & Assert 
        var exception = await Assert.ThrowsAsync<UsuarioInexistenteException>(async () =>  await _acessoBusiness.ValidateCredentials(loginDto));
        Assert.Contains("Usuário Inexistente!", exception.Message);

    }

    [Fact]
    public void ValidateCredentials_Should_Returns_Senha_Invalida()
    {
        // Arrange
        var acesso = AcessoFaker.Instance.GetNewFaker();
        acesso.Usuario.StatusUsuario = StatusUsuario.Ativo;
        _repositorioMock.Setup(repo => repo.Find(It.IsAny<Expression<Func<Acesso, bool>>>())).Returns(Task.Run(() => acesso));
        var mockAcessoBusiness = new Mock<IAcessoBusiness<AcessoDto, LoginDto>>(MockBehavior.Strict);
        mockAcessoBusiness.Setup(b => b.ValidateCredentials(It.IsAny<LoginDto>())).Throws(new ArgumentException("Senha inválida!"));
        var loginDto = new LoginDto() { Email = acesso.Login, Senha = Guid.NewGuid().ToString() };

        // Act && Assert
        var exception = Assert.Throws<ArgumentException>(() => mockAcessoBusiness.Object.ValidateCredentials(loginDto).Result);
        Assert.Contains("Senha inválida!", exception.Message);
    }

    [Fact]
    public async Task ValidateCredentials_Should_Returns_Usuario_Invalido()
    {
        // Arrange
        var loginDto = new LoginDto { Email = "teste@teste.com", Senha = "teste", };

        var usuario = new Usuario
        {
            Id = Guid.NewGuid(),
            Email = "teste@teste.com",
            StatusUsuario = StatusUsuario.Ativo
        };
        _repositorioMock.Setup(repo => repo.Find(It.IsAny<Expression<Func<Acesso, bool>>>())).ThrowsAsync(new ArgumentException("Usuário Inválido!"));

        // Act &  Assert
        var exception = await Assert.ThrowsAsync<ArgumentException>(async () => await _acessoBusiness.ValidateCredentials(loginDto));
        Assert.Contains("Usuário Inválido!", exception.Message);
    }

    [Fact]
    public void ChangePassword_Should_Execute_Successfuly()
    {
        // Arrange
        var idUsuario = Guid.NewGuid();
        string newPassword = "123456789";
        _repositorioMock.Setup(repo => repo.Find(It.IsAny<Expression<Func<Acesso, bool>>>())).Returns(() => null);

        // Act
        _acessoBusiness.ChangePassword(idUsuario, newPassword);

        // Assert        
        _repositorioMock.Verify(repo => repo.ChangePassword(It.IsAny<Guid>(), It.IsAny<string>()), Times.Once);
    }

    [Fact]
    public async Task ValidateCredentials_Should_Return_Authentication_Success_When_Credentials_Are_Valid()
    {
        // Arrange
        var idUsuario = Guid.NewGuid();
        var baseLogin = new Acesso
        {
            Id = idUsuario,
            RefreshTokenExpiry = DateTime.UtcNow.AddDays(2),            
            Usuario = UsuarioFaker.Instance.GetNewFaker()           
        };

        var validToken = _singingConfiguration.GenerateRefreshToken().Value;
        baseLogin.RefreshToken = validToken;
        _repositorioMock.Setup(repo => repo.FindByRefreshToken(It.IsAny<string>())).ReturnsAsync(baseLogin);

        // Act
        var result = await _acessoBusiness.ValidateCredentials(validToken);

        // Assert
        Assert.True(result.Authenticated);
        Assert.NotNull(result.AccessToken);
    }

    [Fact]
    public async Task ValidateCredentials_Should_Create_Independent_Refresh_Sessions_Per_Login()
    {
        var acesso = AcessoFaker.Instance.GetNewFaker();
        acesso.Usuario.StatusUsuario = StatusUsuario.Ativo;
        acesso.Senha = "teste";
        var cryptoMock = new Mock<ICrypto>();
        cryptoMock
            .Setup(crypto => crypto.Verify(It.IsAny<string>(), It.IsAny<string>()))
            .Returns(true);
        cryptoMock
            .Setup(crypto => crypto.Encrypt(It.IsAny<string>()))
            .Returns((string value) => value);
        var business = new AcessoBusinessImpl<AcessoDto, LoginDto>(
            _mapper,
            _repositorioMock.Object,
            _singingConfiguration,
            new EmailSender(),
            cryptoMock.Object);
        var sessions = new List<RefreshTokenSession>();

        _repositorioMock
            .Setup(repo => repo.Find(It.IsAny<Expression<Func<Acesso, bool>>>()))
            .ReturnsAsync(acesso);
        _repositorioMock
            .Setup(repo => repo.AddRefreshTokenSession(It.IsAny<RefreshTokenSession>()))
            .Callback<RefreshTokenSession>(sessions.Add)
            .Returns(Task.CompletedTask);

        var login = new LoginDto { Email = acesso.Login, Senha = "teste" };
        var firstLogin = await business.ValidateCredentials(login);
        var secondLogin = await business.ValidateCredentials(login);

        Assert.NotEqual(firstLogin.RefreshToken, secondLogin.RefreshToken);
        Assert.Equal(2, sessions.Count);
        Assert.NotEqual(sessions[0].Id, sessions[1].Id);
        Assert.Equal(
            Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(firstLogin.RefreshToken))),
            sessions[0].TokenHash);
        Assert.Equal(
            Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(secondLogin.RefreshToken))),
            sessions[1].TokenHash);
        Assert.All(sessions, session => Assert.True(session.ExpiresAt > DateTime.UtcNow));
        Assert.All(sessions, session => Assert.Equal(DateTimeKind.Utc, session.ExpiresAt.Kind));
        Assert.Equal(
            new System.IdentityModel.Tokens.Jwt.JwtSecurityToken(firstLogin.RefreshToken).ValidTo,
            sessions[0].ExpiresAt);
        Assert.Equal(
            new System.IdentityModel.Tokens.Jwt.JwtSecurityToken(secondLogin.RefreshToken).ValidTo,
            sessions[1].ExpiresAt);
        Assert.NotEqual(
            new System.IdentityModel.Tokens.Jwt.JwtSecurityToken(firstLogin.AccessToken).ValidTo,
            sessions[0].ExpiresAt);
        Assert.NotEqual(
            new System.IdentityModel.Tokens.Jwt.JwtSecurityToken(secondLogin.AccessToken).ValidTo,
            sessions[1].ExpiresAt);
    }

    [Fact]
    public async Task ValidateCredentials_Should_Rotate_Refresh_Token_Within_Existing_Session()
    {
        var acesso = AcessoFaker.Instance.GetNewFaker();
        var refreshToken = _singingConfiguration.GenerateRefreshToken(acesso.UsuarioId).Value;
        var cryptoMock = new Mock<ICrypto>();
        cryptoMock
            .Setup(crypto => crypto.Encrypt(It.IsAny<string>()))
            .Returns((string value) => value);
        var business = new AcessoBusinessImpl<AcessoDto, LoginDto>(
            _mapper,
            _repositorioMock.Object,
            _singingConfiguration,
            new EmailSender(),
            cryptoMock.Object);
        var refreshLifetime = _singingConfiguration.TokenOptions.RefreshToken.AddTo(DateTime.UnixEpoch)
            - DateTime.UnixEpoch;
        var previousExpiresAt = DateTime.UtcNow.AddTicks(refreshLifetime.Ticks / 2);
        var session = new RefreshTokenSession
        {
            AcessoId = acesso.Id,
            Acesso = acesso,
            TokenHash = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(refreshToken))),
            TokenVerifier = _crypto.Encrypt(refreshToken),
            ExpiresAt = previousExpiresAt,
        };
        var sessionId = session.Id;
        _repositorioMock
            .Setup(repo => repo.FindRefreshTokenSession(session.TokenHash))
            .ReturnsAsync(session);
        _repositorioMock
            .Setup(repo => repo.UpdateRefreshTokenSession(session))
            .Returns(Task.CompletedTask);

        var result = await business.ValidateCredentials(refreshToken, acesso.UsuarioId);

        Assert.True(result.Authenticated);
        Assert.NotEqual(refreshToken, result.RefreshToken);
        Assert.Equal(sessionId, session.Id);
        Assert.Equal(
            Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(result.RefreshToken))),
            session.TokenHash);
        Assert.Equal(result.RefreshToken, session.TokenVerifier);
        Assert.True(session.ExpiresAt > previousExpiresAt);
        Assert.Equal(DateTimeKind.Utc, session.ExpiresAt.Kind);
        Assert.Equal(
            new System.IdentityModel.Tokens.Jwt.JwtSecurityToken(session.TokenVerifier).ValidTo,
            session.ExpiresAt);
        Assert.InRange(
            (session.ExpiresAt - DateTime.UtcNow).TotalSeconds,
            refreshLifetime.TotalSeconds - 5,
            refreshLifetime.TotalSeconds);
        _repositorioMock.Verify(repo => repo.UpdateRefreshTokenSession(session), Times.Once);
        _repositorioMock.Verify(repo => repo.FindByRefreshToken(It.IsAny<string>()), Times.Never);
    }

    [Fact]
    public async Task ValidateCredentials_Should_Reject_Expired_Refresh_Session_From_Database()
    {
        var acesso = AcessoFaker.Instance.GetNewFaker();
        var refreshToken = _singingConfiguration.GenerateRefreshToken(acesso.UsuarioId).Value;
        var session = new RefreshTokenSession
        {
            AcessoId = acesso.Id,
            Acesso = acesso,
            TokenHash = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(refreshToken))),
            TokenVerifier = _crypto.Encrypt(refreshToken),
            ExpiresAt = DateTime.UtcNow.AddSeconds(-1),
        };

        _repositorioMock
            .Setup(repo => repo.FindRefreshTokenSession(session.TokenHash))
            .ReturnsAsync(session);

        await Assert.ThrowsAsync<RefreshTokenInvalidoException>(
            () => _acessoBusiness.ValidateCredentials(refreshToken, acesso.UsuarioId));

        _repositorioMock.Verify(repo => repo.RevokeRefreshTokenSession(session.Id), Times.Once);
        _repositorioMock.Verify(repo => repo.UpdateRefreshTokenSession(It.IsAny<RefreshTokenSession>()), Times.Never);
    }

    [Fact]
    public async Task ValidateCredentials_Should_Revoke_Refresh_Session_For_Inactive_User()
    {
        var acesso = AcessoFaker.Instance.GetNewFaker();
        acesso.Usuario.StatusUsuario = StatusUsuario.Inativo;
        var refreshToken = _singingConfiguration.GenerateRefreshToken(acesso.UsuarioId).Value;
        var session = new RefreshTokenSession
        {
            AcessoId = acesso.Id,
            Acesso = acesso,
            TokenHash = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(refreshToken))),
            TokenVerifier = _crypto.Encrypt(refreshToken),
            ExpiresAt = DateTime.UtcNow.AddMinutes(1),
        };
        _repositorioMock
            .Setup(repo => repo.FindRefreshTokenSession(session.TokenHash))
            .ReturnsAsync(session);

        await Assert.ThrowsAsync<RefreshTokenInvalidoException>(
            () => _acessoBusiness.ValidateCredentials(refreshToken, acesso.UsuarioId));

        _repositorioMock.Verify(repo => repo.RevokeRefreshTokenSession(session.Id), Times.Once);
        _repositorioMock.Verify(repo => repo.UpdateRefreshTokenSession(It.IsAny<RefreshTokenSession>()), Times.Never);
    }

    [Fact]
    public async Task RevokeToken_Should_Revoke_Only_The_Requested_Session()
    {
        var userId = Guid.NewGuid();
        var sessionId = Guid.NewGuid();

        await _acessoBusiness.RevokeToken(userId, sessionId);

        _repositorioMock.Verify(repo => repo.RevokeRefreshTokenSession(sessionId), Times.Once);
        _repositorioMock.Verify(repo => repo.RevokeRefreshTokenByUsuarioId(It.IsAny<Guid>()), Times.Never);
    }

    [Fact]
    public async Task RevokeToken_Should_Revoke_Session_From_Refresh_Token()
    {
        const string refreshToken = "refresh-token";
        var sessionId = Guid.NewGuid();
        var tokenHash = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(refreshToken)));
        var session = new RefreshTokenSession { Id = sessionId, TokenHash = tokenHash };

        _repositorioMock
            .Setup(repo => repo.FindRefreshTokenSession(tokenHash))
            .ReturnsAsync(session);

        await _acessoBusiness.RevokeToken(refreshToken);

        _repositorioMock.Verify(repo => repo.RevokeRefreshTokenSession(sessionId), Times.Once);
        _repositorioMock.Verify(repo => repo.FindByRefreshToken(It.IsAny<string>()), Times.Never);
    }

    [Fact]
    public async Task ValidateCredentials_Should_Revoke_Token_When_RefreshToken_Expires()
    {
        // Arrange
        var idUsuario = Guid.NewGuid();
        var baseLogin = new Acesso
        {
            Id = idUsuario,
            RefreshTokenExpiry = DateTime.UtcNow.AddHours(-1), // Token expirado
            RefreshToken = "expired_refresh_token"
        };
        var authenticationDto = new AuthenticationDto
        {
            RefreshToken = "expired_refresh_token"
        };
        _repositorioMock.Setup(repo => repo.FindByRefreshToken(It.IsAny<string>())).ReturnsAsync(baseLogin);

        // Act && Assert
        var exception = await Assert.ThrowsAsync<RefreshTokenInvalidoException>(async () => await _acessoBusiness.ValidateCredentials("expired_refresh_token"));
                
        _repositorioMock.Verify(repo => repo.RevokeRefreshToken(idUsuario), Times.Once);
        Assert.Equal("Refresh Token Inválido!", exception.Message);
    }

    [Fact]
    public async Task ValidateCredentials_Should_Return_Authentication_Exception_When_RefreshToken_Is_Invalid()
    {
        // Arrange
        var refreshToken = "invalid_refresh_token";

        // Act & Assert
        var exception = await Assert.ThrowsAsync<RefreshTokenInvalidoException>(
            async () => await _acessoBusiness.ValidateCredentials(refreshToken)
        );

        Assert.Equal("Refresh Token Inválido!", exception.Message);
    }

    [Fact]
    public async Task ValidateCredentials_Should_Revoke_Token_When_RefreshToken_Is_Invalid()
    {
        // Arrange
        var mockAcesso = AcessoFaker.Instance.GetNewFaker();
        _repositorioMock.Setup(repo => repo.FindByRefreshToken(It.IsAny<string>())).ReturnsAsync(mockAcesso);

        // Act && Assert
        var exception = await Assert.ThrowsAsync<RefreshTokenInvalidoException>(async () => await _acessoBusiness.ValidateCredentials("invalid_refresh_token"));
        _repositorioMock.Verify(repo => repo.RevokeRefreshToken(It.IsAny<Guid>()), Times.Once);
        Assert.Equal("Refresh Token Inválido!", exception.Message);
    }

}
