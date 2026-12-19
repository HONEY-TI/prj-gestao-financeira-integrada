using Domain.Entities;

namespace AppGestao.Web.Clients.Graficos;

public interface IGraficosClient
{
    Task<Grafico> GetByYearAsync(Guid userId, DateTime year);
}
