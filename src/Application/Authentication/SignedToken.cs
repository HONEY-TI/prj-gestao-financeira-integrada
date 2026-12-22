namespace Application.Authentication;

public sealed record SignedToken(string Value, DateTime CreatedAtUtc, DateTime ExpiresAtUtc);
