using Application.Authentication.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;

namespace Application.Authentication.Abstractions;
public interface ISigningConfigurations
{
    public SecurityKey? Key { get; }
    public TokenOptions TokenOptions { get; }
    SignedToken CreateAccessToken(ClaimsIdentity identity);
    SignedToken GenerateRefreshToken(Guid? userId = null);
}
