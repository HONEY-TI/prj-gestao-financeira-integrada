using Microsoft.Extensions.Diagnostics.HealthChecks;
using StackExchange.Redis;

namespace AppHost.Resources.Redis;

/// <summary>
/// Recurso que representa um Redis fora do controle do Aspire.
/// Implementa IResourceWithConnectionString, então funciona com WithReference.
/// </summary>
internal sealed class ExternalRedisResource(string name, string connectionString)
    : Resource(name), IResourceWithConnectionString
{
    public ReferenceExpression ConnectionStringExpression =>
        ReferenceExpression.Create($"{connectionString}");
}
