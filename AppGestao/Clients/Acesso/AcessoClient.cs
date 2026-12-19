using Application.Abstractions;
using Application.Dtos;
using Application.Dtos.Abstractions;
using Application.Dtos.Core;
using AppGestao.Web.Clients.Shared;

namespace AppGestao.Web.Clients.Acesso;

public sealed class AcessoClient(IAcessoBusiness<AcessoDto, LoginDto> business) : IAcessoClient
{
    private readonly IAcessoBusiness<AcessoDto, LoginDto> _business =
        business ?? throw new ArgumentNullException(nameof(business));

    public Task CreateAsync(AcessoDto acesso)
    {
        ArgumentNullException.ThrowIfNull(acesso);
        return _business.Create(acesso);
    }

    public Task<AuthenticationDto> SignInAsync(LoginDto login)
    {
        ArgumentNullException.ThrowIfNull(login);
        return _business.ValidateCredentials(login);
    }

    public Task<AuthenticationDto> SignInWithGoogleAsync(GoogleAuthenticationDto authentication)
    {
        ArgumentNullException.ThrowIfNull(authentication);
        return _business.ValidateExternalCredentials(authentication);
    }

    public Task<AuthenticationDto> RefreshAsync(string refreshToken, Guid? userId = null)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(refreshToken);
        if (userId == Guid.Empty)
        {
            throw new ArgumentException("User ID cannot be empty.", nameof(userId));
        }

        return _business.ValidateCredentials(refreshToken, userId);
    }

    public Task ChangePasswordAsync(Guid userId, ChangePasswordDto changePassword)
    {
        ArgumentNullException.ThrowIfNull(changePassword);
        return _business.ChangePassword(ClientGuard.UserId(userId), changePassword.Senha ?? string.Empty);
    }

    public Task RevokeTokenAsync(Guid userId, Guid? sessionId = null)
    {
        if (sessionId == Guid.Empty)
        {
            throw new ArgumentException("Session ID cannot be empty.", nameof(sessionId));
        }

        return _business.RevokeToken(ClientGuard.UserId(userId), sessionId);
    }

    public Task RecoveryPasswordAsync(string email)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(email);
        return _business.RecoveryPassword(email);
    }
}
