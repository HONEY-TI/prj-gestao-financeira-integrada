using Application.Dtos;
using AppGestao.Web.Clients.Shared;

namespace AppGestao.Web.Clients.Receitas;

public interface IReceitaClient : IUserOwnedCrudClient<ReceitaDto>
{
}
