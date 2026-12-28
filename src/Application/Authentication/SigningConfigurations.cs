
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

    public SignedToken CreateAccessToken(ClaimsIdentity identity)
    {
        var handler = new JwtSecurityTokenHandler();
        var createdAtUtc = GetUtcNowAtSecondPrecision();
        var expiresAtUtc = TruncateToSecondPrecision(TokenOptions.AccessToken.AddTo(createdAtUtc));

        var securityToken = handler.CreateToken(new SecurityTokenDescriptor
        {
            Issuer = TokenOptions.Issuer,
            Audience = TokenOptions.Audience,
            SigningCredentials = SigningCredentials,
            Subject = identity,
            NotBefore = createdAtUtc,
            IssuedAt = createdAtUtc,
            Expires = expiresAtUtc
        });

        return new SignedToken(handler.WriteToken(securityToken), createdAtUtc, expiresAtUtc);
    }

    public SignedToken GenerateRefreshToken(Guid? userId = null)
    {
        var handler = new JwtSecurityTokenHandler();
        var createdAtUtc = GetUtcNowAtSecondPrecision();
        var expiresAtUtc = TruncateToSecondPrecision(TokenOptions.RefreshToken.AddTo(createdAtUtc));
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
            NotBefore = createdAtUtc,
            IssuedAt = createdAtUtc,
            Expires = expiresAtUtc
        });

        return new SignedToken(handler.WriteToken(securityToken), createdAtUtc, expiresAtUtc);
    }

    private static DateTime GetUtcNowAtSecondPrecision() =>
        TruncateToSecondPrecision(DateTime.UtcNow);

    private static DateTime TruncateToSecondPrecision(DateTime value)
    {
        var utcValue = value.Kind switch
        {
            DateTimeKind.Utc => value,
            DateTimeKind.Local => value.ToUniversalTime(),
            _ => DateTime.SpecifyKind(value, DateTimeKind.Utc)
        };
        return new DateTime(
            utcValue.Ticks - utcValue.Ticks % TimeSpan.TicksPerSecond,
            DateTimeKind.Utc);
    }

}
