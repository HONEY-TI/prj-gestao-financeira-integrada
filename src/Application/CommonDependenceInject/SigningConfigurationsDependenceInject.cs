using Application.Authentication;
using Application.Authentication.Abstractions;
using Application.Authentication.Configuration;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Options;
using System.Security.Cryptography.X509Certificates;

namespace Application.CommonDependenceInject;

public static class SigningConfigurationsDependenceInject
{
    public static IServiceCollection AddSigningConfigurations(
        this IServiceCollection services,
        IConfiguration configuration,
        IHostEnvironment environment)
    {
        ArgumentNullException.ThrowIfNull(services);
        ArgumentNullException.ThrowIfNull(configuration);
        ArgumentNullException.ThrowIfNull(environment);

        services.Configure<TokenOptions>(configuration.GetSection("TokenConfigurations"));
        services.AddSingleton(provider =>
        {
            var options = provider.GetRequiredService<IOptions<TokenOptions>>();
            return CertificateLoader.Load(options, environment)
                ?? throw new InvalidOperationException("Unable to load the JWT signing certificate.");
        });
        services.AddSingleton<SigningConfigurations>(provider => new(
            provider.GetRequiredService<X509Certificate2>(),
            provider.GetRequiredService<IOptions<TokenOptions>>(),
            environment));
        services.AddSingleton<ISigningConfigurations>(provider =>
            provider.GetRequiredService<SigningConfigurations>());

        return services;
    }
}
