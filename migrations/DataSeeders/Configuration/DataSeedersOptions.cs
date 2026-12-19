namespace Migrations.DataSeeders.Configuration;

public sealed class DataSeedersOptions
{
    public const string SectionName = "DataSeeders";

    public bool RunDataSeeders { get; init; }

    public bool RecreateDatabase { get; init; }
}
