
using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using Microsoft.Extensions.Diagnostics.HealthChecks;
using OpenTelemetry;
using OpenTelemetry.Metrics;
using OpenTelemetry.Resources;
using OpenTelemetry.Trace;
using Infrastructure.CommonInjectDependence;
using WebApi.CommonDependenceInject;

namespace Microsoft.Extensions.Hosting;

public static class Extensions
{
    private const string DatabaseProviderConfigurationKey = "Database:Provider";
    private const string RedisEnabledConfigurationKey = "Features:Redis:Enabled";
    private const string HealthEndpointPath = "/health";
    private const string AlivenessEndpointPath = "/alive";
    private const string TelemetryEnabledConfigurationKey = "Telemetry:Enabled";
    private const string TraceSamplingRatioConfigurationKey = "Telemetry:Tracing:SamplingRatio";


    public static WebApplicationBuilder AddPersistenceConfiguration(
        this WebApplicationBuilder builder)
    {
        var configuredProvider = builder.Configuration["Database:Provider"];

        if (string.IsNullOrWhiteSpace(configuredProvider))
        {
            throw new InvalidOperationException(
                "Configure 'DatabaseProvider' com Oracle, SqlServer, MySql ou InMemory.");
        }

        var provider = configuredProvider.Trim().ToLowerInvariant();

        if (provider == "oracle")
        {
            builder.Services.ConfigureOracleServerContext(builder.Configuration);
        }
        else if (provider == "sqlite")
        {
            builder.Services.ConfigureSqliteContext(builder.Configuration);
        }
        else if (provider == "sqlserver")
        {
            builder.Services.ConfigureMsSqlServerContext(builder.Configuration);
        }
        else if (provider == "mysql")
        {
            builder.Services.ConfigureMySqlServerContext(builder.Configuration);
        }
        else if (provider == "inmemory")
        {
            builder.Services.ConfigureInMemoryServerContext(builder.Configuration);
        }
        else
        {
            throw new InvalidOperationException(
                $"Provedor de banco '{configuredProvider}' inválido. " +
                "Use Oracle, Sqlite, SqlServer, MySql ou InMemory.");
        }

        return builder;
    }

    public static WebApplicationBuilder AddCachingConfiguration(
        this WebApplicationBuilder builder)
    {
        if (builder.Configuration.GetValue(RedisEnabledConfigurationKey, true))
        {
            builder.AddRedisClientBuilder("cache")
                .WithDistributedCache()
                .WithOutputCache();
        }
        else
        {
            builder.Services
                .AddDistributedMemoryCache()
                .AddOutputCache();
        }

        return builder;
    }

    // ============================================================
    // SERVICE DEFAULTS
    // ============================================================

    public static TBuilder AddServiceDefaults<TBuilder>(
        this TBuilder builder)
        where TBuilder : IHostApplicationBuilder
    {
        if (builder.Configuration.GetValue(TelemetryEnabledConfigurationKey, true))
        {
            builder.ConfigureOpenTelemetry();
        }

        builder.AddDefaultHealthChecks();
        builder.Services.AddSwaggerApiVersioning();
        builder.Services.AddServiceDiscovery();

        builder.Services.ConfigureHttpClientDefaults(http =>
        {
            http.AddStandardResilienceHandler();
            http.AddServiceDiscovery();
        });

        return builder;
    }

    // ============================================================
    // OPENTELEMETRY
    // ============================================================

    public static TBuilder ConfigureOpenTelemetry<TBuilder>(
        this TBuilder builder)
        where TBuilder : IHostApplicationBuilder
    {
        var defaultSamplingRatio = builder.Environment.IsDevelopment() ? 1.0 : 0.1;
        var samplingRatio = builder.Configuration.GetValue(
            TraceSamplingRatioConfigurationKey,
            defaultSamplingRatio);

        if (!double.IsFinite(samplingRatio) || samplingRatio is < 0 or > 1)
        {
            throw new InvalidOperationException(
                $"'{TraceSamplingRatioConfigurationKey}' deve estar entre 0 e 1.");
        }

        builder.Logging.AddOpenTelemetry(options =>
        {
            options.IncludeFormattedMessage = true;
            options.IncludeScopes = true;
        });

        builder.Services
            .AddOpenTelemetry()
            .ConfigureResource(resource => resource
                .AddService(serviceName: builder.Environment.ApplicationName)
                .AddAttributes(
                [
                    new KeyValuePair<string, object>(
                        "deployment.environment.name",
                        builder.Environment.EnvironmentName)
                ]))
            .WithMetrics(metrics =>
            {
                metrics
                    .AddAspNetCoreInstrumentation()
                    .AddHttpClientInstrumentation()
                    .AddRuntimeInstrumentation();
            })
            .WithTracing(tracing =>
            {
                tracing
                    .SetSampler(new ParentBasedSampler(
                        new TraceIdRatioBasedSampler(samplingRatio)))
                    .AddSource(builder.Environment.ApplicationName)
                    .AddAspNetCoreInstrumentation(options =>
                    {
                        options.Filter = context =>
                            !context.Request.Path.StartsWithSegments(
                                HealthEndpointPath)
                            &&
                            !context.Request.Path.StartsWithSegments(
                                AlivenessEndpointPath);
                    })
                    .AddHttpClientInstrumentation();
            });

        builder.AddOpenTelemetryExporters();

        return builder;
    }

    // ============================================================
    // EXPORTERS
    // ============================================================

    private static TBuilder AddOpenTelemetryExporters<TBuilder>(
        this TBuilder builder)
        where TBuilder : IHostApplicationBuilder
    {
        var useOtlpExporter = !string.IsNullOrWhiteSpace(
            builder.Configuration["OTEL_EXPORTER_OTLP_ENDPOINT"]);

        if (useOtlpExporter)
        {
            builder.Services
                .AddOpenTelemetry()
                .UseOtlpExporter();
        }

        return builder;
    }

    // ============================================================
    // HEALTH CHECKS
    // ============================================================

    public static TBuilder AddDefaultHealthChecks<TBuilder>(
        this TBuilder builder)
        where TBuilder : IHostApplicationBuilder
    {
        builder.Services
            .AddHealthChecks()
            .AddCheck(
                "self",
                () => HealthCheckResult.Healthy(),
                ["live"]);

        return builder;
    }

    // ============================================================
    // DEFAULT ENDPOINTS
    // ============================================================

    public static WebApplication MapDefaultEndpoints(
        this WebApplication app)
    {
        app.MapHealthChecks(HealthEndpointPath);

        app.MapHealthChecks(
            AlivenessEndpointPath,
            new HealthCheckOptions
            {
                Predicate = check => check.Tags.Contains("live")
            });

        return app;
    }
}
