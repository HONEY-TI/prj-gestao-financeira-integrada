using Application.Dtos;

namespace AppGestao.Web.Clients.Saldos;

public interface ISaldoClient
{
    Task<SaldoDto> GetCurrentAsync(Guid userId);
    Task<SaldoDto> GetForYearAsync(Guid userId, DateTime year);
    Task<SaldoDto> GetForMonthAsync(Guid userId, DateTime month);
}
