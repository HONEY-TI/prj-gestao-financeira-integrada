using Application.Abstractions;
using Application.Dtos;
using AppGestao.Web.Clients.Shared;

namespace AppGestao.Web.Clients.Saldos;

public sealed class SaldoClient(ISaldoBusiness business) : ISaldoClient
{
    private readonly ISaldoBusiness _business =
        business ?? throw new ArgumentNullException(nameof(business));

    public Task<SaldoDto> GetCurrentAsync(Guid userId) =>
        _business.GetSaldo(ClientGuard.UserId(userId));

    public Task<SaldoDto> GetForYearAsync(Guid userId, DateTime year) =>
        _business.GetSaldoAnual(year, ClientGuard.UserId(userId));

    public Task<SaldoDto> GetForMonthAsync(Guid userId, DateTime month) =>
        _business.GetSaldoByMesAno(month, ClientGuard.UserId(userId));
}
