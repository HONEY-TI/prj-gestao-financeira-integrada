using AppHost.Resources.Abstractions;
using AppHost.Resources.Databases;
using AppHost.Resources.Frontends;
using AppHost.Resources.Redis;
using AppHost.Resources.Servers;

namespace AppHost.Resources.Groups;

internal sealed class ResourceGroups : IResourceConfigurator
{
    public void Configure(IDistributedApplicationBuilder builder)
    {
        var databases = DatabaseResourceConfigurator.Configure(builder);

        var redis = RedisResourceConfigurator.Configure(
            builder,
            "redis-cache",
            new ExternalRedisSettings(ConnectionString: "redis://default:redis@redis-cache:6379"),
            useExternalByDefault: true);

        var server = ServerResourceConfigurator.Configure(
            builder,
            databases,
            redis);

        FrontendResourceConfigurator.Configure(builder, server);
    }
}
