using Infrastructure.DatabaseContexts;
using Migrations.DataSeeders.Configuration;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Logging;
using Repository.Mapping.Abstractions;

namespace Migrations.MsSqlServer;

public sealed class RegisterContextFactory : IDesignTimeDbContextFactory<RegisterContext>
{
    public RegisterContext CreateDbContext(string[] args)
    {
        var configuration = MigrationDesignTimeConfiguration.Load();
        var connectionString = MigrationDesignTimeConfiguration.GetConnectionString(configuration, "SqlServerConnectionString");

        var options = new DbContextOptionsBuilder<RegisterContext>()
            .UseSqlServer(connectionString, sql =>
                sql.MigrationsAssembly(typeof(RegisterContextFactory).Assembly.GetName().Name))
            .UseLazyLoadingProxies()
            .Options;

        var loggerFactory = LoggerFactory.Create(_ => { });
        return new RegisterContext(options, DatabaseProvider.SqlServer, loggerFactory);
    }

}
