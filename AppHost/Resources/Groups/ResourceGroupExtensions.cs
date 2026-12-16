namespace AppHost.Resources.Groups;

internal static class ResourceGroupExtensions
{
    public static IDistributedApplicationBuilder AddResourceGroups(
        this IDistributedApplicationBuilder builder)
    {
        new ResourceGroups().Configure(builder);
        return builder;
    }
}
