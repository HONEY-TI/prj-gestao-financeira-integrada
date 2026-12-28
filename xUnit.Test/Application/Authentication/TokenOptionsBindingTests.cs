using Application.Authentication.Configuration;
using Microsoft.Extensions.Configuration;

namespace xUnit.Test.Application.Authentication;

public sealed class TokenOptionsBindingTests
{
    [Fact]
    public void Bind_WhenExpiryIsFractionalDay_PreservesConfiguredDuration()
    {
        var configuration = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["TokenConfigurations:Audience"] = "test-audience",
                ["TokenConfigurations:Issuer"] = "test-issuer",
                ["TokenConfigurations:AccessToken:Days"] = "0.0006944444444444444444444444",
                ["TokenConfigurations:RefreshToken:Days"] = "0.0013888888888888888888888889"
            })
            .Build();
        var options = new TokenOptions();

        configuration.GetSection("TokenConfigurations").Bind(options);

        Assert.Equal("test-audience", options.Audience);
        Assert.Equal("test-issuer", options.Issuer);
        Assert.InRange(
            (options.AccessToken.AddTo(DateTime.UnixEpoch) - DateTime.UnixEpoch).TotalSeconds,
            59.99,
            60.01);
        Assert.InRange(
            (options.RefreshToken.AddTo(DateTime.UnixEpoch) - DateTime.UnixEpoch).TotalSeconds,
            119.99,
            120.01);
    }
}
