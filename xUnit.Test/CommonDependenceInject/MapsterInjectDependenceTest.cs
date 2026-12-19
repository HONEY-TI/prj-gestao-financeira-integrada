using Application.CommonDependenceInject;
using Application.Dtos.Profile;

namespace xUnit.Test.CommonDependenceInject;

public class MapsterInjectDependenceTest
{
    [Fact]
    public void AddApplicationMapster_Should_Register_Mapper()
    {
        var services = new ServiceCollection();

        services.AddApplicationMapster();

        Assert.Contains(services, descriptor => descriptor.ServiceType == typeof(MapsterMapper.IMapper));
        Assert.Contains(services, descriptor => descriptor.ServiceType == typeof(TypeAdapterConfig));
    }
}
