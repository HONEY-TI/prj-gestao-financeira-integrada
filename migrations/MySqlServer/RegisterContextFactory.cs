using Infrastructure.DatabaseContexts;
using Migrations.DataSeeders.Configuration;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Logging;
using Repository.Mapping.Abstractions;

namespace Migrations.MySqlServer;

public sealed class RegisterContextFactory : IDesignTimeDbContextFactory<RegisterContext>
{
    public RegisterContext CreateDbContext(string[] args)
    {
        var configuration = MigrationDesignTimeConfiguration.Load();
        var connectionString = MigrationDesignTimeConfiguration.GetConnectionString(configuration, "MySqlConnectionString");
        var options = new DbContextOptionsBuilder<RegisterContext>()
            .UseMySQL(connectionString, sql => sql.MigrationsAssembly(typeof(RegisterContextFactory).Assembly.GetName().Name))
            .UseLazyLoadingProxies()
            .Options;

        return new RegisterContext(options, DatabaseProvider.MySql, LoggerFactory.Create(_ => { }));
    }
}
