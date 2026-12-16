### Migrations do SQLite

O projeto `Migrations.MsSqlServer.csproj` fornece o `appsettings.json` a partir da configuração de desenvolvimento do `AppServer`. SQLite usa o arquivo `DespesasPessoais.db`, persistido em `/app/data` pelo volume `sqlite-data`; SQL Server continua disponível pela connection string `SqlServerConnectionString`.

Defina `DOTNET_ENVIRONMENT=Development` antes de executar as migrations.

## Criar ou atualizar o banco

```powershell
$env:DOTNET_ENVIRONMENT = "Development"
dotnet run --project migrations/MsSqlServer/Migrations.MsSqlServer.csproj
```

O executável aplica as migrations com `MigrateAsync()` e executa os seeders. Para usar SQLite, mantenha `Database:Provider` como `sqlite`; para SQL Server, use `sqlserver` e a connection string correspondente.

## Estrutura dos arquivos de migration

O layout esperado separa o snapshot dos arquivos da migration:

```text
Migrations/
├── RegisterContextModelSnapshot.cs
└── Aplication/
    ├── 20261216074918_Initial.cs
    └── 20261216074918_Initial.Designer.cs
```

`RegisterContextModelSnapshot.cs` registra o estado atual do modelo usado pelo EF Core para comparar alterações futuras. Os arquivos dentro de `Aplication` representam cada migration gerada.

## Criar uma nova migration

Execute a partir da pasta `migrations/MsSqlServer`:

```bash
dotnet ef migrations add Initial -p Migrations.MsSqlServer.csproj -o Migrations.Aplication
dotnet ef migrations add Initial -c RegisterContext -p Migrations.MsSqlServer.csproj -o Migrations.Application

```

## Para atualizar o banco diretamente pelo EF:

```bash
    dotnet ef migrations add Update-Database-Context
    dotnet ef database update -c MsSqlServerContext -p ./Migrations.MsSqlServer/Migrations.MsSqlServer.csproj -s ./LiteStreaming.WebApi
    dotnet ef database update -p Migrations.MsSqlServer.csproj
```

## Return to a state creatred by Mingrations

```bash
    dotnet ef database update 20231221234827_InitialCreate
    dotnet ef database update 20231222054303_Changes-Props_Email_Password_To_Value_Objects
```
