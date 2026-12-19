using Application.Abstractions;
using Application.Dtos;
using AppGestao.Web.Clients.Shared;

namespace AppGestao.Web.Clients.ImagensPerfil;

public sealed class ImagemPerfilClient(
    IImagemPerfilUsuarioBusiness<ImagemPerfilDto, UsuarioDto> business) : IImagemPerfilClient
{
    private readonly IImagemPerfilUsuarioBusiness<ImagemPerfilDto, UsuarioDto> _business =
        business ?? throw new ArgumentNullException(nameof(business));

    public Task<ImagemPerfilDto> CreateAsync(Guid userId, ImagemPerfilDto imagem)
    {
        ArgumentNullException.ThrowIfNull(imagem);
        imagem.UsuarioId = ClientGuard.UserId(userId);
        return _business.Create(imagem);
    }

    public Task<ImagemPerfilDto> FindByIdAsync(Guid userId, Guid imagemId) =>
        _business.FindById(ClientGuard.EntityId(imagemId), ClientGuard.UserId(userId));

    public Task<List<ImagemPerfilDto>> FindAllAsync(Guid userId) =>
        _business.FindAll(ClientGuard.UserId(userId));

    public Task<ImagemPerfilDto> UpdateAsync(Guid userId, ImagemPerfilDto imagem)
    {
        ArgumentNullException.ThrowIfNull(imagem);
        imagem.UsuarioId = ClientGuard.UserId(userId);
        return _business.Update(imagem);
    }

    public Task<bool> DeleteAsync(Guid userId) =>
        _business.Delete(ClientGuard.UserId(userId));
}
