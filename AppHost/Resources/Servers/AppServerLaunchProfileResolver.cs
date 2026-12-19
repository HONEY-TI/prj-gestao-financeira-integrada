using AppHost.Resources.Abstractions;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Hosting;

namespace AppHost.Resources.Servers;

internal static class AppServerLaunchProfileResolver
{
    public static string Resolve(
        IHostEnvironment environment,
        IConfiguration configuration)
    {
        return ProjectLaunchProfileResolver.Resolve(environment, configuration);
    }
}
