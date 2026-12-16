using Domain.Entities;

using Mapster;

namespace Application.Dtos.Profile;

public class ImagemPerfilUsuarioProfile : IRegister
{
    public void Register(TypeAdapterConfig config)
    {
        config.NewConfig<ImagemPerfilDto, ImagemPerfilUsuario>().TwoWays();
        config.NewConfig<UsuarioDto, Usuario>().TwoWays();
    }
}
