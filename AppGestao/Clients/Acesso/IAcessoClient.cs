using Application.Dtos;
using Application.Dtos.Abstractions;
using Application.Dtos.Core;

namespace AppGestao.Web.Clients.Acesso;

public interface IAcessoClient
{
    Task CreateAsync(AcessoDto acesso);
    Task<AuthenticationDto> SignInAsync(LoginDto login);
    Task<AuthenticationDto> SignInWithGoogleAsync(GoogleAuthenticationDto authentication);
    Task<AuthenticationDto> RefreshAsync(string refreshToken, Guid? userId = null);
    Task ChangePasswordAsync(Guid userId, ChangePasswordDto changePassword);
    Task RevokeTokenAsync(Guid userId, Guid? sessionId = null);
    Task RecoveryPasswordAsync(string email);
}
