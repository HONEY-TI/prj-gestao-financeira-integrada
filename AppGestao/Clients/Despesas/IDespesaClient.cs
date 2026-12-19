using Application.Dtos;
using AppGestao.Web.Clients.Shared;

namespace AppGestao.Web.Clients.Despesas;

public interface IDespesaClient : IUserOwnedCrudClient<DespesaDto>
{
}
