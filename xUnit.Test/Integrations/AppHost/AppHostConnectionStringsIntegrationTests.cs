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
            "Data Source=/app/data/DespesasPessoais.db",
            configuration.GetConnectionString("SqliteConnectionString"));
        Assert.Equal(
            "Server=(localdb)\\MSSQLLocalDB;Database=DespesasPessoaisDB;Trusted_Connection=True;",
            configuration.GetConnectionString("SqlServerConnectionString"));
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
