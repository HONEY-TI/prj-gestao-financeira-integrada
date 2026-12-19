using AppHost.Resources.Servers;

namespace AppHost.Resources.Frontends;

internal static class FrontendResourceConfigurator
{
    public static void Configure(
        IDistributedApplicationBuilder builder,
        IResourceBuilder<ProjectResource> server)
    {
        ArgumentNullException.ThrowIfNull(builder);
        ArgumentNullException.ThrowIfNull(server);

        var frontend = builder
            .AddNpmApp("frontend", "../AppFrontend", "start")
            .WithReference(server)
            .WaitFor(server);

        if (OperatingSystem.IsWindows())
        {
            frontend.WithHttpsEndpoint(env: "PORT");
        }
        else
        {
            frontend.WithHttpEndpoint(env: "PORT");
        }

        frontend.WithExternalHttpEndpoints();
    }
}
