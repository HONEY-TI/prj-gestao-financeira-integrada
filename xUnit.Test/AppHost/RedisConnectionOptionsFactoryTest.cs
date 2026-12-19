using AppHost.Resources.Redis;
using System.Net;

namespace xUnit.Test.AppHost;

public sealed class RedisConnectionOptionsFactoryTest
{
    [Fact]
    public void Create_Parses_Redis_Uri_Into_Endpoint_And_Authentication()
    {
        var options = RedisConnectionOptionsFactory.Create(
            "redis://default:redis@redis-cache:6379");

        var endpoint = Assert.IsType<DnsEndPoint>(Assert.Single(options.EndPoints));
        Assert.Equal("redis-cache", endpoint.Host);
        Assert.Equal(6379, endpoint.Port);
        Assert.Equal("default", options.User);
        Assert.Equal("redis", options.Password);
    }
}
