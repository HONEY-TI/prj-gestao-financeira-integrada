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
                ["TokenConfigurations:Seconds"] = "30",
                ["TokenConfigurations:DaysToExpiry:Days"] = "0.5"
            })
            .Build();
        var options = new TokenOptions();

        configuration.GetSection("TokenConfigurations").Bind(options);

        Assert.Equal("test-audience", options.Audience);
        Assert.Equal("test-issuer", options.Issuer);
        Assert.Equal(30, options.Seconds);
        Assert.Equal(0.5m, options.DaysToExpiry.Days);
        Assert.Equal(TimeSpan.FromHours(12), options.DaysToExpiry.AddTo(DateTime.UnixEpoch) - DateTime.UnixEpoch);
    }
}
