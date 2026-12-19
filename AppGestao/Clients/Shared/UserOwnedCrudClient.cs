using Application.Abstractions;
using Application.Dtos.Core;

namespace AppGestao.Web.Clients.Shared;

public abstract class UserOwnedCrudClient<TDto, TEntity> : IUserOwnedCrudClient<TDto>
    where TDto : BaseDto, new()
    where TEntity : class, new()
{
    private readonly IBusinessBase<TDto, TEntity> _business;

    protected UserOwnedCrudClient(IBusinessBase<TDto, TEntity> business)
    {
        _business = business ?? throw new ArgumentNullException(nameof(business));
    }

    public Task<TDto> CreateAsync(Guid userId, TDto dto)
    {
        ArgumentNullException.ThrowIfNull(dto);
        dto.UsuarioId = ClientGuard.UserId(userId);
        return _business.Create(dto);
    }

    public Task<TDto> FindByIdAsync(Guid userId, Guid id) =>
        _business.FindById(ClientGuard.EntityId(id), ClientGuard.UserId(userId));

    public Task<List<TDto>> FindAllAsync(Guid userId) =>
        _business.FindAll(ClientGuard.UserId(userId));

    public Task<TDto> UpdateAsync(Guid userId, TDto dto)
    {
        ArgumentNullException.ThrowIfNull(dto);
        dto.UsuarioId = ClientGuard.UserId(userId);
        return _business.Update(dto);
    }

    public Task<bool> DeleteAsync(Guid userId, Guid id)
    {
        var ownerId = ClientGuard.UserId(userId);
        var entityId = ClientGuard.EntityId(id);
        return _business.Delete(new TDto { Id = entityId, UsuarioId = ownerId });
    }
}
