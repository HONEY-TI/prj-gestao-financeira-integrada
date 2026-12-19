using Domain.Core.ValueObject;
using Domain.Entities;
using Microsoft.AspNetCore.Http;

using Mapster;

namespace Application.Dtos.Profile;
public class UsuarioProfile : IRegister
{
    public void Register(TypeAdapterConfig config)
    {
        config.NewConfig<UsuarioDto, Usuario>()
            .Map(dest => dest.PerfilUsuario,
                src => src.PerfilUsuario.HasValue
                    ? new PerfilUsuario((PerfilUsuario.Perfil)src.PerfilUsuario.Value)
                    : new PerfilUsuario(PerfilUsuario.Perfil.User))
            .Map(dest => dest.Profile, src => src.Profile != null ? FormFileToByteArray(src.Profile) : null);

        config.NewConfig<Usuario, UsuarioDto>()
            .Map(dest => dest.PerfilUsuario,
                src => src.PerfilUsuario == null || src.PerfilUsuario.Id == 0
                    ? 2
                    : src.PerfilUsuario.Id)
            .Ignore(dest => dest.Profile);
    }

    private static byte[]? FormFileToByteArray(IFormFile? file)
    {
        if (file == null) return null;

        using var ms = new MemoryStream();
        file.CopyTo(ms);
        return ms.ToArray();
    }
}
