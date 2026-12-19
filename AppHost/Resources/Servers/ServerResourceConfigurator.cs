using AppHost.Resources.Abstractions;
using AppHost.Resources.Databases;
using AppHost.Resources.Redis;

namespace AppHost.Resources.Servers;

internal static class ServerResourceConfigurator
{
    public static IResourceBuilder<ProjectResource> Configure(
        IDistributedApplicationBuilder builder,
        DatabaseResources databases,
        IResourceBuilder<IResourceWithConnectionString> redis)
    {
        ArgumentNullException.ThrowIfNull(builder);
        ArgumentNullException.ThrowIfNull(databases);
        ArgumentNullException.ThrowIfNull(redis);

        var launchProfile = ProjectLaunchProfileResolver.Resolve(
            builder.Environment,
            builder.Configuration);

        var server = builder
            .AddProject<Projects.AppServer>("server", launchProfile)
            .WithRedisCache(redis)
            .WithReference(databases.Sqlite)
            .WithReference(databases.SqlServer)
            .WithExternalHttpEndpoints();

        builder.AddServerHealthResources(
            server,
            ("swagger", "/swagger", "Swagger"),
            ("health", "/health", "Health"),
            ("health-details", "/health/details", "Health Details"),
            ("health-ui", "/health-ui", "Health Checks UI"));

        return server;
    }
}
