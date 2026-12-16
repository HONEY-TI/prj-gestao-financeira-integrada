
using HealthChecks.UI.Client;
using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using Microsoft.Extensions.Caching.Distributed;
using Repository.Mapping.Abstractions;
using WebApi.CommonDependenceInject;

namespace Microsoft.Extensions.Hosting;

public static class ApplicationBuilderExtensions
{
    public static WebApplication UseApplicationConfiguration(
        this WebApplication app)
    {
        // OpenAPI e Swagger
        if (app.Environment.IsDevelopment())
        {
            app.MapOpenApi();
            app.AddSwaggerUIApiVersioning();
        }

        // Segurança
        app.UseHsts();
        //if (!app.Environment.IsDevelopment())
        //    app.UseHttpsRedirection();
                // Arquivos estáticos da SPA somente no ambiente de produção.
        if (app.Environment.IsProduction())
        {
            app.UseDefaultFiles();
            app.UseStaticFiles();
        }

        // Certificados e localização
        app.UseCertificateForwarding();
        app.AddSupporteCulturesPtBr();

        // Roteamento
        app.UseRouting();

        // CORS
        app.UseCors();

        // Autenticação e autorização
        app.UseAuthentication();
        app.UseAuthorization();

        // Cache
        app.UseOutputCache();

        return app;
    }

    public static WebApplication MapApplicationEndpoints(
        this WebApplication app)
    {
        // Controllers
        app.MapControllers();

        // Health Checks
        app.MapDefaultEndpoints();

        // Health Checks UI
        if (app.Environment.IsDevelopment())
        {
            app.MapHealthChecks("/health/details", new HealthCheckOptions
            {
                ResponseWriter = UIResponseWriter.WriteHealthCheckUIResponse
            });

            app.MapHealthChecksUI(options =>
            {
                options.UIPath = "/health-ui";
            });
        }

        // SPA fallback somente no ambiente de produção.
        if (app.Environment.IsProduction())
            app.MapFallbackToFile("index.html");

        return app;
    }
}
