using Aspire.Hosting.ApplicationModel;

namespace AppHost.Resources.Databases;

internal sealed record DatabaseResources(
    IResourceBuilder<IResourceWithConnectionString> Sqlite,
    IResourceBuilder<IResourceWithConnectionString> SqlServer);
