using AppHost.Resources.Abstractions;
using AppHost.Resources.Databases;
using AppHost.Resources.Redis;
using AppHost.Resources.Servers;

namespace AppHost.Resources.Groups;

internal sealed class ResourceGroups : IResourceConfigurator
{
    public void Configure(IDistributedApplicationBuilder builder)
    {
        var sqlite = builder.AddDatabaseConnection(
            "sqlite",
            "SqliteConnectionString",
            "SQLite");

        var sqlServer = builder.AddDatabaseConnection(
            "sqlserver",
            "SqlServerConnectionString",
            "SQL Server");

        var cache = builder.AddRedisCache(
            "cache",
            new ExternalRedisSettings(ConnectionString: "redis://default:redis@redis-cache:6379"),
            useExternalByDefault: true);

        var server = builder
            .AddProject<Projects.AppServer>("server")
            .WithReference(cache)
            .WithReference(sqlite)
            .WithReference(sqlServer)
            .WaitFor(cache)
            .WithExternalHttpEndpoints();

        builder.AddServerHealthResources(
            server,
            ("swagger", "/swagger", "Swagger"),
            ("health", "/health", "Health"),
            ("health-details", "/health/details", "Health Details"),
            ("health-ui", "/health-ui", "Health Checks UI"));

        builder
            .AddNpmApp("webfrontend", "../AppFrontend", "start")
            .WithReference(server)
            .WaitFor(server)
            .WithHttpEndpoint(env: "PORT")
            .WithExternalHttpEndpoints();
    }
}
