using Microsoft.Extensions.Diagnostics.HealthChecks;
using StackExchange.Redis;

namespace AppHost.Resources.Redis;

/// <summary>GET simples numa URL; qualquer resposta abaixo de 500 conta como saudável.</summary>
internal sealed class UrlHealthCheck(string url) : IHealthCheck
{
    private static readonly HttpClient Client = new() { Timeout = TimeSpan.FromSeconds(3) };

    public async Task<HealthCheckResult> CheckHealthAsync(
        HealthCheckContext context,
        CancellationToken cancellationToken = default)
    {
        try
        {
            using var response = await Client.GetAsync(url, cancellationToken);
            var status = (int)response.StatusCode;

            return status < 500
                ? HealthCheckResult.Healthy($"HTTP {status}")
                : HealthCheckResult.Unhealthy($"HTTP {status} em {url}");
        }
        catch (Exception ex)
        {
            return HealthCheckResult.Unhealthy($"Sem resposta de {url}", ex);
        }
    }
}
