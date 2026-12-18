# Migrations do SQL Server

O projeto `Migrations.MsSqlServer.csproj` vincula os arquivos `AppServer/appsettings*.json` ao diretório de saída. Em execução, `Program.cs` usa esse diretório como content root, então o host carrega a configuração vinculada e aplica migrations do SQL Server usando `SqlServerConnectionString`. O `RegisterContextFactory` carrega a mesma configuração para os comandos do EF Core em design time.

> Este projeto usa o provider SQL Server. A connection string SQLite também existente na configuração do AppServer não habilita migrations SQLite neste projeto.

Defina `DOTNET_ENVIRONMENT=Development` antes de executar a aplicação de migrations.

## Estrutura dos arquivos

O snapshot fica diretamente em `Migrations`; os arquivos de migration ficam em `Migrations/Aplication`:

```text
Migrations/
├── RegisterContextModelSnapshot.cs
└── Aplication/
    ├── 20261216082521_Initial.cs
    ├── 20261216082521_Initial.Designer.cs
    ├── 20261218150648_PersistThemeAndRefreshSessions.cs
    └── 20261218150648_PersistThemeAndRefreshSessions.Designer.cs
```

`PersistThemeAndRefreshSessions` adds the account-level theme preference and per-browser refresh-token sessions. Session tokens are indexed by SHA-256 for lookup and also stored as salted `_crypto` verifiers.

O EF Core grava o snapshot no diretório especificado por `-o`. Depois de criar uma migration, mova o snapshot para a pasta pai:

```bash
mv Migrations/Aplication/RegisterContextModelSnapshot.cs Migrations/RegisterContextModelSnapshot.cs
```

## Criar uma migration

Execute a partir de `migrations/MsSqlServer`:

```bash
dotnet ef migrations add <NomeDaMigration> \
    -p Migrations.MsSqlServer.csproj \
    -o Migrations/Aplication

mv Migrations/Aplication/RegisterContextModelSnapshot.cs Migrations/RegisterContextModelSnapshot.cs
```

## Aplicar migrations

```bash
dotnet ef database update -p Migrations.MsSqlServer.csproj
```

Para executar o migrador e os seeders registrados:

```bash
DOTNET_ENVIRONMENT=Development dotnet run --project Migrations.MsSqlServer.csproj
```
