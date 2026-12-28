using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace Repository.Mapping.Abstractions;

public sealed class UtcDateTimeConverter : ValueConverter<DateTime, DateTime>
{
    public UtcDateTimeConverter()
        : base(value => ToDatabaseUtc(value), value => FromDatabaseUtc(value))
    {
    }

    internal static DateTime ToDatabaseUtc(DateTime value) => value.Kind switch
    {
        DateTimeKind.Utc => value,
        DateTimeKind.Local => value.ToUniversalTime(),
        _ => DateTime.SpecifyKind(value, DateTimeKind.Utc)
    };

    internal static DateTime FromDatabaseUtc(DateTime value) =>
        DateTime.SpecifyKind(value, DateTimeKind.Utc);
}

public sealed class NullableUtcDateTimeConverter : ValueConverter<DateTime?, DateTime?>
{
    public NullableUtcDateTimeConverter()
        : base(
            value => value.HasValue ? UtcDateTimeConverter.ToDatabaseUtc(value.Value) : value,
            value => value.HasValue ? UtcDateTimeConverter.FromDatabaseUtc(value.Value) : value)
    {
    }
}
