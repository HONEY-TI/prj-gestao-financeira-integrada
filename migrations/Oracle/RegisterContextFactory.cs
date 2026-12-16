using Infrastructure.DatabaseContexts;
using Migrations.DataSeeders.Configuration;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Logging;
using Repository.Mapping.Abstractions;

namespace Migrations.Oracle;

public sealed class RegisterContextFactory : IDesignTimeDbContextFactory<RegisterContext>
{
    public RegisterContext CreateDbContext(string[] args)
    {
        var configuration = MigrationDesignTimeConfiguration.Load();
        var connectionString = MigrationDesignTimeConfiguration.GetConnectionString(configuration, "OracleConnectionString");
        var options = new DbContextOptionsBuilder<RegisterContext>()
            .UseOracle(connectionString, oracle => oracle.MigrationsAssembly(typeof(RegisterContextFactory).Assembly.GetName().Name))
            .UseLazyLoadingProxies()
            .Options;

        return new RegisterContext(options, DatabaseProvider.Oracle, LoggerFactory.Create(_ => { }));
    }
}
