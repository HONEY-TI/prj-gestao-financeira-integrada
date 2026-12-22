using Infrastructure.DatabaseContexts;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Repository.Mapping.Abstractions;

namespace xUnit.Test.AppServer;

public sealed class PersistenceConfigurationTests
{
    [Theory]
    [InlineData("inmemory", DatabaseProvider.InMemory)]
    [InlineData("sqlite", DatabaseProvider.Sqlite)]
    [InlineData("sqlserver", DatabaseProvider.SqlServer)]
    [InlineData("mysql", DatabaseProvider.MySql)]
    [InlineData("oracle", DatabaseProvider.Oracle)]
    public void AddPersistenceConfiguration_RegistersConfiguredProvider(
        string configuredProvider,
        DatabaseProvider expectedProvider)
    {
        // Arrange
        var builder = WebApplication.CreateBuilder();
        builder.Configuration.AddInMemoryCollection(new Dictionary<string, string?>
        {
            ["Database:Provider"] = configuredProvider,
            ["ConnectionStrings:SqlServerConnectionString"] = "Server=localhost;Database=test;",
            ["ConnectionStrings:SqliteConnectionString"] = "Data Source=:memory:",
            ["ConnectionStrings:MySqlConnectionString"] = "Server=localhost;Database=test;",
            ["ConnectionStrings:OracleConnectionString"] = "User Id=test;Password=test;Data Source=localhost;"
        });

        // Act
        builder.AddPersistenceConfiguration();
        using var serviceProvider = builder.Services.BuildServiceProvider();

        // Assert
        Assert.Equal(expectedProvider, serviceProvider.GetRequiredService<DatabaseProvider>());
    }

    [Fact]
    public void AddPersistenceConfiguration_WhenUnsupportedProviderIsConfigured_ReportsInvalidProvider()
    {
        // Arrange
        var builder = WebApplication.CreateBuilder();
        builder.Configuration["Database:Provider"] = "unsupported";

        // Act
        var exception = Assert.Throws<InvalidOperationException>(
            () => builder.AddPersistenceConfiguration());

        // Assert
        Assert.Contains("unsupported", exception.Message, StringComparison.OrdinalIgnoreCase);
    }
}
