using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using Migrations.DataSeeders.Configuration;
using Migrations.DataSeeders.Extensions;

namespace xUnit.Test.Migrations.DataSeeders;

public sealed class DataSeedersOptionsBindingTests
{
    [Fact]
    public void AddDataSeedersConfiguration_BindsOptionsFromConfiguration()
    {
        // Arrange
        var configuration = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["DataSeeders:RunDataSeeders"] = "true",
                ["DataSeeders:RecreateDatabase"] = "false"
            })
            .Build();
        var services = new ServiceCollection();
        services.AddDataSeedersConfiguration(configuration);

        // Act
        using var serviceProvider = services.BuildServiceProvider();
        var options = serviceProvider.GetRequiredService<IOptions<DataSeedersOptions>>().Value;

        // Assert
        Assert.True(options.RunDataSeeders);
        Assert.False(options.RecreateDatabase);
    }
}
