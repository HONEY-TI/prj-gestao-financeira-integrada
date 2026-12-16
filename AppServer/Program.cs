using Application.CommonDependenceInject;
using CrossCutting.CommonDependenceInject;
using GlobalException.CommonDependenceInject;
using Infrastructure.CommonDependenceInject;
using Repository.CommonDependenceInject;
using WebApi.CommonDependenceInject;
using Migrations.DataSeeders.CommonDependenceInject;
using Migrations.DataSeeders.Extensions;
using Migrations.DataSeeders.Abstractions;
using Microsoft.Extensions.Caching.Distributed;
using Microsoft.EntityFrameworkCore;
using Infrastructure.DatabaseContexts;

var builder = WebApplication.CreateBuilder(args);

// ============================================================
// HOST E INFRAESTRUTURA
// ============================================================

builder.AddServiceDefaults();
builder.AddCachingConfiguration();

// ============================================================
// SERVIÇOS
// ============================================================
builder.Services
    .AddProblemDetails()
    .AddOpenApi()
    .AddRouting(options =>
    {
        options.LowercaseUrls = true;
    })
    .AddControllers();

builder.AddCORSConfigurations();

// ============================================================
// PERSISTÊNCIA
// ============================================================

builder.AddPersistenceConfiguration();

// ============================================================
// SEGURANÇA
// ============================================================
builder.AddSigningConfigurations();
builder.AddAuthenticationConfigurations();

builder.Services.AddServicesCryptography(
    builder.Configuration);

// ============================================================
// INJEÇÃO DE DEPENDÊNCIAS
// ============================================================
builder.Services.AddApplicationMapster();
builder.Services.AddAmazonS3BucketConfigurations(builder.Configuration);
builder.Services.AddRepositories();
builder.Services.AddServices();
builder.Services.AddCrossCuttingConfiguration();
builder.Services.AddDataSeeders(builder.Configuration);

// ============================================================
// HEALTH CHECKS
// ============================================================
builder.AddHealthCheckConfigurations();

// ============================================================
// APLICAÇÃO
// ============================================================
var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<RegisterContext>();
    await context.Database.EnsureCreatedAsync();
}

if (builder.Configuration.GetValue<bool>("DataSeeders:RunDataSeeders"))
{
    using var seederScope = app.Services.CreateScope();
    await seederScope.ServiceProvider
        .GetRequiredService<IDatabaseInitializer>()
        .InitializeAsync(CancellationToken.None);
}

// ============================================================
// MIDDLEWARES
// ============================================================
app.UseGlobalExceptionHandler();
app.UseApplicationConfiguration();

// ============================================================
// ENDPOINTS
// ============================================================
app.MapApplicationEndpoints();

if (app.Environment.IsDevelopment()
    && builder.Configuration.GetValue("Features:Redis:Enabled", true))
{
    app.MapGet("/api/teste/redis", async (IDistributedCache cache) =>
    {
        await cache.SetStringAsync(
            "teste:ok",
            DateTime.UtcNow.ToString("O"));

        return await cache.GetStringAsync("teste:ok");
    }).AllowAnonymous();
}

// ============================================================
// EXECUÇÃO
// ============================================================
app.Run();
