using Domain.Entities;

using Mapster;

namespace Application.Dtos.Profile;

public class LancamentoProfile : IRegister
{
    public void Register(TypeAdapterConfig config)
    {
        config.NewConfig<Lancamento, LancamentoDto>()
            .Map(dest => dest.IdDespesa, src => src.DespesaId)
            .Map(dest => dest.IdReceita, src => src.ReceitaId)
            .Map(dest => dest.Categoria, src => src.Categoria.Descricao)
            .Map(dest => dest.TipoCategoria, src => src.Categoria.TipoCategoria.Name)
            .Map(dest => dest.Descricao, src => src.ReceitaId == null ? src.Despesa.Descricao : src.Receita.Descricao)
            .TwoWays();
    }
}
