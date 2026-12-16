using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Migrations.DataSeeders.Abstractions;
using Migrations.DataSeeders.Configuration;

namespace Migrations.DataSeeders.Services;

public sealed class DataSeederRunner : IDataSeederRunner
{
    private readonly IEnumerable<Migrations.DataSeeders.Abstractions.IDataSeeder> _seeders;
    private readonly DataSeedersOptions _options;
    private readonly ILogger<DataSeederRunner> _logger;

    public DataSeederRunner(
        IEnumerable<Migrations.DataSeeders.Abstractions.IDataSeeder> seeders,
        IOptions<DataSeedersOptions> options,
        ILogger<DataSeederRunner> logger)
    {
        _seeders = seeders;
        _options = options.Value;
        _logger = logger;
    }

    public async Task RunAsync(CancellationToken cancellationToken)
    {
        if (!_options.RunDataSeeders)
        {
            _logger.LogInformation("Data seeders desabilitados por DataSeeders:RunDataSeeders.");
            return;
        }

        foreach (var seeder in _seeders.OrderBy(seeder => seeder.Order))
        {
            cancellationToken.ThrowIfCancellationRequested();
            await seeder.SeedAsync(cancellationToken);
        }
    }
}
