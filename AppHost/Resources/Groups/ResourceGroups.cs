using AppHost.Resources.Abstractions;
using AppHost.Resources.Databases;
using AppHost.Resources.Frontends;
using AppHost.Resources.Redis;
using AppHost.Resources.Servers;
using Microsoft.Extensions.Configuration;

namespace AppHost.Resources.Groups;

internal sealed class ResourceGroups : IResourceConfigurator
{
    public void Configure(IDistributedApplicationBuilder builder)
    {
        var databases = DatabaseResourceConfigurator.Configure(builder);
        var useExternalRedisByDefault = builder.Configuration.GetValue<bool>("RUNNING_IN_DEVCONTAINER")
            || builder.Configuration.GetValue<bool>("DOTNET_RUNNING_IN_CONTAINER");

        var redis = RedisResourceConfigurator.Configure(
            builder,
            "redis-cache",
            new ExternalRedisSettings(ConnectionString: "redis://default:redis@redis-cache:6379"),
            useExternalByDefault: useExternalRedisByDefault);

        var server = ServerResourceConfigurator.Configure(
            builder,
            databases,
            redis);

        FrontendResourceConfigurator.Configure(builder, server);
        if (!builder.Configuration.GetValue<bool>("E2E"))
        {
            GestaoWebResourceConfigurator.Configure(builder, redis, server, databases);
        }
    }
}
