using Application.Dtos;
using Application.Dtos.Core;
using Domain.Core.ValueObject;
using Domain.Entities;
using Mapster;

public class CategoriaProfile : IRegister
{
    public void Register(TypeAdapterConfig config)
    {
        config.NewConfig<CategoriaDto, Categoria>()
            .Map(dest => dest.TipoCategoriaId, src => (int)src.IdTipoCategoria)
            .Map(dest => dest.Descricao, src => src.Descricao);
        config.NewConfig<Categoria, CategoriaDto>()
            .Map(dest => dest.IdTipoCategoria, src => src.TipoCategoriaId)
            .Map(dest => dest.Descricao, src => src.Descricao);
        config.NewConfig<TipoCategoria, TipoCategoriaDto>()
            .MapWith(src => (TipoCategoriaDto)src.Id);
    }
}
