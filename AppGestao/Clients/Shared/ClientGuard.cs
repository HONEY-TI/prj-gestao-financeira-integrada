namespace AppGestao.Web.Clients.Shared;

internal static class ClientGuard
{
    public static Guid UserId(Guid userId)
    {
        ArgumentOutOfRangeException.ThrowIfEqual(userId, Guid.Empty);
        return userId;
    }

    public static Guid EntityId(Guid id)
    {
        ArgumentOutOfRangeException.ThrowIfEqual(id, Guid.Empty);
        return id;
    }
}
