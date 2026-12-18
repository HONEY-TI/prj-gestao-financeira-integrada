using Domain.Core.Aggreggates;

namespace Domain.Entities;

public class RefreshTokenSession : BaseDomain
{
    public Guid AcessoId { get; set; }
    public string TokenHash { get; set; } = string.Empty;
    public string TokenVerifier { get; set; } = string.Empty;
    public DateTime ExpiresAt { get; set; }
    public DateTime? RevokedAt { get; set; }
    public virtual Acesso? Acesso { get; set; }
}
