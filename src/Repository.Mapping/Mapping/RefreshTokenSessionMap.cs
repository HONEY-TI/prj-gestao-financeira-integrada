using Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Repository.Mapping.Abstractions;

namespace Repository.Mapping;

public class RefreshTokenSessionMap : BaseMap<RefreshTokenSession, Guid>
{
    public RefreshTokenSessionMap(DatabaseProvider provider) : base(provider) { }

    protected override void ConfigureEntity(EntityTypeBuilder<RefreshTokenSession> builder)
    {
        builder.ToTable(nameof(RefreshTokenSession));
        builder.HasKey(session => session.Id);

        builder.Property(session => session.AcessoId).IsRequired();
        builder.Property(session => session.TokenHash).HasMaxLength(64).IsRequired();
        builder.Property(session => session.TokenVerifier).HasMaxLength(256).IsRequired();
        builder.Property(session => session.ExpiresAt)
            .HasConversion(new UtcDateTimeConverter())
            .IsRequired();
        builder.Property(session => session.RevokedAt)
            .HasConversion(new NullableUtcDateTimeConverter())
            .IsRequired(false);

        builder.HasIndex(session => session.TokenHash).IsUnique();
        builder.HasIndex(session => new { session.AcessoId, session.RevokedAt });
        builder.HasOne(session => session.Acesso)
            .WithMany(acesso => acesso.RefreshTokenSessions)
            .HasForeignKey(session => session.AcessoId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
