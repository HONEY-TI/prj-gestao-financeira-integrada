
using System.Collections.Immutable;
using Microsoft.Extensions.DependencyInjection;

namespace AppHost.resources;

internal static class ServerHealthResources
{
    /// <summary>
    /// Cria recursos filhos do <paramref name="server"/> para cada endpoint informado,
    /// com health check, origem e URL publicada quando o server estiver pronto.
    /// </summary>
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

        // HTTPS é preferido para o health check, mas os dois endpoints são
        // publicados no dashboard para que os links funcionem em ambos os
        // perfis do AppHost.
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

        // 1) Registra o health check ANTES de referenciá-lo
        builder.Services.AddHealthChecks()
            .AddCheck(checkName, new EndpointHealthCheck(healthEndpoint, path));

        // 2) Cria o recurso filho usando exatamente o mesmo nome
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

        // 3) Publica a URL quando o server estiver pronto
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

