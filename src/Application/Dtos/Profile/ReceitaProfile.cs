using Application.Dtos.Core;
using Domain.Core.ValueObject;
using Domain.Entities;

using Mapster;

namespace Application.Dtos.Profile;
public class ReceitaProfile : IRegister
{
    public void Register(TypeAdapterConfig config)
    {
        config.NewConfig<ReceitaDto, Receita>()
            .Map(dest => dest.Categoria.UsuarioId, src => src.UsuarioId)
            .Map(dest => dest.Categoria.TipoCategoriaId, src => src.Categoria.IdTipoCategoria);
        config.NewConfig<Receita, ReceitaDto>();
        config.NewConfig<Categoria, CategoriaDto>()
            .Map(dest => dest.IdTipoCategoria, src => src.TipoCategoriaId)
            .Map(dest => dest.Descricao, src => src.Descricao);
        config.NewConfig<TipoCategoria, TipoCategoriaDto>()
            .MapWith(src => (TipoCategoriaDto)src.Id);
    }
}
