using Application.Authentication.Configuration;
using Microsoft.AspNetCore.Builder;
using Application.Authentication;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using Moq;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography.X509Certificates;

namespace xUnit.Test.Application.Authentication;
public sealed class SigningConfigurationsTest
{
    private IOptions<TokenOptions> options;
    public SigningConfigurationsTest()
    {
        options = Options.Create(new TokenOptions
        {
            Issuer = "testIssuer",
            Audience = "testAudience",
            AccessToken = new Expiry(0.0003472222222222222222222222m),
            RefreshToken = new Expiry(0.0006944444444444444444444444m),
            CertificatePath = "certificate/webapi-cert.pfx",
            PrivateKeyPath = Usings.CertificatePassword
        });
    }

    [Fact]
    public void SigningConfigurations_Should_Initialize_Correctly()
    {
        // Arrange

        // Act
        var signingConfigurations = new SigningConfigurations(Usings.GenerateCertificate(), options);

        // Assert
        Assert.NotNull(signingConfigurations.Key);
        Assert.NotNull(signingConfigurations.SigningCredentials);
    }

    [Fact]
    public void SigningConfigurations_Private_Should_Initialize_Correctly()
    {
        // Arrange
        Environment.SetEnvironmentVariable("ASPNETCORE_ENVIRONMENT", "Test");
        var builder = WebApplication.CreateBuilder();
        X509Certificate2 certificate = Usings.GenerateCertificate();
        
        // Act
        var signingConfigurations = new SigningConfigurations(certificate, options);
        builder.Services.AddSingleton<SigningConfigurations>(signingConfigurations);


        // Assert
        Assert.NotNull(signingConfigurations.Key);
        Assert.NotNull(signingConfigurations.SigningCredentials);
    }

    [Fact]
    public void Key_Should_Be_RSA_SecurityKey()
    {

        // Act
        var signingConfigurations = new SigningConfigurations(Usings.GenerateCertificate(), options);

        // Assert
        Assert.IsType<RsaSecurityKey>(signingConfigurations.Key);
    }

    [Fact]
    public void SigningCredentials_Should_Be_Correct_Algorithm()
    {

        // Act
        var signingConfigurations = new SigningConfigurations(Usings.GenerateCertificate(), options);

        // Assert
        Assert.NotNull(signingConfigurations.SigningCredentials.Algorithm);
        Assert.Equal(SecurityAlgorithms.RsaSha256, signingConfigurations.SigningCredentials.Algorithm);
    }

    [Fact]
    public void CreateAccessToken_Should_Generate_Valid_Token()
    {
        // Arrange
        var options = Options.Create(new TokenOptions
        {
            Issuer = "testIssuer",
            Audience = "testAudience",
            AccessToken = new Expiry(0.0003472222222222222222222222m)
        });

        var signingConfigurations = new SigningConfigurations(Usings.GenerateCertificate(), options); var handler = new JwtSecurityTokenHandler();
        var userId = Guid.NewGuid();
        var claimsIdentity = new ClaimsIdentity(new[]
        {
            new Claim(ClaimTypes.Name, "testUser"),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString("N")),
            new Claim(JwtRegisteredClaimNames.UniqueName, "testUser"),
            new Claim(JwtRegisteredClaimNames.UniqueName, "Customer")
        });

        // Act
        var token = signingConfigurations.CreateAccessToken(claimsIdentity);

        // Assert
        Assert.NotNull(token);
        Assert.True(handler.CanReadToken(token.Value));

        var validatedToken = handler.ValidateToken(token.Value, new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = options.Value.Issuer,
            ValidateAudience = true,
            ValidAudience = options.Value.Audience,
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = signingConfigurations.Key,
            ValidateLifetime = true,
            ClockSkew = TimeSpan.Zero
        }, out _);

        Assert.NotNull(validatedToken);
        Assert.Equal(token.ExpiresAtUtc, new JwtSecurityToken(token.Value).ValidTo);
        Assert.Equal(DateTimeKind.Utc, token.ExpiresAtUtc.Kind);
        Assert.InRange(
            (new JwtSecurityToken(token.Value).ValidTo - new JwtSecurityToken(token.Value).ValidFrom).TotalSeconds,
            29,
            31);
    }

    [Fact]
    public void GenerateRefreshToken_Should_Return_Valid_JWT()
    {
        // Arrange
        var signingConfigurations = new SigningConfigurations(Usings.GenerateCertificate(), options);
        var handler = new JwtSecurityTokenHandler();

        // Act
        var refreshToken = signingConfigurations.GenerateRefreshToken();

        // Assert
        Assert.False(string.IsNullOrWhiteSpace(refreshToken.Value));
        Assert.True(handler.CanReadToken(refreshToken.Value));
        Assert.Equal(refreshToken.ExpiresAtUtc, new JwtSecurityToken(refreshToken.Value).ValidTo);
        Assert.Equal(DateTimeKind.Utc, refreshToken.ExpiresAtUtc.Kind);
        Assert.InRange(
            (new JwtSecurityToken(refreshToken.Value).ValidTo - new JwtSecurityToken(refreshToken.Value).ValidFrom).TotalSeconds,
            59,
            61);
    }

    [Fact]
    public void CertificateLoader_Should_Use_Host_Environment()
    {
        var environment = new Mock<IHostEnvironment>();
        environment.SetupGet(host => host.EnvironmentName)
            .Returns(Environments.Production);
        var tokenOptions = Options.Create(new TokenOptions());

        var exception = Assert.Throws<InvalidOperationException>(
            () => CertificateLoader.Load(tokenOptions, environment.Object));

        Assert.Equal("JWT certificate configuration is missing.", exception.Message);
    }
}
