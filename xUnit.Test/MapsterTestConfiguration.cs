using Mapster;

public sealed class MapperConfiguration : TypeAdapterConfig
{
    public MapperConfiguration(Action<TypeAdapterConfig> configure, object? _ = null)
    {
        configure(this);
    }
}

public static class MapsterTestConfigurationExtensions
{
    public static void AddProfile<T>(this TypeAdapterConfig config)
        where T : IRegister, new()
    {
        new T().Register(config);
    }
}
