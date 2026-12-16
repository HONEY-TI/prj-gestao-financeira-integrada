namespace Application.Authentication.Configuration;

public sealed record Expiry
{
    private decimal _days = 1m;

    public decimal Days
    {
        get => _days;
        set
        {
            if (value <= 0)
                throw new ArgumentOutOfRangeException(nameof(value), "Expiry must be greater than zero.");

            _days = value;
        }
    }

    public Expiry() { }

    public Expiry(decimal days)
    {
        Days = days;
    }

    public DateTime AddTo(DateTime dateTime) => dateTime.AddDays((double)Days);
}
