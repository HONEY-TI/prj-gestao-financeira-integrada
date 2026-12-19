using StackExchange.Redis;

namespace AppHost.Resources.Redis;

internal static class RedisConnectionOptionsFactory
{
    public static ConfigurationOptions Create(string connectionString)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(connectionString);

        if (Uri.TryCreate(connectionString, UriKind.Absolute, out var uri)
            && uri.Scheme is "redis" or "rediss")
        {
            var options = new ConfigurationOptions
            {
                AbortOnConnectFail = false,
                ConnectTimeout = 3000,
                Ssl = uri.Scheme == "rediss"
            };

            var port = uri.Port > 0
                ? uri.Port
                : uri.Scheme == "rediss" ? 6380 : 6379;
            options.EndPoints.Add(uri.Host, port);

            if (!string.IsNullOrEmpty(uri.UserInfo))
            {
                var userInfo = Uri.UnescapeDataString(uri.UserInfo);
                var separator = userInfo.IndexOf(':');
                if (separator >= 0)
                {
                    options.User = userInfo[..separator];
                    options.Password = userInfo[(separator + 1)..];
                }
                else
                {
                    options.Password = userInfo;
                }
            }

            return options;
        }

        return ConfigurationOptions.Parse(connectionString);
    }
}
