using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;
using Migrations.DataSeeders.Configuration;
using Migrations.DataSeeders.Services;
using SeederContract = Migrations.DataSeeders.Abstractions.IDataSeeder;

namespace xUnit.Test.Migrations.DataSeeders;

public sealed class DataSeederRunnerTests
{
    [Fact]
    public async Task RunAsync_WhenSeedersAreDisabled_DoesNotExecuteAnySeeder()
    {
        // Arrange
        var seeder = CreateSeeder(order: 1);
        var runner = CreateRunner([seeder.Object], runDataSeeders: false);

        // Act
        await runner.RunAsync(CancellationToken.None);

        // Assert
        seeder.Verify(
            item => item.SeedAsync(It.IsAny<CancellationToken>()),
            Times.Never);
    }

    [Fact]
    public async Task RunAsync_WhenEnabled_ExecutesSeedersByOrder()
    {
        // Arrange
        var executionOrder = new List<string>();
        var secondSeeder = CreateSeeder(order: 2, () => executionOrder.Add("second"));
        var firstSeeder = CreateSeeder(order: 1, () => executionOrder.Add("first"));
        var runner = CreateRunner(
            [secondSeeder.Object, firstSeeder.Object],
            runDataSeeders: true);

        // Act
        await runner.RunAsync(CancellationToken.None);

        // Assert
        Assert.Equal(["first", "second"], executionOrder);
    }

    [Fact]
    public async Task RunAsync_WhenCancellationIsRequested_StopsBeforeExecutingSeeders()
    {
        // Arrange
        using var cancellationSource = new CancellationTokenSource();
        await cancellationSource.CancelAsync();

        var seeder = CreateSeeder(order: 1);
        var runner = CreateRunner([seeder.Object], runDataSeeders: true);

        // Act and Assert
        await Assert.ThrowsAnyAsync<OperationCanceledException>(
            () => runner.RunAsync(cancellationSource.Token));

        seeder.Verify(
            item => item.SeedAsync(It.IsAny<CancellationToken>()),
            Times.Never);
    }

    private static DataSeederRunner CreateRunner(
        IEnumerable<SeederContract> seeders,
        bool runDataSeeders) =>
        new(
            seeders,
            Options.Create(new DataSeedersOptions
            {
                RunDataSeeders = runDataSeeders
            }),
            NullLogger<DataSeederRunner>.Instance);

    private static Mock<SeederContract> CreateSeeder(
        int order,
        Action? onSeed = null)
    {
        var seeder = new Mock<SeederContract>();
        seeder.SetupGet(item => item.Order).Returns(order);
        seeder
            .Setup(item => item.SeedAsync(It.IsAny<CancellationToken>()))
            .Returns<CancellationToken>(_ =>
            {
                onSeed?.Invoke();
                return Task.CompletedTask;
            });

        return seeder;
    }
}
