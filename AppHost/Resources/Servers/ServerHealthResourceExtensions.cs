using System.Collections.Immutable;
using AppHost.Resources.Endpoints;
using Microsoft.Extensions.DependencyInjection;

namespace AppHost.Resources.Servers;

internal static class ServerHealthResourceExtensions
{
    public static IDistributedApplicationBuilder AddServerHealthResources(
        this IDistributedApplicationBuilder builder,
        IResourceBuilder<ProjectResource> server,
        params (string Name, string Path, string DisplayText)[] endpoints)
    {
        var endpointReferences = new[]
        {
            server.GetEndpoint("https"),
            server.GetEndpoint("http")
        };
        var healthEndpoint = endpointReferences[0];

        foreach (var (name, path, displayText) in endpoints)
        {
            AddHealthResource(builder, server, healthEndpoint, name, path, displayText);
        }

        return builder;
    }

    private static void AddHealthResource(
        IDistributedApplicationBuilder builder,
        IResourceBuilder<ProjectResource> server,
        EndpointReference healthEndpoint,
        string name,
        string path,
        string displayText)
    {
        var checkName = $"{name}-check";

        builder.Services.AddHealthChecks()
            .AddCheck(checkName, new EndpointHealthCheck(healthEndpoint, path));

        var resource = builder.AddResource(new EndpointResource(name))
            .WithParentRelationship(server)
            .WithHealthCheck(checkName)
            .WithInitialState(new CustomResourceSnapshot
            {
                ResourceType = "Health endpoint",
                State = KnownResourceStates.Running,
                Properties =
                [
                    new(CustomResourceKnownProperties.Source, $"server → {path}")
                ]
            });

        builder.Eventing.Subscribe<ResourceReadyEvent>(server.Resource, async (evt, ct) =>
        {
            var notifications = evt.Services.GetRequiredService<ResourceNotificationService>();

            if (!notifications.TryGetCurrentState(server.Resource.Name, out var current))
                return;

            var baseUrls = current.Snapshot.Urls
                .Where(u => !u.IsInternal &&
                            (u.Url.StartsWith("https://") || u.Url.StartsWith("http://")))
                .OrderByDescending(u => u.Url.StartsWith("https://"))
                .ThenByDescending(u => u.Url.Contains(".dev.localhost"))
                .Select(u => u.Url.TrimEnd('/'))
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToArray();

            if (baseUrls.Length == 0)
                return;

            await notifications.PublishUpdateAsync(resource.Resource, snapshot => snapshot with
            {
                Urls = baseUrls
                    .Select(baseUrl =>
                    {
                        var scheme = baseUrl.StartsWith("https://", StringComparison.OrdinalIgnoreCase)
                            ? "HTTPS"
                            : "HTTP";
                        return new UrlSnapshot(
                            $"{displayText} ({scheme})",
                            $"{baseUrl}/{path.TrimStart('/')}",
                            IsInternal: false);
                    })
                    .ToImmutableArray()
            });
        });
    }
}