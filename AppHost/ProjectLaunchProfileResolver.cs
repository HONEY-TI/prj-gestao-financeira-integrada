using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Hosting;

namespace AppHost.Resources.Abstractions;

internal static class ProjectLaunchProfileResolver
{
    public static string Resolve(
        IHostEnvironment environment,
        IConfiguration configuration)
    {
        ArgumentNullException.ThrowIfNull(environment);
        ArgumentNullException.ThrowIfNull(configuration);

        var isContainer = configuration.GetValue<bool>("RUNNING_IN_DEVCONTAINER")
            || configuration.GetValue<bool>("DOTNET_RUNNING_IN_CONTAINER");

        return (environment.IsDevelopment(), isContainer) switch
        {
            (true, true) => "development-container",
            (false, true) => "production-container",
            (true, false) => "development",
            _ => "production"
        };
    }
}
