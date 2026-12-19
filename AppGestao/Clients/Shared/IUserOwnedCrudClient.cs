using Application.Dtos.Core;

namespace AppGestao.Web.Clients.Shared;

public interface IUserOwnedCrudClient<TDto> where TDto : BaseDto
{
    Task<TDto> CreateAsync(Guid userId, TDto dto);
    Task<TDto> FindByIdAsync(Guid userId, Guid id);
    Task<List<TDto>> FindAllAsync(Guid userId);
    Task<TDto> UpdateAsync(Guid userId, TDto dto);
    Task<bool> DeleteAsync(Guid userId, Guid id);
}
