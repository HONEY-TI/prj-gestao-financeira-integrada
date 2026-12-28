---
name: integrar-seeders-e-migrations-ef-core
type: feature
pr: 5
title: "PR(#5)-Organizar Migrations EF Core por Provider"
branch: feature/organizar-migrations-ef-core-por-provider
base: develop
extends: feature-05-integrar-seeders-e-migrations-ef-core
status: merged
---

## 📋 Descrição

Implementa **Organizar Migrations EF Core por Provider** na branch `feature/organizar-migrations-ef-core-por-provider`, com commits atômicos e mensagens semânticas organizadas por arquivo.

Principais alterações:
- Integra as opções dos data seeders ao startup do AppServer.
- Adiciona factories de design time para SQL Server, MySQL e Oracle.
- Documenta migrations, configuração e estrutura do snapshot.
- Inclui as alterações de ambiente e configuração presentes no changeset.

Feature relacionada: `.backlog/features/feature-05-integrar-seeders-e-migrations-ef-core.md`

---

## 📊 Estatísticas

| Métrica | Valor |
| --- | --- |
| 🌿 Branch de origem | `feature/organizar-migrations-ef-core-por-provider` |
| 🎯 Branch de destino | `develop` |
| 📝 Total de commits | 50 |
| 📁 Arquivos alterados | 44 |

---

## 📦 Repositórios/branches atualizados

- **[repositório principal](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/tree/feature/organizar-migrations-ef-core-por-provider)** — branch [`feature/organizar-migrations-ef-core-por-provider`](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/tree/feature/organizar-migrations-ef-core-por-provider)
  - Commits: 41, além do commit inicial vazio
  - Arquivos alterados: 38; relação individual abaixo

---

## 📂 Arquivos documentados

| Arquivo | Alteração |
| --- | --- |
| `AppServer/ApplicationBuilderExtensions.cs` | Remove chamada síncrona de seeders no pipeline. |
| `AppServer/Program.cs` | Conecta configuração e inicialização assíncrona dos seeders. |
| `AppServer/appsettings.Development.json` | Configura seeders e strings SQLite/SQL Server. |
| `migrations/DataSeeders/Abstractions/IDataSeeder.cs` | Define contrato assíncrono ordenável. |
| `migrations/DataSeeders/CommonDependenceInject/DataSeedersDependenceInject.cs` | Registra serviço e binding de opções. |
| `migrations/DataSeeders/Implementations/DataSeeder.cs` | Adapta execução para o contrato assíncrono. |
| `migrations/DataSeeders/Migrations.DataSeeders.csproj` | Inclui dependências e appsettings no output. |
| `migrations/MsSqlServer/Migrations.MsSqlServer.csproj` | Configura dependências de migrations SQL Server. |
| `migrations/MsSqlServer/appsettings.json` | Remove configuração local duplicada. |
| `migrations/MsSqlServer/migrations.md` | Documenta comandos, provider e estrutura do snapshot. |
| `.backlog/features/feature-05-integrar-seeders-e-migrations-ef-core.md` | Registra contexto, objetivo e aceite da feature. |
| `.backlog/pull-request/integrar-seeders-e-migrations-ef-core.md` | Registra a PR localmente. |
| `migrations/DataSeeders/Abstractions/IDataSeederRunner.cs` | Define contrato do runner. |
| `migrations/DataSeeders/Abstractions/IDatabaseInitializer.cs` | Define contrato de inicialização. |
| `migrations/DataSeeders/Configuration/DataSeedersOptions.cs` | Define opções dos seeders. |
| `migrations/DataSeeders/Configuration/DatabaseRecreationMode.cs` | Define modo de recriação. |
| `migrations/DataSeeders/Configuration/MigrationDesignTimeConfiguration.cs` | Carrega configuração compartilhada para factories EF. |
| `migrations/DataSeeders/Extensions/DataSeedersApplicationBuilderExtensions.cs` | Inicializa banco e runner no escopo assíncrono. |
| `migrations/DataSeeders/Extensions/DataSeedersServiceCollectionExtensions.cs` | Registra opções, inicializador e runner. |
| `migrations/DataSeeders/Implementations/IDataSeeder.cs` | Mantém contrato legado de seed e manutenção. |
| `migrations/DataSeeders/Services/DataSeederRunner.cs` | Executa seeders ordenados conforme opções. |
| `migrations/DataSeeders/Services/DatabaseInitializer.cs` | Executa seeders/updaters e inicializa contexto. |
| `migrations/MsSqlServer/RegisterContextFactory.cs` | Cria RegisterContext SQL Server para design time. |
| `migrations/MySqlServer/RegisterContextFactory.cs` | Cria RegisterContext MySQL para design time. |
| `migrations/Oracle/RegisterContextFactory.cs` | Cria RegisterContext Oracle para design time. |
| `.backlog/pull-request/ajuste-ambiente-angular.md` | Atualiza status do registro de PR Angular. |
| `.devcontainer/Dockerfile` | Ajusta permissões sudo do container. |
| `.devcontainer/devcontainer.json` | Atualiza lifecycle, analytics e portas. |
| `.devcontainer/docker-compose.yml` | Ajusta args e rede de desenvolvimento. |
| `.devcontainer/docker-entrypoint.sh` | Restaura e atualiza workloads .NET. |
| `.devcontainer/setup/start.sh` | Ajusta tarefas do post-start. |
| `.devcontainer/tools/tool-install.sh` | Ajusta instalação de ferramentas. |
| `AppServer/AppServer.csproj` | Atualiza dependência criptográfica e formatação do target frontend. |
| `AppServer/appsettings.json` | Altera provider configurado. |
| `migrations/MsSqlServer/Migrations/.gitkeep` | Mantém pasta de migrations no Git. |
| `migrations/MsSqlServer/Migrations/Aplication/20261216082521_Initial.Designer.cs` | Metadados e modelo alvo da migration Initial. |
| `migrations/MsSqlServer/Migrations/Aplication/20261216082521_Initial.cs` | Cria schema inicial SQL Server. |
| `migrations/MsSqlServer/Migrations/RegisterContextModelSnapshot.cs` | Snapshot atual do RegisterContext. |
| `AppServer/generate_coverage_report.sh` | Encaminha a geração de coverage para o script canônico do xUnit. |
| `xUnit.Test/coverage_report.sh` | Executa a suíte, coleta Cobertura e produz relatórios HTML, XML e LCOV. |
| `xUnit.Test/AppServer/PersistenceConfigurationTests.cs` | Verifica seleção de provider e rejeição de SQLite não suportado. |
| `xUnit.Test/Integrations/AppHost/AppHostConnectionStringsIntegrationTests.cs` | Verifica as connection strings do AppHost em teste de integração. |
| `xUnit.Test/Migrations/DataSeeders/DataSeederRunnerTests.cs` | Verifica desativação, ordenação e cancelamento do runner. |
| `xUnit.Test/Migrations/DataSeeders/DataSeedersOptionsBindingTests.cs` | Verifica binding das opções de seeders. |

---

## Checklist

- [x] Commits atômicos por arquivo
- [x] Referência desta PR nos commits de conteúdo
- [x] Alterações publicadas
- [ ] Revisão funcional
- [ ] Validar MySQL e Oracle com connection strings configuradas
- [ ] Implementar e validar SQLite em provider/projeto próprio
- [ ] Validar em ambiente Linux/jail

---

## 📝 Commits

- refactor(AppServer): applicationbuilderextensions `AppServer/ApplicationBuilderExtensions.cs` - 92bbc11
- fix(AppServer): program `AppServer/Program.cs` - ada9bfd
- security(AppServer): appsettings.development `AppServer/appsettings.Development.json` - 6b93e88
- security(migrations/DataSeeders/Abstractions): idataseeder `migrations/DataSeeders/Abstractions/IDataSeeder.cs` - ddef719
- feat(migrations/DataSeeders/CommonDependenceInject): dataseedersdependenceinject `migrations/DataSeeders/CommonDependenceInject/DataSeedersDependenceInject.cs` - 04426d1
- feat(migrations/DataSeeders/Implementations): dataseeder `migrations/DataSeeders/Implementations/DataSeeder.cs` - 089cbfe
- fix(migrations/DataSeeders): migrations.dataseeders `migrations/DataSeeders/Migrations.DataSeeders.csproj` - 6fc2d8a
- fix(migrations/MsSqlServer): migrations.mssqlserver `migrations/MsSqlServer/Migrations.MsSqlServer.csproj` - 15d24a6
- chore(migrations/MsSqlServer): appsettings `migrations/MsSqlServer/appsettings.json` - 7803523
- test(migrations/MsSqlServer): migrations `migrations/MsSqlServer/migrations.md` - 8a71ce3
- feat(.backlog/features): feature 05 integrar seeders e migrations ef core `.backlog/features/feature-05-integrar-seeders-e-migrations-ef-core.md` - 3a17642
- feat(.backlog/pull-request): integrar seeders e migrations ef core `.backlog/pull-request/integrar-seeders-e-migrations-ef-core.md` - 897c118
- refactor(migrations/DataSeeders/Abstractions): idataseederrunner `migrations/DataSeeders/Abstractions/IDataSeederRunner.cs` - 338a3a4
- refactor(migrations/DataSeeders/Abstractions): idatabaseinitializer `migrations/DataSeeders/Abstractions/IDatabaseInitializer.cs` - 684aacb
- feat(migrations/DataSeeders/Configuration): dataseedersoptions `migrations/DataSeeders/Configuration/DataSeedersOptions.cs` - af7c8d7
- refactor(migrations/DataSeeders/Configuration): databaserecreationmode `migrations/DataSeeders/Configuration/DatabaseRecreationMode.cs` - d842fec
- feat(migrations/DataSeeders/Configuration): migrationdesigntimeconfiguration `migrations/DataSeeders/Configuration/MigrationDesignTimeConfiguration.cs` - c7b352c
- feat(migrations/DataSeeders/Extensions): dataseedersapplicationbuilderextensions `migrations/DataSeeders/Extensions/DataSeedersApplicationBuilderExtensions.cs` - 523bc37
- feat(migrations/DataSeeders/Extensions): dataseedersservicecollectionextensions `migrations/DataSeeders/Extensions/DataSeedersServiceCollectionExtensions.cs` - 9e54f1e
- refactor(migrations/DataSeeders/Implementations): idataseeder `migrations/DataSeeders/Implementations/IDataSeeder.cs` - fe3c563
- feat(migrations/DataSeeders/Services): dataseederrunner `migrations/DataSeeders/Services/DataSeederRunner.cs` - 6074846
- feat(migrations/DataSeeders/Services): databaseinitializer `migrations/DataSeeders/Services/DatabaseInitializer.cs` - 86b755b
- feat(migrations/MsSqlServer): registercontextfactory `migrations/MsSqlServer/RegisterContextFactory.cs` - d438de3
- feat(migrations/MySqlServer): registercontextfactory `migrations/MySqlServer/RegisterContextFactory.cs` - 35907c3
- feat(migrations/Oracle): registercontextfactory `migrations/Oracle/RegisterContextFactory.cs` - cfb8547
- fix(.backlog/pull-request): integrar seeders e migrations ef core `.backlog/pull-request/integrar-seeders-e-migrations-ef-core.md` - 074c69e
- fix(.backlog/pull-request): ajuste ambiente angular `.backlog/pull-request/ajuste-ambiente-angular.md` - 2ca31b7
- fix(.devcontainer): dockerfile `.devcontainer/Dockerfile` - 3787f37
- fix(.devcontainer): devcontainer `.devcontainer/devcontainer.json` - f72ab8c
- fix(.devcontainer): docker compose `.devcontainer/docker-compose.yml` - f70e1c6
- fix(.devcontainer): docker entrypoint `.devcontainer/docker-entrypoint.sh` - 9576b86
- fix(.devcontainer/setup): start `.devcontainer/setup/start.sh` - d3be6e9
- fix(.devcontainer/tools): tool install `.devcontainer/tools/tool-install.sh` - 87bd38f
- fix(AppServer): appserver `AppServer/AppServer.csproj` - 4a885a4
- fix(AppServer): appsettings `AppServer/appsettings.json` - 593b909
- test(migrations/MsSqlServer): migrations `migrations/MsSqlServer/migrations.md` - d606028
- feat(migrations/MsSqlServer/Migrations): .gitkeep `migrations/MsSqlServer/Migrations/.gitkeep` - 2f98955
- feat(migrations/MsSqlServer/Migrations/Aplication): 20261216082521 initial.designer `migrations/MsSqlServer/Migrations/Aplication/20261216082521_Initial.Designer.cs` - 75e1b43
- refactor(migrations/MsSqlServer/Migrations/Aplication): 20261216082521 initial `migrations/MsSqlServer/Migrations/Aplication/20261216082521_Initial.cs` - 6579e79
- feat(migrations/MsSqlServer/Migrations): registercontextmodelsnapshot `migrations/MsSqlServer/Migrations/RegisterContextModelSnapshot.cs` - 11c71e9

- test(.backlog/pull-request): atualizar documentação completa da PR `.backlog/pull-request/integrar-seeders-e-migrations-ef-core.md` - 183b373
- test(xUnit.Test/AppHost): apphostconfigurationtests `xUnit.Test/AppHost/AppHostConfigurationTests.cs` - 6d1af62
- test(xUnit.Test/AppServer): persistenceconfigurationtests `xUnit.Test/AppServer/PersistenceConfigurationTests.cs` - 4c087af
- test(xUnit.Test/Migrations/DataSeeders): dataseederrunnertests `xUnit.Test/Migrations/DataSeeders/DataSeederRunnerTests.cs` - 9f365a7
- test(xUnit.Test/Migrations/DataSeeders): dataseedersoptionsbindingtests `xUnit.Test/Migrations/DataSeeders/DataSeedersOptionsBindingTests.cs` - 7318d09
- test(AppServer): generate coverage report `AppServer/generate_coverage_report.sh` - 3de1806
- chore(xUnit.Test/AppHost): apphostconfigurationtests `xUnit.Test/AppHost/AppHostConfigurationTests.cs` - 6a6daee
- test(xUnit.Test): coverage report `xUnit.Test/coverage_report.sh` - 5fcbeb7
- test(xUnit.Test/Integrations/AppHost): apphostconnectionstringsintegrationtests `xUnit.Test/Integrations/AppHost/AppHostConnectionStringsIntegrationTests.cs` - 75211fd
- test(.backlog/pull-request): atualizar estatísticas e commits `.backlog/pull-request/integrar-seeders-e-migrations-ef-core.md` - c9004d4
