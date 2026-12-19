using Application.Abstractions;
using AppGestao.Web.Clients.Shared;
using Domain.Entities;

namespace AppGestao.Web.Clients.Graficos;

public sealed class GraficosClient(IGraficosBusiness business) : IGraficosClient
{
    private readonly IGraficosBusiness _business =
        business ?? throw new ArgumentNullException(nameof(business));

    public Task<Grafico> GetByYearAsync(Guid userId, DateTime year) =>
        _business.GetDadosGraficoByAnoByIdUsuario(ClientGuard.UserId(userId), year);
}
