using Application.Abstractions;
using Application.Dtos;
using AppGestao.Web.Clients.Shared;
using Microsoft.AspNetCore.Http;

namespace AppGestao.Web.Clients.Usuarios;

public sealed class UsuarioClient(IUsuarioBusiness<UsuarioDto> business) : IUsuarioClient
{
    private readonly IUsuarioBusiness<UsuarioDto> _business =
        business ?? throw new ArgumentNullException(nameof(business));

    public Task<UsuarioDto> GetCurrentAsync(Guid userId) =>
        _business.FindById(ClientGuard.UserId(userId));

    public Task<List<UsuarioDto>> FindAllAsync(Guid userId) =>
        _business.FindAll(ClientGuard.UserId(userId));

    public Task<UsuarioDto> CreateAsync(Guid userId, UsuarioDto usuario)
    {
        ArgumentNullException.ThrowIfNull(usuario);
        usuario.UsuarioId = ClientGuard.UserId(userId);
        return _business.Create(usuario);
    }

    public Task<UsuarioDto> UpdateCurrentAsync(Guid userId, UsuarioDto usuario)
    {
        ArgumentNullException.ThrowIfNull(usuario);
        usuario.UsuarioId = ClientGuard.UserId(userId);
        usuario.Id = userId;
        return _business.Update(usuario);
    }

    public Task<bool> DeleteCurrentAsync(Guid userId, UsuarioDto usuario)
    {
        ArgumentNullException.ThrowIfNull(usuario);
        usuario.UsuarioId = ClientGuard.UserId(userId);
        usuario.Id = userId;
        return _business.Delete(usuario);
    }

    public Task<byte[]> GetProfileImageAsync(Guid userId) =>
        _business.GetProfileImage(ClientGuard.UserId(userId));

    public Task<byte[]> UpdateProfileImageAsync(Guid userId, IFormFile file)
    {
        ArgumentNullException.ThrowIfNull(file);
        return _business.UpdateProfileImage(ClientGuard.UserId(userId), file);
    }

    public Task<string> GetThemePreferenceAsync(Guid userId) =>
        _business.GetThemePreference(ClientGuard.UserId(userId));

    public Task SetThemePreferenceAsync(Guid userId, string themePreference)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(themePreference);
        return _business.SetThemePreference(ClientGuard.UserId(userId), themePreference);
    }
}
