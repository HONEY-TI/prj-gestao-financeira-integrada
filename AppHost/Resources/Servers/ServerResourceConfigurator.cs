using System.Globalization;
using AppHost.Resources.Abstractions;
using AppHost.Resources.Databases;
using AppHost.Resources.Redis;
using Microsoft.Extensions.Configuration;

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
            .WithHttpHealthCheck("/alive")
            .WithExternalHttpEndpoints();

        if (builder.Configuration.GetValue<bool>("E2E"))
        {
            var accessTokenSeconds = builder.Configuration.GetValue("E2E_ACCESS_TOKEN_SECONDS", 60);
            var refreshTokenSeconds = builder.Configuration.GetValue("E2E_REFRESH_TOKEN_SECONDS", 90);

            server.WithEnvironment(
                "TokenConfigurations__AccessToken__Days",
                ToExpiryDays(accessTokenSeconds, "E2E_ACCESS_TOKEN_SECONDS"));
            server.WithEnvironment(
                "TokenConfigurations__RefreshToken__Days",
                ToExpiryDays(refreshTokenSeconds, "E2E_REFRESH_TOKEN_SECONDS"));
        }

        builder.AddServerHealthResources(
            server,
            ("swagger", "/swagger", "Swagger"),
            ("health", "/health", "Health"),
            ("health-details", "/health/details", "Health Details"),
            ("health-ui", "/health-ui", "Health Checks UI"));

        return server;
    }

    private static string ToExpiryDays(int seconds, string settingName)
    {
        if (seconds <= 0)
        {
            throw new InvalidOperationException($"'{settingName}' deve ser maior que zero.");
        }

        return (seconds / 86_400m).ToString(CultureInfo.InvariantCulture);
    }
}
