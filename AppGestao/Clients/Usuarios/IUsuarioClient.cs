using Application.Dtos;
using Microsoft.AspNetCore.Http;

namespace AppGestao.Web.Clients.Usuarios;

public interface IUsuarioClient
{
    Task<UsuarioDto> GetCurrentAsync(Guid userId);
    Task<List<UsuarioDto>> FindAllAsync(Guid userId);
    Task<UsuarioDto> CreateAsync(Guid userId, UsuarioDto usuario);
    Task<UsuarioDto> UpdateCurrentAsync(Guid userId, UsuarioDto usuario);
    Task<bool> DeleteCurrentAsync(Guid userId, UsuarioDto usuario);
    Task<byte[]> GetProfileImageAsync(Guid userId);
    Task<byte[]> UpdateProfileImageAsync(Guid userId, IFormFile file);
    Task<string> GetThemePreferenceAsync(Guid userId);
    Task SetThemePreferenceAsync(Guid userId, string themePreference);
}
