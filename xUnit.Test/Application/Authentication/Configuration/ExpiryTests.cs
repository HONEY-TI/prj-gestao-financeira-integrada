using Application.Authentication.Configuration;

namespace xUnit.Test.Application.Authentication.Configuration;

public sealed class ExpiryTests
{
    [Fact]
    public void Constructor_WhenDurationIsPositiveFraction_AcceptsSubDayExpiry()
    {
        var expiry = new Expiry(0.25m);

        Assert.Equal(0.25m, expiry.Days);
        Assert.Equal(TimeSpan.FromHours(6), expiry.AddTo(DateTime.UnixEpoch) - DateTime.UnixEpoch);
    }

    [Theory]
    [InlineData(0)]
    [InlineData(-0.5)]
    public void Constructor_WhenDurationIsNotPositive_ThrowsArgumentOutOfRangeException(decimal days)
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => new Expiry(days));
    }
}
