namespace AppHost.Resources.Abstractions;

internal interface IResourceConfigurator
{
    void Configure(IDistributedApplicationBuilder builder);
}
