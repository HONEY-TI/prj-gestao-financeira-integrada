using MapsterMapper;
using Application.Abstractions;
using Application.Authentication;
using Application.Authentication.Abstractions;
using Application.Dtos;
using Application.Dtos.Abstractions;
using Application.Dtos.Core;
using GlobalException.CustomExceptions.Acesso;
using GlobalException.CustomExceptions.Core;
using Infrastructure.Email.Abstractions;
using Domain.Entities;
using EasyCryptoSalt;
using Microsoft.AspNetCore.Http;
using Repository.Persistency.Abstractions;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text.RegularExpressions;
using System.Text;
using System.Globalization;
using static Domain.Core.ValueObject.PerfilUsuario;

namespace Application.Implementations;

public class AcessoBusinessImpl<DtoCa, DtoLogin> : IAcessoBusiness<DtoCa, DtoLogin> where DtoCa : AcessoDto where DtoLogin : LoginDto, new()
{
    private readonly ICrypto _crypto;
    private readonly IMapper _mapper;
    private readonly IAcessoRepositorioImpl _repositorio;
    private readonly IEmailSender _emailSender;
    private readonly ISigningConfigurations _singingConfiguration;

    private AuthenticationDto AuthenticationException(string message, int statusCode = 400)
    {
        throw new CustomException(message, statusCode);
    }

    private Task<AuthenticationDto> AuthenticationSuccess(Acesso acesso, string refreshToken, Guid sessionId)
    {
        var usuario = acesso.Usuario
            ?? throw new UsuarioInexistenteException();
        var perfilUsuario = usuario.PerfilUsuario
            ?? throw new UsuarioInexistenteException();

        ClaimsIdentity identity = new ClaimsIdentity(new[]
        {
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString("N")),
            new Claim("role", ((Perfil)perfilUsuario.Id).ToString()),
            new Claim(JwtRegisteredClaimNames.Sub, acesso.UsuarioId.ToString()),
            new Claim(
                JwtRegisteredClaimNames.AuthTime,
                DateTimeOffset.UtcNow.ToUnixTimeSeconds().ToString(CultureInfo.InvariantCulture)),
            new Claim("sid", sessionId.ToString()),
        });

        var accessToken = _singingConfiguration.CreateAccessToken(identity);

        var dto = new AuthenticationDto
        {
            Authenticated = true,
            Created = accessToken.CreatedAtUtc.ToString("O", CultureInfo.InvariantCulture),
            Expiration = accessToken.ExpiresAtUtc.ToString("O", CultureInfo.InvariantCulture),
            AccessToken = accessToken.Value,
            RefreshToken = refreshToken
        };

        return Task.FromResult(dto);
    }

    private static void IsValidEmail(string email)
    {
        if (string.IsNullOrEmpty(email) || string.IsNullOrWhiteSpace(email))
            throw new CampoObrigatorioException("Email não pode ser em branco ou nulo!");

        if (email.Length > 256)
            throw new EmailInvalidoException();

        string pattern = @"^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$";
        Regex regex = new Regex(pattern);

        if (!regex.IsMatch(email))
            throw new EmailInvalidoException();
    }

    private void CheckIfUserIsTeste(Guid userIdentity)
    {
        var isUserTeste = _repositorio.Find(accout => accout.Login.Contains("teste@teste.com") && accout.UsuarioId == userIdentity);
        if (isUserTeste is not null)
            throw new CampoObrigatorioException("Senha deste usuário não pode ser atualizada");
    }

    private async Task<(string Token, Guid SessionId)> CreateRefreshTokenSession(Acesso acesso)
    {
        var generatedToken = _singingConfiguration.GenerateRefreshToken(acesso.UsuarioId);
        var token = _crypto.Encrypt(generatedToken.Value);

        var session = new RefreshTokenSession
        {
            AcessoId = acesso.Id,
            TokenHash = HashRefreshToken(token),
            TokenVerifier = token,
            ExpiresAt = generatedToken.ExpiresAtUtc,
        };
        await _repositorio.AddRefreshTokenSession(session);
        return (token, session.Id);
    }

    private async Task<string> RotateRefreshToken(RefreshTokenSession session)
    {
        var generatedToken = _singingConfiguration.GenerateRefreshToken(session.Acesso!.UsuarioId);
        var token = _crypto.Encrypt(generatedToken.Value);
        session.TokenHash = HashRefreshToken(token);
        session.TokenVerifier = token;
        session.ExpiresAt = generatedToken.ExpiresAtUtc;
        await _repositorio.UpdateRefreshTokenSession(session);
        return token;
    }

    private static string HashRefreshToken(string token)
    {
        return Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(token)));
    }

    public AcessoBusinessImpl(IMapper mapper, IAcessoRepositorioImpl repositorio, SigningConfigurations singingConfiguration, IEmailSender emailSender, ICrypto crypto)
    {
        _mapper = mapper;
        _repositorio = repositorio;
        _singingConfiguration = singingConfiguration;
        _emailSender = emailSender;
        _crypto = crypto;
    }

    public async Task Create(DtoCa acessoDto)
    {
        var usuario = _mapper.Map<Usuario>(acessoDto);
        usuario = new Usuario().CreateUsuario(usuario);
        Acesso acesso = _mapper.Map<Acesso>(acessoDto);
        acesso.CreateAccount(usuario, _crypto.Encrypt(acessoDto.Senha));
        await _repositorio.Create(acesso);
    }

    public async Task<AuthenticationDto> ValidateCredentials(DtoLogin loginDto)
    {
        Acesso baseLogin = await _repositorio.Find(c => c.Login.Equals(loginDto.Email))
            ?? throw new UsuarioInexistenteException();

        if (baseLogin?.Usuario?.StatusUsuario == StatusUsuario.Inativo)
            throw new UsuarioInativoException();

        if (!_crypto.Verify(loginDto?.Senha ?? "", baseLogin?.Senha ?? ""))
            throw new SenhaInvalidaException();

        bool credentialsValid = baseLogin is not null && loginDto?.Email == baseLogin.Login;
        if (credentialsValid)
        {
            var (refreshToken, sessionId) = await CreateRefreshTokenSession(baseLogin);
            return await AuthenticationSuccess(baseLogin, refreshToken, sessionId);
        }

        throw new CustomException("Usuário Inválido!", StatusCodes.Status401Unauthorized);
    }

    public async Task<AuthenticationDto> ValidateExternalCredentials(GoogleAuthenticationDto authenticationDto)
    {
        Acesso? baseLogin = await _repositorio.Find(c => (c.ExternalProvider == authenticationDto.ExternalProvider
        && c.ExternalId == authenticationDto.ExternalId)
        && c.Login.Equals(authenticationDto.Email));

        if (baseLogin == null && !string.IsNullOrEmpty(authenticationDto.ExternalProvider))
        {
            var dtoCa = this._mapper.Map<DtoCa>(authenticationDto);
            dtoCa.Senha = Guid.NewGuid().ToString("N");
            await Create(dtoCa);

            baseLogin = await _repositorio.Find(c => c.Login.Equals(dtoCa.Email));
        }

        bool credentialsValid = baseLogin is not null && authenticationDto.Email == baseLogin.Login;
        if (credentialsValid && baseLogin is not null)
        {
            var (refreshToken, sessionId) = await CreateRefreshTokenSession(baseLogin);
            return await AuthenticationSuccess(baseLogin, refreshToken, sessionId);
        }
        return AuthenticationException("Usuário Inválido!");
    }

    public async Task<AuthenticationDto> ValidateCredentials(string refreshToken, Guid? accessUserId = null)
    {
        var session = await _repositorio.FindRefreshTokenSession(HashRefreshToken(refreshToken));
        if (session is null)
        {
            return await RefreshLegacyToken(refreshToken, accessUserId);
        }

        var acesso = session.Acesso;
        if (acesso is null || acesso.Usuario is null)
        {
            await _repositorio.RevokeRefreshTokenSession(session.Id);
            throw new RefreshTokenInvalidoException();
        }

        if (acesso.Usuario.StatusUsuario == StatusUsuario.Inativo)
        {
            await _repositorio.RevokeRefreshTokenSession(session.Id);
            throw new RefreshTokenInvalidoException();
        }

        if (accessUserId.HasValue && acesso.UsuarioId != accessUserId.Value)
        {
            await _repositorio.RevokeRefreshTokenSession(session.Id);
            throw new RefreshTokenInvalidoException();
        }

        var credentialsValid = !session.RevokedAt.HasValue
            && session.ExpiresAt >= DateTime.UtcNow;

        if (!credentialsValid)
        {
            await _repositorio.RevokeRefreshTokenSession(session.Id);
            throw new RefreshTokenInvalidoException();
        }

        var rotatedToken = await RotateRefreshToken(session);
        return await AuthenticationSuccess(acesso, rotatedToken, session.Id);
    }

    private async Task<AuthenticationDto> RefreshLegacyToken(string refreshToken, Guid? accessUserId)
    {
        var acesso = await _repositorio.FindByRefreshToken(refreshToken);
        if (acesso is null)
            throw new RefreshTokenInvalidoException();

        if (acesso.Usuario is null || acesso.Usuario.StatusUsuario == StatusUsuario.Inativo)
        {
            await _repositorio.RevokeRefreshToken(acesso.Id);
            throw new RefreshTokenInvalidoException();
        }

        var credentialsValid = acesso.RefreshTokenExpiry >= DateTime.UtcNow
            && !string.IsNullOrWhiteSpace(acesso.RefreshToken);

        if (!credentialsValid || (accessUserId.HasValue && acesso.UsuarioId != accessUserId.Value))
        {
            await _repositorio.RevokeRefreshToken(acesso.Id);
            throw new RefreshTokenInvalidoException();
        }

        await _repositorio.RevokeRefreshToken(acesso.Id);
        var (rotatedToken, sessionId) = await CreateRefreshTokenSession(acesso);
        return await AuthenticationSuccess(acesso, rotatedToken, sessionId);
    }

    public async Task RevokeToken(Guid idUsuario, Guid? sessionId = null)
    {
        if (sessionId.HasValue)
        {
            await _repositorio.RevokeRefreshTokenSession(sessionId.Value);
            return;
        }

        await _repositorio.RevokeRefreshTokenByUsuarioId(idUsuario);
    }

    public async Task RevokeToken(string refreshToken)
    {
        if (string.IsNullOrWhiteSpace(refreshToken))
            return;

        var session = await _repositorio.FindRefreshTokenSession(HashRefreshToken(refreshToken));
        if (session is not null)
        {
            await _repositorio.RevokeRefreshTokenSession(session.Id);
            return;
        }

        var legacyAccess = await _repositorio.FindByRefreshToken(refreshToken);
        if (legacyAccess is not null)
            await _repositorio.RevokeRefreshToken(legacyAccess.Id);
    }

    public async Task RecoveryPassword(string email)
    {
        IsValidEmail(email);

        var acesso = await _repositorio.Find(account => account.Login.Equals(email))
            ?? throw new UsuarioInexistenteException();
        CheckIfUserIsTeste(acesso.Id);

        string newPassword = Guid.NewGuid().ToString("N").Substring(0, 8);
        try
        {
            await _repositorio.RecoveryPassword(email, newPassword);
            var usuario = acesso.Usuario
                ?? throw new UsuarioInexistenteException();
            _emailSender.SendEmailPassword(usuario, newPassword);
        }
        catch
        {
            throw new EmailException();
        }
    }

    public async Task ChangePassword(Guid idUsuario, string password)
    {
        CheckIfUserIsTeste(idUsuario);
        await _repositorio.ChangePassword(idUsuario, _crypto.Encrypt(password));
    }
}
