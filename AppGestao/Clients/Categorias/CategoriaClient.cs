using Application.Abstractions;
using Application.Dtos;
using Application.Dtos.Core;
using AppGestao.Web.Clients.Shared;
using CategoriaEntity = Domain.Entities.Categoria;

namespace AppGestao.Web.Clients.Categorias;

public sealed class CategoriaClient(ICategoriaBusiness<CategoriaDto, CategoriaEntity> business)
    : ICategoriaClient
{
    private readonly ICategoriaBusiness<CategoriaDto, CategoriaEntity> _business =
        business ?? throw new ArgumentNullException(nameof(business));

    public Task<CategoriaDto> CreateAsync(Guid userId, CategoriaDto categoria)
    {
        ArgumentNullException.ThrowIfNull(categoria);
        categoria.UsuarioId = ClientGuard.UserId(userId);
        return _business.Create(categoria);
    }

    public Task<CategoriaDto> FindByIdAsync(Guid userId, Guid categoriaId) =>
        _business.FindById(ClientGuard.EntityId(categoriaId), ClientGuard.UserId(userId));

    public Task<List<CategoriaDto>> FindAllAsync(Guid userId) =>
        _business.FindAll(ClientGuard.UserId(userId));

    public Task<List<CategoriaDto>> FindByTypeAsync(Guid userId, TipoCategoriaDto type) =>
        _business.FindByTipocategoria(ClientGuard.UserId(userId), (int)type);

    public Task<CategoriaDto> UpdateAsync(Guid userId, CategoriaDto categoria)
    {
        ArgumentNullException.ThrowIfNull(categoria);
        categoria.UsuarioId = ClientGuard.UserId(userId);
        return _business.Update(categoria);
    }

    public Task<bool> DeleteAsync(Guid userId, Guid categoriaId)
    {
        var ownerId = ClientGuard.UserId(userId);
        var id = ClientGuard.EntityId(categoriaId);
        return _business.Delete(new CategoriaDto { Id = id, UsuarioId = ownerId });
    }
}
