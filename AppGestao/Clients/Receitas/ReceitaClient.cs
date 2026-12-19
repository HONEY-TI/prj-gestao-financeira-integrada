using Application.Abstractions;
using Application.Dtos;
using AppGestao.Web.Clients.Shared;
using ReceitaEntity = Domain.Entities.Receita;

namespace AppGestao.Web.Clients.Receitas;

public sealed class ReceitaClient(IBusinessBase<ReceitaDto, ReceitaEntity> business)
    : UserOwnedCrudClient<ReceitaDto, ReceitaEntity>(business), IReceitaClient;
