using Microsoft.Extensions.Diagnostics.HealthChecks;
using StackExchange.Redis;

namespace AppHost.Resources.Redis;

/// <summary>PING no Redis externo, reutilizando uma única conexão.</summary>
internal sealed class ExternalRedisHealthCheck(ConfigurationOptions options) : IHealthCheck
{
    private readonly Lazy<Task<ConnectionMultiplexer>> _connection = new(() =>
    {
        options.AbortOnConnectFail = false;
        options.ConnectTimeout = 3000;
        return ConnectionMultiplexer.ConnectAsync(options);
    });

    public async Task<HealthCheckResult> CheckHealthAsync(
        HealthCheckContext context,
        CancellationToken cancellationToken = default)
    {
        try
        {
            var multiplexer = await _connection.Value.WaitAsync(cancellationToken);
            var latency = await multiplexer.GetDatabase().PingAsync();

            return HealthCheckResult.Healthy($"PONG em {latency.TotalMilliseconds:F0} ms");
        }
        catch (Exception ex)
        {
            return HealthCheckResult.Unhealthy("Redis indisponível", ex);
        }
    }
}
