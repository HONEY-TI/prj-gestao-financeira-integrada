using Microsoft.Extensions.Configuration;

namespace xUnit.Test.Integrations.AppHost;

public sealed class AppHostConnectionStringsIntegrationTests
{
    [Fact]
    public void DevelopmentConfiguration_ContainsConnectionStringsForConfiguredResources()
    {
        // Arrange
        var appHostDirectory = FindAppHostDirectory();
        var configuration = new ConfigurationBuilder()
            .AddJsonFile(Path.Combine(appHostDirectory, "appsettings.Development.json"))
            .Build();

        // Assert
        Assert.Equal(
            "Data Source=/workspace/data/GestaoDB.db",
            configuration.GetConnectionString("SqliteConnectionString"));
        var sqlServerConnectionString = configuration.GetConnectionString("SqlServerConnectionString");
        Assert.Contains("Server=sqlserver,1433", sqlServerConnectionString);
        Assert.Contains("Database=GestaoDB", sqlServerConnectionString);
    }

    private static string FindAppHostDirectory()
    {
        var directory = new DirectoryInfo(AppContext.BaseDirectory);
        while (directory is not null)
        {
            var candidate = Path.Combine(directory.FullName, "AppHost");
            if (File.Exists(Path.Combine(candidate, "AppHost.csproj")))
                return candidate;

            directory = directory.Parent;
        }

        throw new DirectoryNotFoundException("AppHost project directory was not found.");
    }
}
