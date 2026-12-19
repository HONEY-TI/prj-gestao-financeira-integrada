using Application.Dtos;
using Application.Dtos.Core;

namespace AppGestao.Web.Clients.Categorias;

public interface ICategoriaClient
{
    Task<CategoriaDto> CreateAsync(Guid userId, CategoriaDto categoria);
    Task<CategoriaDto> FindByIdAsync(Guid userId, Guid categoriaId);
    Task<List<CategoriaDto>> FindAllAsync(Guid userId);
    Task<List<CategoriaDto>> FindByTypeAsync(Guid userId, TipoCategoriaDto type);
    Task<CategoriaDto> UpdateAsync(Guid userId, CategoriaDto categoria);
    Task<bool> DeleteAsync(Guid userId, Guid categoriaId);
}
