using Aspire.Hosting.ApplicationModel;

namespace AppHost.Resources.Databases;

internal sealed class DatabaseConnectionResource(string name, string connectionString)
    : Resource(name), IResourceWithConnectionString
{
    public ReferenceExpression ConnectionStringExpression =>
        ReferenceExpression.Create($"{connectionString}");
}