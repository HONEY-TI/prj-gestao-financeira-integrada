using AppHost.Resources.Groups;
using Microsoft.Extensions.Configuration;

namespace AppHost.Resources.Redis;

internal static class RedisResourceConfigurator
{
    public static IResourceBuilder<IResourceWithConnectionString> Configure(
        IDistributedApplicationBuilder builder,
        string name,
        ExternalRedisSettings externalSettings,
        bool useExternalByDefault)
    {
        ArgumentNullException.ThrowIfNull(builder);
        ArgumentException.ThrowIfNullOrWhiteSpace(name);
        ArgumentNullException.ThrowIfNull(externalSettings);

        var connectionString = builder.Configuration.GetConnectionString(name);
        if (string.IsNullOrWhiteSpace(connectionString))
        {
            connectionString = builder.Configuration.GetConnectionString("cache");
        }

        if (string.IsNullOrWhiteSpace(connectionString))
        {
            connectionString = externalSettings.ConnectionString;
        }

        var redisGroup = builder
            .AddResource(new ResourceGroup("redis"))
            .WithInitialState(new CustomResourceSnapshot
            {
                ResourceType = "Redis",
                State = KnownResourceStates.Running,
                StartTimeStamp = DateTime.UtcNow,
                Properties = connectionString is null
                    ? []
                    : [new(CustomResourceKnownProperties.Source, connectionString)]
            });

        return builder.AddRedisCache(
            name,
            redisGroup,
            externalSettings,
            useExternalByDefault);
    }
}
