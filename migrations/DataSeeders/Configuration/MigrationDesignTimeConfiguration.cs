using Microsoft.Extensions.Configuration;

namespace Migrations.DataSeeders.Configuration;

/// <summary>Shared configuration loading for EF design-time factories.</summary>
public static class MigrationDesignTimeConfiguration
{
    public static IConfiguration Load()
    {
        var directory = new DirectoryInfo(Directory.GetCurrentDirectory());
        while (directory is not null)
        {
            var appServer = Path.Combine(directory.FullName, "AppServer");
            if (File.Exists(Path.Combine(appServer, "appsettings.Development.json")))
            {
                return new ConfigurationBuilder()
                    .AddJsonFile(Path.Combine(appServer, "appsettings.json"), optional: true)
                    .AddJsonFile(Path.Combine(appServer, "appsettings.Development.json"), optional: false)
                    .AddEnvironmentVariables()
                    .Build();
            }

            directory = directory.Parent;
        }

        throw new DirectoryNotFoundException(
            "Não foi possível localizar AppServer/appsettings.Development.json a partir do diretório atual.");
    }

    public static string GetConnectionString(IConfiguration configuration, string name) =>
        configuration.GetConnectionString(name)
        ?? throw new InvalidOperationException($"Connection string '{name}' não encontrada.");
}
