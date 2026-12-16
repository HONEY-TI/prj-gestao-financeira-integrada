using Microsoft.Extensions.Diagnostics.HealthChecks;
using StackExchange.Redis;

namespace AppHost.Resources.Redis;

/// <summary>Recurso que representa um RedisInsight já em execução fora do Aspire.</summary>
internal sealed class ExternalRedisInsightResource(string name) : Resource(name);
