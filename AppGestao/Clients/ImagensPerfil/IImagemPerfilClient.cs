using Application.Dtos;

namespace AppGestao.Web.Clients.ImagensPerfil;

public interface IImagemPerfilClient
{
    Task<ImagemPerfilDto> CreateAsync(Guid userId, ImagemPerfilDto imagem);
    Task<ImagemPerfilDto> FindByIdAsync(Guid userId, Guid imagemId);
    Task<List<ImagemPerfilDto>> FindAllAsync(Guid userId);
    Task<ImagemPerfilDto> UpdateAsync(Guid userId, ImagemPerfilDto imagem);
    Task<bool> DeleteAsync(Guid userId);
}
