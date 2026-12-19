using AppGestao.Web.Clients.Acesso;
using AppGestao.Web.Clients.Categorias;
using AppGestao.Web.Clients.Despesas;
using AppGestao.Web.Clients.Graficos;
using AppGestao.Web.Clients.ImagensPerfil;
using AppGestao.Web.Clients.Lancamentos;
using AppGestao.Web.Clients.Receitas;
using AppGestao.Web.Clients.Saldos;
using AppGestao.Web.Clients.Usuarios;
using Microsoft.Extensions.DependencyInjection;

namespace AppGestao.Web.Clients;

public static class ClientRegistration
{
    public static IServiceCollection AddGestaoClients(this IServiceCollection services)
    {
        ArgumentNullException.ThrowIfNull(services);

        services.AddScoped<IAcessoClient, AcessoClient>();
        services.AddScoped<ICategoriaClient, CategoriaClient>();
        services.AddScoped<IDespesaClient, DespesaClient>();
        services.AddScoped<IReceitaClient, ReceitaClient>();
        services.AddScoped<ILancamentoClient, LancamentoClient>();
        services.AddScoped<ISaldoClient, SaldoClient>();
        services.AddScoped<IGraficosClient, GraficosClient>();
        services.AddScoped<IUsuarioClient, UsuarioClient>();
        services.AddScoped<IImagemPerfilClient, ImagemPerfilClient>();

        return services;
    }
}
