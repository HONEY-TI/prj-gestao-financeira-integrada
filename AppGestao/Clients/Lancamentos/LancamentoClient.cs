using Application.Abstractions;
using Application.Dtos;
using AppGestao.Web.Clients.Shared;

namespace AppGestao.Web.Clients.Lancamentos;

public sealed class LancamentoClient(ILancamentoBusiness<LancamentoDto> business)
    : ILancamentoClient
{
    private readonly ILancamentoBusiness<LancamentoDto> _business =
        business ?? throw new ArgumentNullException(nameof(business));

    public Task<List<LancamentoDto>> FindByMonthAsync(Guid userId, DateTime month) =>
        _business.FindByMesAno(month, ClientGuard.UserId(userId));
}
