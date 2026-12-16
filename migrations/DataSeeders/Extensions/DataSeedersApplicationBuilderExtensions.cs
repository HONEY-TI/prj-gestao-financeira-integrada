using Microsoft.Extensions.DependencyInjection;
using Migrations.DataSeeders.Abstractions;

namespace Migrations.DataSeeders.Extensions;

public static class DataSeedersApplicationBuilderExtensions
{
    public static async Task InitializeDataSeedersAsync(
        this IServiceProvider serviceProvider,
        CancellationToken cancellationToken = default)
    {
        using var scope = serviceProvider.CreateScope();
        var scopedServices = scope.ServiceProvider;

        await scopedServices.GetRequiredService<IDatabaseInitializer>()
            .InitializeAsync(cancellationToken);
        await scopedServices.GetRequiredService<IDataSeederRunner>()
            .RunAsync(cancellationToken);
    }
}
