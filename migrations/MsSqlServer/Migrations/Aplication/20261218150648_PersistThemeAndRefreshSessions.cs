using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Migrations.MsSqlServer.Migrations.Aplication
{
    /// <inheritdoc />
    public partial class PersistThemeAndRefreshSessions : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ThemePreference",
                table: "Usuario",
                type: "nvarchar(10)",
                maxLength: 10,
                nullable: false,
                defaultValue: "light");

            migrationBuilder.CreateTable(
                name: "RefreshTokenSession",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    AcessoId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    TokenHash = table.Column<string>(type: "nvarchar(64)", maxLength: 64, nullable: false),
                    TokenVerifier = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: false),
                    ExpiresAt = table.Column<DateTime>(type: "datetime", nullable: false, defaultValueSql: "GetDate()"),
                    RevokedAt = table.Column<DateTime>(type: "datetime", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RefreshTokenSession", x => x.Id);
                    table.ForeignKey(
                        name: "FK_RefreshTokenSession_ControleAcesso_AcessoId",
                        column: x => x.AcessoId,
                        principalTable: "ControleAcesso",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_RefreshTokenSession_AcessoId_RevokedAt",
                table: "RefreshTokenSession",
                columns: new[] { "AcessoId", "RevokedAt" });

            migrationBuilder.CreateIndex(
                name: "IX_RefreshTokenSession_TokenHash",
                table: "RefreshTokenSession",
                column: "TokenHash",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "RefreshTokenSession");

            migrationBuilder.DropColumn(
                name: "ThemePreference",
                table: "Usuario");
        }
    }
}
