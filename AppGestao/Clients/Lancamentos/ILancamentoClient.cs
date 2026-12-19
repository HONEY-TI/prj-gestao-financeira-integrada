using Application.Dtos;

namespace AppGestao.Web.Clients.Lancamentos;

public interface ILancamentoClient
{
    Task<List<LancamentoDto>> FindByMonthAsync(Guid userId, DateTime month);
}
