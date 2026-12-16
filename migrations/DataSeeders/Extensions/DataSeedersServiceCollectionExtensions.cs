using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Configuration;
using Migrations.DataSeeders.Abstractions;
using Migrations.DataSeeders.Configuration;
using Migrations.DataSeeders.Implementations;
using Migrations.DataSeeders.Services;

namespace Migrations.DataSeeders.Extensions;

public static class DataSeedersServiceCollectionExtensions
{
    public static IServiceCollection AddDataSeedersConfiguration(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        services.AddOptions<DataSeedersOptions>()
            .Bind(configuration.GetSection(DataSeedersOptions.SectionName))
            .ValidateOnStart();

        services.AddScoped<IDatabaseInitializer, DatabaseInitializer>();
        services.AddScoped<IDataSeederRunner, DataSeederRunner>();
        services.AddScoped<IDataSeeder>(serviceProvider =>
            serviceProvider.GetRequiredService<DataSeeder>());

        return services;
    }
}
