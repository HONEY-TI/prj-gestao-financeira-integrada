using Repository.Mapping.Abstractions;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Conventions;
using Repository.Mapping;

namespace xUnit.Test.Repository.Mapping;

public sealed class UtcDateTimeConvertersTests
{
    [Fact]
    public void UtcDateTimeConverter_PreservesUtcClockTimeAndRestoresUtcKind()
    {
        var utcValue = new DateTime(2026, 12, 22, 4, 30, 0, DateTimeKind.Utc);
        var converter = new UtcDateTimeConverter();

        var databaseValue = converter.ConvertToProviderExpression.Compile()(utcValue);
        var entityValue = converter.ConvertFromProviderExpression.Compile()(
            DateTime.SpecifyKind(databaseValue, DateTimeKind.Unspecified));

        Assert.Equal(utcValue, databaseValue);
        Assert.Equal(utcValue, entityValue);
        Assert.Equal(DateTimeKind.Utc, entityValue.Kind);
    }

    [Fact]
    public void UtcDateTimeConverter_ConvertsLocalInputButDoesNotShiftStoredClockTime()
    {
        var converter = new UtcDateTimeConverter();
        var localValue = DateTime.SpecifyKind(
            new DateTime(2026, 12, 22, 4, 30, 0),
            DateTimeKind.Local);

        var databaseValue = converter.ConvertToProviderExpression.Compile()(localValue);
        var entityValue = converter.ConvertFromProviderExpression.Compile()(
            DateTime.SpecifyKind(databaseValue, DateTimeKind.Local));

        Assert.Equal(localValue.ToUniversalTime(), databaseValue);
        Assert.Equal(databaseValue.Ticks, entityValue.Ticks);
        Assert.Equal(DateTimeKind.Utc, entityValue.Kind);
    }

    [Fact]
    public void NullableUtcDateTimeConverter_PreservesNullAndUtcKind()
    {
        var converter = new NullableUtcDateTimeConverter();
        var toProvider = converter.ConvertToProviderExpression.Compile();
        var fromProvider = converter.ConvertFromProviderExpression.Compile();

        Assert.Null(toProvider(null));
        Assert.Null(fromProvider(null));

        var entityValue = fromProvider(DateTime.SpecifyKind(
            toProvider(new DateTime(2026, 12, 22, 4, 30, 0, DateTimeKind.Utc))!.Value,
            DateTimeKind.Unspecified));
        Assert.Equal(DateTimeKind.Utc, entityValue!.Value.Kind);
    }

    [Fact]
    public void RefreshTokenSessionMap_UsesUtcConvertersWithoutDatabaseLocalDefaults()
    {
        var modelBuilder = new ModelBuilder(new ConventionSet());
        new RefreshTokenSessionMap(DatabaseProvider.SqlServer)
            .Configure(modelBuilder.Entity<RefreshTokenSession>());

        var entityType = modelBuilder.Model.FindEntityType(typeof(RefreshTokenSession));
        var expiresAt = entityType?.FindProperty(nameof(RefreshTokenSession.ExpiresAt));
        var revokedAt = entityType?.FindProperty(nameof(RefreshTokenSession.RevokedAt));

        Assert.IsType<UtcDateTimeConverter>(expiresAt?.GetValueConverter());
        Assert.IsType<NullableUtcDateTimeConverter>(revokedAt?.GetValueConverter());
        Assert.Null(expiresAt?.GetDefaultValueSql());
    }
}
