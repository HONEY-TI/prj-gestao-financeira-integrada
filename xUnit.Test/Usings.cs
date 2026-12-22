global using Moq;
global using Xunit;
global using Domain.Entities;
global using Domain.Core.ValueObject;
global using Infrastructure.DatabaseContexts;
global using Mapster;
global using MapsterMapper;
global using Mapper = MapsterMapper.Mapper;
using Application.Authentication;
using Application.Authentication.Configuration;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using Repository.Persistency.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography.X509Certificates;
using System.Text;
using Domain.Core.Aggreggates;
using Microsoft.Extensions.Logging;

public sealed class Usings
{
    public const string CertificatePassword = "12345!";

    private Usings() { }

    public static Mock<DbSet<T>> MockDbSet<T>(List<T> data, DbContext? context = null)
        where T : class
    {
        var queryableData = data.AsQueryable();
        var dbSetMock = new Mock<DbSet<T>>();
        dbSetMock.As<IQueryable<T>>().Setup(m => m.Provider).Returns(queryableData.Provider);
        dbSetMock.As<IQueryable<T>>().Setup(m => m.Expression).Returns(queryableData.Expression);
        dbSetMock.As<IQueryable<T>>().Setup(m => m.ElementType).Returns(queryableData.ElementType);
        dbSetMock
            .As<IQueryable<T>>()
            .Setup(m => m.GetEnumerator())
            .Returns(() => queryableData.GetEnumerator());
        dbSetMock.Setup(d => d.Add(It.IsAny<T>())).Callback<T>(data.Add);
        dbSetMock
            .Setup(d => d.Update(It.IsAny<T>()))
            .Callback<T>(item =>
            { // Atualizar a entidade no contexto
                var existingItem = data.FirstOrDefault(i => i == item);
                if (existingItem != null)
                {
                    context.Attach(item);

                    context.Entry(item).State = EntityState.Modified;
                    context.SaveChangesAsync().Wait();
                }
            });
        dbSetMock.Setup(d => d.Remove(It.IsAny<T>())).Callback<T>(item => data.Remove(item));
        return dbSetMock;
    }

    public static Mock<IRepositorio<T>> MockRepositorio<T>(List<T> _dataSet)
        where T : BaseDomain
    {
        var _mock = new Mock<IRepositorio<T>>();

        _mock
            .Setup(repo => repo.Get(It.IsAny<Guid>()))
            .Returns(
                (Guid id) =>
                {
                    return _dataSet.Single(item => item.Id == id);
                }
            );

        _mock.Setup(repo => repo.GetAll()).Returns(() => _dataSet.ToList());
        _mock.Setup(repo => repo.Insert(It.Ref<T>.IsAny));
        _mock
            .Setup(repo => repo.Update(It.Ref<T>.IsAny));
        _mock
            .Setup(repo => repo.Delete(It.IsAny<T>()))
            .Callback<T>(entity =>
            {
                var itemToRemove = _dataSet.FirstOrDefault(item => item.Id == entity.Id);
                if (itemToRemove != null)
                    if (itemToRemove is Usuario usuario)
                        usuario.StatusUsuario = StatusUsuario.Inativo;
            });
        return _mock;
    }

    public static X509Certificate2 GenerateCertificate()
    {
        var options = Options.Create(new TokenOptions
        {
            Issuer = "testIssuer",
            Audience = "testAudience",
            AccessToken = new Expiry(0.0003472222222222222222222222m),
            RefreshToken = new Expiry(0.0006944444444444444444444444m),
            CertificatePath = "certificate/webapi-cert.pfx",
            PrivateKeyPath = CertificatePassword
        });

        string certificatePath = Path.Combine(AppContext.BaseDirectory, options.Value.CertificatePath);
        if (!File.Exists(certificatePath))
            throw new FileNotFoundException("Certificado de teste não encontrado.", certificatePath);

        return new X509Certificate2(
            certificatePath,
            options.Value.PrivateKeyPath,
            X509KeyStorageFlags.Exportable | X509KeyStorageFlags.MachineKeySet);
    }

    public static string GenerateJwtToken(Guid userId)
    {
        var options = Options.Create(new TokenOptions
        {
            Issuer = "XUnit-Issuer",
            Audience = "XUnit-Audience",
            AccessToken = new Expiry(0.0416666666666666666666666667m),
            RefreshToken = new Expiry(1m)
        });
        var signingConfigurations = new SigningConfigurations(Usings.GenerateCertificate(), options); var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(signingConfigurations.Key.ToString()));

        var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);
        var claims = new[] { new Claim("sub", userId.ToString()) };
        var token = new JwtSecurityToken(
            issuer: signingConfigurations.TokenOptions.Issuer,
            audience: signingConfigurations.TokenOptions.Audience,
            claims: claims,
            expires: DateTime.UtcNow.AddHours(1),
            signingCredentials: credentials
        );

        var tokenHandler = new JwtSecurityTokenHandler();
        return tokenHandler.WriteToken(token);
    }

    public static void SetupBearerToken(Guid idUsuario, ControllerBase controller)
    {
        var claims = new List<Claim>
        {
            new Claim(ClaimTypes.NameIdentifier, idUsuario.ToString())
        };
        var identity = new ClaimsIdentity(claims, "sub");
        var claimsPrincipal = new ClaimsPrincipal(identity);

        var httpContext = new DefaultHttpContext { User = claimsPrincipal };
        httpContext.Request.Headers["Authorization"] = "Bearer " + Usings.GenerateJwtToken(idUsuario);
        controller.ControllerContext = new ControllerContext { HttpContext = httpContext };
    }

    public static ILoggerFactory GetLogerFactory()
    {
        return LoggerFactory.Create(builder =>
        {
            builder.AddDebug();
            builder.SetMinimumLevel(LogLevel.Warning);
        });
    }
}
