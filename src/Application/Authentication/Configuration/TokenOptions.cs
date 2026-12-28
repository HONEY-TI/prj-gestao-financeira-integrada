using Domain.Core.ValueObject;

namespace Application.Authentication.Configuration;

public class TokenOptions
{
    public string? Audience { get; set; }
    public string? Issuer { get; set; }
    public Expiry AccessToken { get; set; } = new();
    public Expiry RefreshToken { get; set; } = new();
    public string? CertificatePath { get; set; }
    public string? PrivateKeyPath { get; set; }
    public bool UseDevelopmentCertificate { get; set; }
}
