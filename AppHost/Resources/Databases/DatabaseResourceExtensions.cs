using System.Data.Common;
using AppHost.Resources.Groups;
using Aspire.Hosting.ApplicationModel;
using Microsoft.Extensions.Configuration;

namespace AppHost.Resources.Databases;

internal static class DatabaseResourceExtensions
{
    public static IResourceBuilder<IResourceWithConnectionString> AddDatabaseConnection(
        this IDistributedApplicationBuilder builder,
        string name,
        string connectionStringName,
        string displayName,
        IResourceBuilder<ResourceGroup> parent,
        string? defaultConnectionString = null)
    {
        var connectionString = builder.Configuration.GetConnectionString(connectionStringName)
            ?? defaultConnectionString;

        if (string.IsNullOrWhiteSpace(connectionString))
        {
            throw new InvalidOperationException(
                $"ConnectionStrings:{connectionStringName} is not configured.");
        }

        ArgumentNullException.ThrowIfNull(parent);

        return builder
            .AddResource(new DatabaseConnectionResource(name, connectionString))
            .WithParentRelationship(parent)
            .ExcludeFromManifest()
            .WithInitialState(new CustomResourceSnapshot
            {
                ResourceType = displayName,
                State = KnownResourceStates.Running,
                StartTimeStamp = DateTime.UtcNow,
                Properties =
                [
                    new(CustomResourceKnownProperties.Source, GetSource(connectionString))
                ]
            });
    }

    private static string GetSource(string connectionString)
    {
        var values = new DbConnectionStringBuilder { ConnectionString = connectionString };
        var server = GetValue(values, "Server", "Data Source");
        var database = GetValue(values, "Database", "Initial Catalog");

        if (server is not null && database is not null)
        {
            return $"Server={server};Database={database}";
        }

        return server is not null ? $"Data Source={server}" : "Connection configured";
    }

    private static string? GetValue(DbConnectionStringBuilder values, params string[] keys)
    {
        foreach (var key in keys)
        {
            if (values.TryGetValue(key, out var value))
            {
                return Convert.ToString(value);
            }
        }

        return null;
    }
}