using Migrations.DataSeeders.Abstractions;
using Microsoft.Extensions.Logging;
using Migrations.DataSeeders.Implementations;

namespace Migrations.DataSeeders.Services;

public class DatabaseInitializer : IDatabaseInitializer, Migrations.DataSeeders.IDataSeeder, Migrations.DataSeeders.Abstractions.IDataSeeder
{
    private readonly IEnumerable<ISeeder> _seeders;
    private readonly IEnumerable<IUpdater> _updaters;
    private readonly IDatabaseMaintenance _dbMaintenance;
    private readonly ISeederExceptionHandler _exceptionHandler;
    private readonly ILogger<DataSeeder> _logger;

    public DatabaseInitializer(
        IEnumerable<ISeeder> seeders,
        IEnumerable<IUpdater> updaters,
        IDatabaseMaintenance dbMaintenance,
        ISeederExceptionHandler exceptionHandler,
        ILogger<DataSeeder> logger)
    {
        _seeders = seeders;
        _updaters = updaters;
        _dbMaintenance = dbMaintenance;
        _exceptionHandler = exceptionHandler;
        _logger = logger;
    }

    public int Order => 0;

    public Task SeedAsync(CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        Insert();
        Update();
        return Task.CompletedTask;
    }

    public Task InitializeAsync(CancellationToken cancellationToken) => SeedAsync(cancellationToken);

    public void Insert()
    {
        foreach (var seeder in _seeders)
        {
            ExecuteSeeder(seeder);
        }
    }

    public void Update()
    {
        foreach (var updater in _updaters)
        {
            ExecuteUpdater(updater);
        }
    }

    public void BackupDatabase()
    {
        _dbMaintenance.Backup();
    }

    public void RestoreDatabase(string file)
    {
        _dbMaintenance.Restore(file);
    }

    private void ExecuteSeeder(ISeeder seeder)
    {
        Execute(
            seeder.GetType().Name,
            seeder.Seed);
    }

    private void ExecuteUpdater(IUpdater updater)
    {
        Execute(
            updater.GetType().Name,
            updater.Update);
    }

    private void Execute(string componentName, Action action)
    {
        try
        {
            action();

            _logger.LogInformation(
                "{Component} executed successfully.",
                componentName);
        }
        catch (Exception exception)
        {
            _exceptionHandler.Handle(
                componentName,
                exception);
        }
    }
}
