using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace WebApi.Controllers.Abstractions;

[ApiController]
public abstract class UnitControllerBase : ControllerBase
{
    protected UnitControllerBase() { }
    protected Guid UserIdentity
    {
        get
        {
            var subject = User.FindFirstValue(ClaimTypes.NameIdentifier)
                ?? User.FindFirstValue("sub");

            if (Guid.TryParse(subject, out var userId) && userId != Guid.Empty)
                return userId;

            throw new UnauthorizedAccessException("Identidade do usuário não encontrada no token.");
        }
    }
}
