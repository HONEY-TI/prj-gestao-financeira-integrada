using Infrastructure.DatabaseContexts;
using Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Repository.Persistency.Abstractions;
using System.Linq.Expressions;

namespace Repository.Persistency.Implementations;
public class AcessoRepositorioImpl : IAcessoRepositorioImpl
{
    public RegisterContext Context { get; }

    public AcessoRepositorioImpl(RegisterContext context)
    {
        Context = context;
    }

    public async Task Create(Acesso acesso)
    {
        acesso.Usuario.PerfilUsuario = Context.PerfilUsuario.First(p => p.Id == acesso.Usuario.PerfilUsuario.Id);
        acesso.Usuario.Categorias.ToList().ForEach(c =>
        {
            var tipoCategoria = Context.TipoCategoria.FirstOrDefault(tc => tc.Id == c.TipoCategoria.Id);
            if (tipoCategoria != null)
                c.TipoCategoria = tipoCategoria;
        }); 
        Context.Acesso.Add(acesso);
        await Context.SaveChangesAsync();
    }

    public async Task RecoveryPassword(string email, string newPassword)
    {
        var entity = Context.Acesso.First(c => c.Login.Equals(email));
        entity.Senha = newPassword;
        Context.Update(entity);
        await Context.SaveChangesAsync();
    }

    public async Task ChangePassword(Guid idUsuario, string password)
    {
        var usuario = Context.Acesso.Include(u => u.Usuario).SingleOrDefault(prop => prop.UsuarioId.Equals(idUsuario))
            ?? throw new();

        var acesso = Context.Acesso.First(c => c.Login.Equals(usuario.Login));
        acesso.Senha = password;
        Context.Acesso.Update(acesso);
        await Context.SaveChangesAsync();
    }

    public async Task RevokeRefreshToken(Guid idUsuario)
    {
        var acesso = Context.Acesso.FirstOrDefault(prop => prop.Id.Equals(idUsuario));
        if (acesso is null) throw new ArgumentException("Token inexistente!");
        acesso.RefreshToken = String.Empty;
        acesso.RefreshTokenExpiry = null;
        Context.Acesso.Update(acesso);
        await Context.SaveChangesAsync();
    }

    public async Task RevokeRefreshTokenByUsuarioId(Guid usuarioId)
    {
        var acesso = await Context.Acesso
            .SingleOrDefaultAsync(account => account.UsuarioId == usuarioId);

        if (acesso is null)
            throw new ArgumentException("Conta de acesso não encontrada!");

        acesso.RefreshToken = string.Empty;
        acesso.RefreshTokenExpiry = null;
        var sessions = await Context.RefreshTokenSession
            .Where(session => session.AcessoId == acesso.Id && session.RevokedAt == null)
            .ToListAsync();
        foreach (var session in sessions)
            session.RevokedAt = DateTime.UtcNow;

        await Context.SaveChangesAsync();
    }

    public async Task<Acesso?> FindByRefreshToken(string refreshToken)
    {
        return await Context.Acesso
            .Include(c => c.Usuario)
            .ThenInclude(u => u!.PerfilUsuario)
            .SingleOrDefaultAsync(a => a.RefreshToken == refreshToken);
    }

    public async Task RefreshTokenInfo(Acesso acesso)
    {
        Context.Acesso.Update(acesso);
        await Context.SaveChangesAsync();
    }

    public async Task AddRefreshTokenSession(RefreshTokenSession session)
    {
        await Context.RefreshTokenSession.AddAsync(session);
        await Context.SaveChangesAsync();
    }

    public async Task<RefreshTokenSession?> FindRefreshTokenSession(string tokenHash)
    {
        return await Context.RefreshTokenSession
            .Include(session => session.Acesso)
            .ThenInclude(acesso => acesso!.Usuario)
            .ThenInclude(usuario => usuario!.PerfilUsuario)
            .SingleOrDefaultAsync(session => session.TokenHash == tokenHash);
    }

    public async Task UpdateRefreshTokenSession(RefreshTokenSession session)
    {
        Context.RefreshTokenSession.Update(session);
        await Context.SaveChangesAsync();
    }

    public async Task RevokeRefreshTokenSession(Guid sessionId)
    {
        var session = await Context.RefreshTokenSession
            .SingleOrDefaultAsync(item => item.Id == sessionId);

        if (session is null || session.RevokedAt.HasValue)
            return;

        session.RevokedAt = DateTime.UtcNow;
        await Context.SaveChangesAsync();
    }

    public async Task<Acesso?> Find(Expression<Func<Acesso, bool>> expression)
    {
        return await Context.Acesso.Include(c => c.Usuario).Include(c => c.Usuario.PerfilUsuario).SingleOrDefaultAsync(expression);
    }
}
