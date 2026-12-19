using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Infrastructure.CommonInjectDependence;

public static class ApplicationPersistenceExtensions
{
    public static IServiceCollection AddApplicationPersistence(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        ArgumentNullException.ThrowIfNull(services);
        ArgumentNullException.ThrowIfNull(configuration);

        var configuredProvider = configuration["Database:Provider"];
        if (string.IsNullOrWhiteSpace(configuredProvider))
        {
            throw new InvalidOperationException(
                "Configure 'Database:Provider' with Oracle, Sqlite, SqlServer, MySql or InMemory.");
        }

        return configuredProvider.Trim().ToLowerInvariant() switch
        {
            "oracle" => services.ConfigureOracleServerContext(configuration),
            "sqlite" => services.ConfigureSqliteContext(configuration),
            "sqlserver" => services.ConfigureMsSqlServerContext(configuration),
            "mysql" => services.ConfigureMySqlServerContext(configuration),
            "inmemory" => services.ConfigureInMemoryServerContext(configuration),
            _ => throw new InvalidOperationException(
                $"Database provider '{configuredProvider}' is invalid. " +
                "Use Oracle, Sqlite, SqlServer, MySql or InMemory.")
        };
    }
}
