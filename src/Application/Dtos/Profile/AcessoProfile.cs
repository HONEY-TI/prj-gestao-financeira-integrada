using Application.Dtos.Core;
using Domain.Entities;
using Mapster;

namespace Application.Dtos.Profile;
public class AcessoProfile : IRegister
{
    public void Register(TypeAdapterConfig config)
    {
        config.NewConfig<AcessoDto, Usuario>().TwoWays();
        config.NewConfig<AcessoDto, GoogleAuthenticationDto>().TwoWays();
        config.NewConfig<Acesso, AcessoDto>()
            .Map(dest => dest.Senha, _ => "********")
            .TwoWays();
    }
}
