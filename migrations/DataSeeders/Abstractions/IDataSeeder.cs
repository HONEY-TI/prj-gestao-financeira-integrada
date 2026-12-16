namespace Migrations.DataSeeders.Abstractions;

public interface IDataSeeder
{
    int Order { get; }

    Task SeedAsync(CancellationToken cancellationToken);
}
