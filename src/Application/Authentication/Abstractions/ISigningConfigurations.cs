using Application.Authentication.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;

namespace Application.Authentication.Abstractions;
public interface ISigningConfigurations
{
    public SecurityKey? Key { get; }
    public TokenOptions TokenOptions { get; }
    string CreateAccessToken(ClaimsIdentity identity);
    string GenerateRefreshToken();
    bool ValidateRefreshToken(string refreshToken);
}
