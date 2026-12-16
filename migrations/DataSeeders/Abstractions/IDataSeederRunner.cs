namespace Migrations.DataSeeders.Abstractions;

public interface IDataSeederRunner
{
    Task RunAsync(CancellationToken cancellationToken);
}
