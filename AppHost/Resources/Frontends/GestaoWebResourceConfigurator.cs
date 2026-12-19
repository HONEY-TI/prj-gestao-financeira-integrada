using AppHost.Resources.Abstractions;
using AppHost.Resources.Databases;
using AppHost.Resources.Redis;

namespace AppHost.Resources.Frontends;

internal static class GestaoWebResourceConfigurator
{
    public static void Configure(
        IDistributedApplicationBuilder builder,
        IResourceBuilder<IResourceWithConnectionString> cache,
        IResourceBuilder<ProjectResource> server,
        DatabaseResources databases)
    {
        ArgumentNullException.ThrowIfNull(builder);
        ArgumentNullException.ThrowIfNull(cache);
        ArgumentNullException.ThrowIfNull(server);
        ArgumentNullException.ThrowIfNull(databases);

        var launchProfile = ProjectLaunchProfileResolver.Resolve(
            builder.Environment,
            builder.Configuration);

        builder.AddProject<Projects.AppGestao_Web>("gestao", launchProfile)
            .WithExternalHttpEndpoints()
            .WithHttpHealthCheck("/health")
            .WithReference(cache, "cache")
            .WithReference(databases.Sqlite)
            .WithReference(databases.SqlServer)
            .WithReference(server)
            .WaitFor(cache)
            .WaitFor(server);
    }
}
