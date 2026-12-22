
using Application.Authentication.Abstractions;
using Application.Authentication.Configuration;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;

namespace Application.Authentication;

public class SigningConfigurations : ISigningConfigurations
{
    public SecurityKey? Key { get; }
    public TokenOptions TokenOptions { get; }
    public SigningCredentials? SigningCredentials { get; private set; }

    public SigningConfigurations(
        X509Certificate2? x509Certificate,
        IOptions<TokenOptions> options,
        IHostEnvironment? environment = null) : this(options)
    {
        RSA rsa = x509Certificate?.GetRSAPrivateKey()
            ?? (environment?.IsProduction() == true
                ? throw new InvalidOperationException("A valid RSA certificate is required in Production.")
                : RSA.Create(2048));

        var rsaKey = new RsaSecurityKey(rsa)
        {
            KeyId = x509Certificate?.Thumbprint ?? Guid.NewGuid().ToString()
        };

        Key = rsaKey;
        SigningCredentials = new SigningCredentials(
            Key,
            SecurityAlgorithms.RsaSha256);
    }

    private SigningConfigurations(IOptions<TokenOptions> options)
    {
        TokenOptions = options.Value;
    }

    public string CreateAccessToken(ClaimsIdentity identity)
    {
        var handler = new JwtSecurityTokenHandler();

        var securityToken = handler.CreateToken(new SecurityTokenDescriptor
        {
            Issuer = TokenOptions.Issuer,
            Audience = TokenOptions.Audience,
            SigningCredentials = SigningCredentials,
            Subject = identity,
            NotBefore = DateTime.UtcNow,
            IssuedAt = DateTime.UtcNow,
            Expires = DateTime.UtcNow.AddSeconds(TokenOptions.Seconds)
        });

        return handler.WriteToken(securityToken);
    }

    public string GenerateRefreshToken(Guid? userId = null)
    {
        var handler = new JwtSecurityTokenHandler();
        var claims = new Dictionary<string, object>
        {
            ["KEY"] = Guid.NewGuid()
        };

        if (userId.HasValue)
            claims[JwtRegisteredClaimNames.Sub] = userId.Value.ToString();

        var securityToken = handler.CreateToken(new SecurityTokenDescriptor
        {
            Audience = TokenOptions.Audience,
            Issuer = TokenOptions.Issuer,
            Claims = claims,
            SigningCredentials = SigningCredentials,
            NotBefore = DateTime.UtcNow,
            Expires = TokenOptions.DaysToExpiry.AddTo(DateTime.UtcNow)
        });

        return handler.WriteToken(securityToken);
    }

}
