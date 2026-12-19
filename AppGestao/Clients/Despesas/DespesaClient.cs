using Application.Abstractions;
using Application.Dtos;
using AppGestao.Web.Clients.Shared;
using DespesaEntity = Domain.Entities.Despesa;

namespace AppGestao.Web.Clients.Despesas;

public sealed class DespesaClient(IBusinessBase<DespesaDto, DespesaEntity> business)
    : UserOwnedCrudClient<DespesaDto, DespesaEntity>(business), IDespesaClient;
