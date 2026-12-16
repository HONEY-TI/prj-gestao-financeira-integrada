namespace AppHost.Resources.Redis;

/// <summary>
/// Configuração do Redis externo (container que já existe fora do Aspire).
/// </summary>
/// <param name="ConnectionString">Fallback usado quando ConnectionStrings:{name} não está configurada.</param>
/// <param name="RedisUrl">URL exibida no dashboard para o Redis (como o SEU navegador/host enxerga).</param>
/// <param name="InsightUrl">URL exibida no dashboard para o RedisInsight. null = não cria o recurso.</param>
/// <param name="InsightHealthUrl">URL usada pelo AppHost (dentro do devcontainer) para testar o RedisInsight.</param>
internal sealed record ExternalRedisSettings(
    string? ConnectionString = null,
    string RedisUrl = "redis://127.0.0.1:6379",
    string? InsightUrl = "http://127.0.0.1:5540",
    string InsightHealthUrl = "http://redis-insight:5540");
