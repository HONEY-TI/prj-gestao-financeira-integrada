---
name: organizar-migrations-ef-core-por-provider
pr: 5
title: "PR(#5)-Organizar Migrations EF Core por Provider"
branch: feature/organizar-migrations-ef-core-por-provider
base: develop
extends: feature-06-organizar-migrations-ef-core-por-provider
status: merged
---

## 📋 Descrição

Implementação da **Organizar Migrations EF Core por Provider** via feature branch `feature/organizar-migrations-ef-core-por-provider`, com commits atômicos e semânticos por arquivo.

Feature relacionada: `.backlog/features/feature-06-organizar-migrations-ef-core-por-provider.md`

---

## 📊 Estatísticas

| Métrica               | Valor                                                  |
| --------------------- | ------------------------------------------------------ |
| 🌿 Branch de origem   | `feature/organizar-migrations-ef-core-por-provider`    |
| 🎯 Branch de destino  | `develop`                                              |
| 📝 Total de commits   | 103                                                    |
| 📁 Arquivos alterados | 82                                                     |
| 📈 Diff               | 82 files changed, 3364 insertions(+), 459 deletions(-) |

---

## 📦 Repositórios/branches atualizados

- **[repositório pai](https://github.com/HONEY-TI/prj-gestao-financeira-integrada)** — branch [`feature/organizar-migrations-ef-core-por-provider`](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/tree/feature/organizar-migrations-ef-core-por-provider)
  - Commits: `102` (excluindo o commit vazio inicial)
  - Arquivos alterados: `82`

---

## Checklist

- [x] Commits separados por contexto
- [x] Referência do PR incluída nos commits de conteúdo (pai e submodules)
- [x] Alterações revisadas e enviadas para a branch
- [ ] Revisão funcional
- [ ] Validação em ambiente Linux/jail

---

## 📝 Commits

- fix(.devcontainer): devcontainer `.devcontainer/devcontainer.json` - c5b121a
- test(.backlog/pull-request): organizar migrations ef core por provider `.backlog/pull-request/organizar-migrations-ef-core-por-provider.md` - 065a360
- feat(raiz): prj gestao financeira integrada `prj-gestao-financeira-integrada.code-workspace` - a82dc84
- fix(raiz): .gitignore `.gitignore` - bf8b5af
- test(.backlog/pull-request): organizar migrations ef core por provider `.backlog/pull-request/organizar-migrations-ef-core-por-provider.md` - 2d883e9
- test(.backlog/pull-request): organizar migrations ef core por provider `.backlog/pull-request/organizar-migrations-ef-core-por-provider.md` - 3564477
- test(xUnit.Test/Migrations/DataSeeders): dataseederreceitatests `xUnit.Test/Migrations/DataSeeders/DataSeederReceitaTests.cs` - 9ad6457
- test(xUnit.Test/Migrations/DataSeeders): dataseederdespesatests `xUnit.Test/Migrations/DataSeeders/DataSeederDespesaTests.cs` - e632644
- test(xUnit.Test/Migrations/DataSeeders): dataseederacessotests `xUnit.Test/Migrations/DataSeeders/DataSeederAcessoTests.cs` - 4d71303
- test(xUnit.Test/GlobalException): globalexceptionmiddlewaretests `xUnit.Test/GlobalException/GlobalExceptionMiddlewareTests.cs` - 39a6132
- test(xUnit.Test/GlobalException/CustomExceptions/Core): efcoreexceptionhandlertests `xUnit.Test/GlobalException/CustomExceptions/Core/EfCoreExceptionHandlerTests.cs` - 6db129c
- test(xUnit.Test/CrossCutting/CQRS): cqrscommandhandlertests `xUnit.Test/CrossCutting/CQRS/CqrsCommandHandlerTests.cs` - 80dc998
- test(xUnit.Test/Application/Authentication): tokenoptionsbindingtests `xUnit.Test/Application/Authentication/TokenOptionsBindingTests.cs` - ef6b46a
- test(xUnit.Test/Application/Authentication/Configuration): expirytests `xUnit.Test/Application/Authentication/Configuration/ExpiryTests.cs` - d898f63
- feat(src/Application/Authentication/Configuration): tokenoptions `src/Application/Authentication/Configuration/TokenOptions.cs` - ab2b052
- feat(src/Application/Authentication/Configuration): tokenconfiguration `src/Application/Authentication/Configuration/TokenConfiguration.cs` - 138622b
- feat(src/Application/Authentication/Configuration): expiry `src/Application/Authentication/Configuration/Expiry.cs` - 12cc55b
- feat(.backlog/pull-request): organizar migrations ef core por provider `.backlog/pull-request/organizar-migrations-ef-core-por-provider.md` - 5a25884
- test(.backlog/features): feature 06 organizar migrations ef core por provider `.backlog/features/feature-06-organizar-migrations-ef-core-por-provider.md` - 1580c4b
- fix(xUnit.Test): xunit.test `xUnit.Test/xUnit.Test.csproj` - b3d96a5
- fix(xUnit.Test): coverage report `xUnit.Test/coverage_report.sh` - f267c7e
- test(xUnit.Test): coverage report `xUnit.Test/coverage_report.ps1` - a4f0bc9
- security(xUnit.Test): usings `xUnit.Test/Usings.cs` - 58f98d4
- chore(xUnit.Test/Application/Authentication): tokenconfigurationtest `xUnit.Test/Application/Authentication/TokenConfigurationTest.cs` - 89f5a37
- fix(xUnit.Test/Application/Authentication): signingconfigurationstest `xUnit.Test/Application/Authentication/SigningConfigurationsTest.cs` - 2e30620
- fix(src/Repository.Mapping/Abstractions): databaseprovider `src/Repository.Mapping/Abstractions/DatabaseProvider.cs` - 3c89d20
- fix(src/Infrastructure): infrastructure `src/Infrastructure/Infrastructure.csproj` - e38d66a
- feat(src/Infrastructure/CommonDependenceInject): sqlservicesinjectdependence `src/Infrastructure/CommonDependenceInject/SqlServicesInjectDependence.cs` - 06e9aa5
- security(src/Application/Implementations): acessobusinessimpl `src/Application/Implementations/AcessoBusinessImpl.cs` - 4fd7a53
- chore(src/Application/Authentication): tokenconfiguration `src/Application/Authentication/TokenConfiguration.cs` - 5728303
- security(src/Application/Authentication): signingconfigurations `src/Application/Authentication/SigningConfigurations.cs` - ef3558c
- chore(src/Application/Authentication/Abstractions): tokenoptions `src/Application/Authentication/Abstractions/TokenOptions.cs` - c297e03
- security(src/Application/Authentication/Abstractions): isigningconfigurations `src/Application/Authentication/Abstractions/ISigningConfigurations.cs` - 9d6ae28
- fix(src/Application): applicationcertificateloader `src/Application/ApplicationCertificateLoader.cs` - 245d146
- fix(migrations/DataSeeders): migrations.dataseeders `migrations/DataSeeders/Migrations.DataSeeders.csproj` - 56b4a41
- fix(AppServer): appsettings `AppServer/appsettings.json` - 8ca9e3a
- fix(AppServer): appsettings.development `AppServer/appsettings.Development.json` - f61fb9c
- fix(AppServer): extensions `AppServer/Extensions.cs` - 8edc357
- fix(AppServer/CommonDependenceInject): autorizationdependenceinject `AppServer/CommonDependenceInject/AutorizationDependenceInject.cs` - 7643612
- fix(AppServer/CommonDependenceInject): applicationcertificateloader `AppServer/CommonDependenceInject/ApplicationCertificateLoader.cs` - 00c086f
- fix(AppServer): appserver `AppServer/AppServer.csproj` - 3c5bb0d
- fix(AppFrontend/src/styles): styles `AppFrontend/src/styles/styles.scss` - 58f4129
- feat(AppFrontend/src/app/services/imagem-perfil): imagem.perfil.service `AppFrontend/src/app/services/imagem-perfil/imagem.perfil.service.ts` - 6042440
- fix(AppFrontend/src/app/pages/login): login.component `AppFrontend/src/app/pages/login/login.component.ts` - e408e99
- fix(AppFrontend/src/app/core/ui/modal-confirm): modal.confirm.component `AppFrontend/src/app/core/ui/modal-confirm/modal.confirm.component.html` - 94420fc
- fix(AppFrontend/src/app/core/ui/data-table): data table.component `AppFrontend/src/app/core/ui/data-table/data-table.component.scss` - e0d5d65
- fix(AppFrontend/src/app/core/ui/data-table): data table.component `AppFrontend/src/app/core/ui/data-table/data-table.component.html` - f3eb73d
- refactor(AppFrontend/src/app/core/ui/barra-ferramenta): barra ferramenta.component `AppFrontend/src/app/core/ui/barra-ferramenta/barra-ferramenta.scss` - aafdc1b
- fix(AppFrontend/src/app/core/ui/alert-component): alert.component `AppFrontend/src/app/core/ui/alert-component/alert.component.html` - 09cba27
- fix(.devcontainer/setup): start `.devcontainer/setup/start.sh` - 0220c62
- fix(.devcontainer): docker compose `.devcontainer/docker-compose.yml` - ce12b7a
- test(.backlog/pull-request): integrar seeders e migrations ef core `.backlog/pull-request/integrar-seeders-e-migrations-ef-core.md` - e1f5c8f
- test(xUnit.Test/Integrations/AppHost): apphostconnectionstringsintegrationtests `xUnit.Test/Integrations/AppHost/AppHostConnectionStringsIntegrationTests.cs` - 75211fd
- test(xUnit.Test): coverage report `xUnit.Test/coverage_report.sh` - 5fcbeb7
- chore(xUnit.Test/AppHost): apphostconfigurationtests `xUnit.Test/AppHost/AppHostConfigurationTests.cs` - 6a6daee
- test(AppServer): generate coverage report `AppServer/generate_coverage_report.sh` - 3de1806
- test(.backlog/pull-request): integrar seeders e migrations ef core `.backlog/pull-request/integrar-seeders-e-migrations-ef-core.md` - c9004d4
- test(xUnit.Test/Migrations/DataSeeders): dataseedersoptionsbindingtests `xUnit.Test/Migrations/DataSeeders/DataSeedersOptionsBindingTests.cs` - 7318d09
- test(xUnit.Test/Migrations/DataSeeders): dataseederrunnertests `xUnit.Test/Migrations/DataSeeders/DataSeederRunnerTests.cs` - 9f365a7
- test(xUnit.Test/AppServer): persistenceconfigurationtests `xUnit.Test/AppServer/PersistenceConfigurationTests.cs` - 4c087af
- test(xUnit.Test/AppHost): apphostconfigurationtests `xUnit.Test/AppHost/AppHostConfigurationTests.cs` - 6d1af62
- test(.backlog/pull-request): integrar seeders e migrations ef core `.backlog/pull-request/integrar-seeders-e-migrations-ef-core.md` - 183b373
- feat(migrations/MsSqlServer/Migrations): registercontextmodelsnapshot `migrations/MsSqlServer/Migrations/RegisterContextModelSnapshot.cs` - 11c71e9
- refactor(migrations/MsSqlServer/Migrations/Aplication): 20261216082521 initial `migrations/MsSqlServer/Migrations/Aplication/20261216082521_Initial.cs` - 6579e79
- feat(migrations/MsSqlServer/Migrations/Aplication): 20261216082521 initial.designer `migrations/MsSqlServer/Migrations/Aplication/20261216082521_Initial.Designer.cs` - 75e1b43
- feat(migrations/MsSqlServer/Migrations): .gitkeep `migrations/MsSqlServer/Migrations/.gitkeep` - 2f98955
- test(migrations/MsSqlServer): migrations `migrations/MsSqlServer/migrations.md` - d606028
- fix(AppServer): appsettings `AppServer/appsettings.json` - 593b909
- fix(AppServer): appserver `AppServer/AppServer.csproj` - 4a885a4
- fix(.devcontainer/tools): tool install `.devcontainer/tools/tool-install.sh` - 87bd38f
- fix(.devcontainer/setup): start `.devcontainer/setup/start.sh` - d3be6e9
- fix(.devcontainer): docker entrypoint `.devcontainer/docker-entrypoint.sh` - 9576b86
- fix(.devcontainer): docker compose `.devcontainer/docker-compose.yml` - f70e1c6
- fix(.devcontainer): devcontainer `.devcontainer/devcontainer.json` - f72ab8c
- fix(.devcontainer): dockerfile `.devcontainer/Dockerfile` - 3787f37
- fix(.backlog/pull-request): ajuste ambiente angular `.backlog/pull-request/ajuste-ambiente-angular.md` - 2ca31b7
- fix(.backlog/pull-request): integrar seeders e migrations ef core `.backlog/pull-request/integrar-seeders-e-migrations-ef-core.md` - 074c69e
- feat(migrations/Oracle): registercontextfactory `migrations/Oracle/RegisterContextFactory.cs` - cfb8547
- feat(migrations/MySqlServer): registercontextfactory `migrations/MySqlServer/RegisterContextFactory.cs` - 35907c3
- feat(migrations/MsSqlServer): registercontextfactory `migrations/MsSqlServer/RegisterContextFactory.cs` - d438de3
- feat(migrations/DataSeeders/Services): databaseinitializer `migrations/DataSeeders/Services/DatabaseInitializer.cs` - 86b755b
- feat(migrations/DataSeeders/Services): dataseederrunner `migrations/DataSeeders/Services/DataSeederRunner.cs` - 6074846
- refactor(migrations/DataSeeders/Implementations): idataseeder `migrations/DataSeeders/Implementations/IDataSeeder.cs` - fe3c563
- feat(migrations/DataSeeders/Extensions): dataseedersservicecollectionextensions `migrations/DataSeeders/Extensions/DataSeedersServiceCollectionExtensions.cs` - 9e54f1e
- feat(migrations/DataSeeders/Extensions): dataseedersapplicationbuilderextensions `migrations/DataSeeders/Extensions/DataSeedersApplicationBuilderExtensions.cs` - 523bc37
- feat(migrations/DataSeeders/Configuration): migrationdesigntimeconfiguration `migrations/DataSeeders/Configuration/MigrationDesignTimeConfiguration.cs` - c7b352c
- refactor(migrations/DataSeeders/Configuration): databaserecreationmode `migrations/DataSeeders/Configuration/DatabaseRecreationMode.cs` - d842fec
- feat(migrations/DataSeeders/Configuration): dataseedersoptions `migrations/DataSeeders/Configuration/DataSeedersOptions.cs` - af7c8d7
- refactor(migrations/DataSeeders/Abstractions): idatabaseinitializer `migrations/DataSeeders/Abstractions/IDatabaseInitializer.cs` - 684aacb
- refactor(migrations/DataSeeders/Abstractions): idataseederrunner `migrations/DataSeeders/Abstractions/IDataSeederRunner.cs` - 338a3a4
- feat(.backlog/pull-request): integrar seeders e migrations ef core `.backlog/pull-request/integrar-seeders-e-migrations-ef-core.md` - 897c118
- feat(.backlog/features): feature 05 integrar seeders e migrations ef core `.backlog/features/feature-05-integrar-seeders-e-migrations-ef-core.md` - 3a17642
- test(migrations/MsSqlServer): migrations `migrations/MsSqlServer/migrations.md` - 8a71ce3
- chore(migrations/MsSqlServer): appsettings `migrations/MsSqlServer/appsettings.json` - 7803523
- fix(migrations/MsSqlServer): migrations.mssqlserver `migrations/MsSqlServer/Migrations.MsSqlServer.csproj` - 15d24a6
- fix(migrations/DataSeeders): migrations.dataseeders `migrations/DataSeeders/Migrations.DataSeeders.csproj` - 6fc2d8a
- feat(migrations/DataSeeders/Implementations): dataseeder `migrations/DataSeeders/Implementations/DataSeeder.cs` - 089cbfe
- feat(migrations/DataSeeders/CommonDependenceInject): dataseedersdependenceinject `migrations/DataSeeders/CommonDependenceInject/DataSeedersDependenceInject.cs` - 04426d1
- security(migrations/DataSeeders/Abstractions): idataseeder `migrations/DataSeeders/Abstractions/IDataSeeder.cs` - ddef719
- security(AppServer): appsettings.development `AppServer/appsettings.Development.json` - 6b93e88
- fix(AppServer): program `AppServer/Program.cs` - ada9bfd
- refactor(AppServer): applicationbuilderextensions `AppServer/ApplicationBuilderExtensions.cs` - 92bbc11
