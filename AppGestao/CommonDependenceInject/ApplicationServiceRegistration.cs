using Application.CommonDependenceInject;
using CrossCutting.CommonDependenceInject;
using Infrastructure.CommonDependenceInject;
using Infrastructure.CommonInjectDependence;
using Microsoft.Extensions.Hosting;
using Repository.CommonDependenceInject;

namespace AppGestao.Web.CommonDependenceInject;

public static class ApplicationServiceRegistration
{
    public static WebApplicationBuilder AddApplicationServices(this WebApplicationBuilder builder)
    {
        ArgumentNullException.ThrowIfNull(builder);

        builder.Services
            .AddApplicationPersistence(builder.Configuration)
            .AddApplicationMapster()
            .AddServicesCryptography(builder.Configuration)
            .AddSigningConfigurations(builder.Configuration, builder.Environment)
            .AddRepositories()
            .AddServices()
            .AddCrossCuttingConfiguration();

        builder.Services.AddAmazonS3BucketConfigurations(builder.Configuration);

        return builder;
    }
}
