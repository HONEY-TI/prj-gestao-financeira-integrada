using AppHost.Resources.Servers;
using Microsoft.Extensions.Configuration;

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

        if (builder.Configuration.GetValue<bool>("E2E"))
        {
            frontend.WithHttpEndpoint(port: 4201, env: "PORT");
            frontend.WithEnvironment("NG_BUILD_MAX_WORKERS", "1");
        }
        else if (OperatingSystem.IsWindows())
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
