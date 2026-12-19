using AppHost.Resources.Groups;

namespace AppHost.Resources.Databases;

internal static class DatabaseResourceConfigurator
{
    public static DatabaseResources Configure(IDistributedApplicationBuilder builder)
    {
        ArgumentNullException.ThrowIfNull(builder);

        var databaseGroup = builder
            .AddResource(new ResourceGroup("database"))
            .WithInitialState(new CustomResourceSnapshot
            {
                ResourceType = "Database group",
                State = KnownResourceStates.Running,
                StartTimeStamp = DateTime.UtcNow,
                Properties = []
            });

        var sqlite = builder.AddDatabaseConnection(
            "sqlite",
            "SqliteConnectionString",
            "SQLite",
            databaseGroup);

        var sqlServer = builder.AddDatabaseConnection(
            "sqlserver",
            "SqlServerConnectionString",
            "SQL Server",
            databaseGroup);

        return new DatabaseResources(sqlite, sqlServer);
    }
}
