using AppHost.Resources.Servers;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Hosting;
using Moq;

namespace xUnit.Test.AppHost;

public sealed class AppServerLaunchProfileResolverTest
{
    [Theory]
    [InlineData("Development", null, null, "development")]
    [InlineData("Production", null, null, "production")]
    [InlineData("Development", "true", null, "development-container")]
    [InlineData("Development", null, "true", "development-container")]
    [InlineData("Production", "true", null, "production-container")]
    public void Resolve_Returns_Profile_For_Environment_And_Runtime(
        string environmentName,
        string? devContainer,
        string? dotnetContainer,
        string expectedProfile)
    {
        var environment = new Mock<IHostEnvironment>();
        environment.SetupGet(host => host.EnvironmentName)
            .Returns(environmentName);

        var settings = new Dictionary<string, string?>();
        if (devContainer is not null)
            settings["RUNNING_IN_DEVCONTAINER"] = devContainer;
        if (dotnetContainer is not null)
            settings["DOTNET_RUNNING_IN_CONTAINER"] = dotnetContainer;

        var configuration = new ConfigurationBuilder()
            .AddInMemoryCollection(settings)
            .Build();

        var profile = AppServerLaunchProfileResolver.Resolve(
            environment.Object,
            configuration);

        Assert.Equal(expectedProfile, profile);
    }
}
