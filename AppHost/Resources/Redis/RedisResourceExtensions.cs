using System.Net;
using AppHost.Resources.Groups;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Diagnostics.HealthChecks;
using StackExchange.Redis;

namespace AppHost.Resources.Redis;

internal static class RedisResourceExtensions
{
    private const string UseExternalKey = "Redis:UseExternal";
    private const string InsightName = "redis-insights";
    private const string InsightDashboardUrl = "http://redis-insight:5540";

    /// <summary>
    /// Registra o Redis (e o RedisInsight) como recursos do Aspire, aparecendo no dashboard nos dois modos.
    /// - Redis:UseExternal = true  -> recursos que apontam para containers já existentes.
    /// - Redis:UseExternal = false -> o Aspire cria Redis + RedisInsight novos.
    /// </summary>
    /// <example>
    /// var redis = builder.AddRedisCache("redis-cache",
    ///     new ExternalRedisSettings(ConnectionString: "redis-cache:6379,abortConnect=false"),
    ///     useExternalByDefault: true);
    ///
    /// var server = builder.AddProject&lt;Projects.AppServer&gt;("server")
    ///     .WithRedisCache(redis)
    ///     .WithExternalHttpEndpoints();
    /// </example>
    public static IResourceBuilder<IResourceWithConnectionString> AddRedisCache(
        this IDistributedApplicationBuilder builder,
        string name,
        IResourceBuilder<ResourceGroup> redisGroup,
        ExternalRedisSettings external,
        bool useExternalByDefault)
    {
        ArgumentNullException.ThrowIfNull(builder);
        ArgumentException.ThrowIfNullOrWhiteSpace(name);
        ArgumentNullException.ThrowIfNull(redisGroup);
        ArgumentNullException.ThrowIfNull(external);

        var useExternal = builder.Configuration.GetValue(UseExternalKey, useExternalByDefault);

        return useExternal
            ? AddExternalRedis(builder, name, redisGroup, external)
            : AddManagedRedis(builder, name, redisGroup);
    }

    /// <summary>
    /// Injeta ConnectionStrings:{name} no destino e espera o Redis ficar saudável.
    /// </summary>
    public static IResourceBuilder<TDestination> WithRedisCache<TDestination>(
        this IResourceBuilder<TDestination> destination,
        IResourceBuilder<IResourceWithConnectionString> redis)
        where TDestination : IResourceWithEnvironment, IResourceWithWaitSupport
        => destination.WithReference(redis).WaitFor(redis);

    // ---------------------------------------------------------------- externo

    private static IResourceBuilder<IResourceWithConnectionString> AddExternalRedis(
        IDistributedApplicationBuilder builder,
        string name,
        IResourceBuilder<ResourceGroup> redisGroup,
        ExternalRedisSettings settings)
    {
        // appsettings / user-secrets / variável de ambiente têm prioridade sobre o fallback
        var connectionString = builder.Configuration.GetConnectionString(name);
        if (string.IsNullOrWhiteSpace(connectionString) && name == "redis-cache")
        {
            connectionString = builder.Configuration.GetConnectionString("cache");
        }

        if (string.IsNullOrWhiteSpace(connectionString))
        {
            connectionString = settings.ConnectionString;
        }

        if (string.IsNullOrWhiteSpace(connectionString))
        {
            throw new InvalidOperationException(
                $"Redis externo habilitado ('{UseExternalKey}'), mas ConnectionStrings:{name} não foi configurada.");
        }

        var options = RedisConnectionOptionsFactory.Create(connectionString);
        var source = string.Join(", ", options.EndPoints.Select(FormatEndpoint));

        // Health check registrado ANTES de ser referenciado
        var checkName = $"{name}-check";
        builder.Services.AddHealthChecks()
            .AddCheck(checkName, new ExternalRedisHealthCheck(options));

        var cache = builder
            .AddResource(new ExternalRedisResource(name, connectionString))
            .WithParentRelationship(redisGroup)
            .WithHealthCheck(checkName)
            .ExcludeFromManifest()
            .WithInitialState(new CustomResourceSnapshot
            {
                ResourceType = "Redis (externo)",
                State = KnownResourceStates.Running,
                StartTimeStamp = DateTime.UtcNow,
                Properties = [new(CustomResourceKnownProperties.Source, source)],
                Urls = [new UrlSnapshot("Redis", settings.RedisUrl, IsInternal: false)]
            });

        if (!string.IsNullOrWhiteSpace(settings.InsightUrl))
        {
            AddExternalInsight(builder, redisGroup, settings);
        }

        return cache;
    }

    private static void AddExternalInsight(
        IDistributedApplicationBuilder builder,
        IResourceBuilder<ResourceGroup> redisGroup,
        ExternalRedisSettings settings)
    {
        var checkName = $"{InsightName}-check";
        var healthCheckUrl = builder.Configuration.GetValue<bool>("RUNNING_IN_DEVCONTAINER")
            ? "http://redis-insight:5540"
            : settings.InsightHealthUrl;

        builder.Services.AddHealthChecks()
            .AddCheck(checkName, new UrlHealthCheck(healthCheckUrl));

        builder
            .AddResource(new ExternalRedisInsightResource(InsightName))
            .WithParentRelationship(redisGroup)
            .WithHealthCheck(checkName)
            .WithUrl(InsightDashboardUrl, InsightDashboardUrl)
            .ExcludeFromManifest()
            .WithInitialState(new CustomResourceSnapshot
            {
                ResourceType = "Redis Insight (externo)",
                State = KnownResourceStates.Running,
                StartTimeStamp = DateTime.UtcNow,
                Properties = [new(CustomResourceKnownProperties.Source, settings.InsightUrl!)],
                Urls = [new UrlSnapshot(InsightDashboardUrl, InsightDashboardUrl, IsInternal: false)]
            });
    }

    // DnsEndPoint.ToString() devolve "Unspecified/host:porta"; aqui sai só "host:porta"
    private static string FormatEndpoint(EndPoint endpoint) => endpoint switch
    {
        DnsEndPoint dns => $"{dns.Host}:{dns.Port}",
        _ => endpoint.ToString() ?? string.Empty
    };

    // --------------------------------------------------------------- gerenciado

    private static IResourceBuilder<IResourceWithConnectionString> AddManagedRedis(
        IDistributedApplicationBuilder builder,
        string name,
        IResourceBuilder<ResourceGroup> redisGroup)
    {
        return builder
            .AddRedis(name)
            .WithParentRelationship(redisGroup)
            .WithDataVolume($"{name}-data")
            .WithLifetime(ContainerLifetime.Persistent)
            .WithRedisInsight(
                insight => insight
                    .WithParentRelationship(redisGroup)
                    .WithUrl(InsightDashboardUrl, InsightDashboardUrl),
                containerName: InsightName);
    }
}

