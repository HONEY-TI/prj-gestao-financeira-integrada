---
name: solucionar-e-remover-dependencia-automapper
type: feature
pr: 6
title: "PR(#6)-Solucionar e remover dependência AutoMapper"
branch: feature/solucionar-e-remover-dependencia-automapper
base: develop
extends: feature-07-solucionar-e-remover-dependencia-automapper
status: merged
---

## 📋 Descrição

Remoção integral do AutoMapper e migração do mapeamento da aplicação para Mapster via feature branch `feature/solucionar-e-remover-dependencia-automapper`, com commits atômicos por arquivo.

Feature relacionada: `.backlog/features/feature-07-solucionar-e-remover-dependencia-automapper.md`

---

## 📊 Estatísticas

| Métrica               | Valor                                                 |
| --------------------- | ----------------------------------------------------- |
| 🌿 Branch de origem   | `feature/solucionar-e-remover-dependencia-automapper` |
| 🎯 Branch de destino  | `develop`                                             |
| 📝 Total de commits   | 103                                                   |
| 📁 Arquivos alterados | 90                                                    |
| 📈 Diff               | 90 files changed, 913 insertions(+), 346 deletions(-) |

---

## 📦 Repositórios/branches atualizados

- **[prj-gestao-financeira-integrada](https://github.com/HONEY-TI/prj-gestao-financeira-integrada)** — branch [`feature/solucionar-e-remover-dependencia-automapper`](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/tree/feature/solucionar-e-remover-dependencia-automapper)
  - Commits: 102 de conteúdo, além do commit vazio inicial
  - Arquivos alterados: 90
  - Commit publicado: [a8d9522](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/commit/a8d9522)

---

## Checklist

- [x] Commits separados por arquivo
- [x] Referência do PR incluída nos commits de conteúdo
- [x] Migração de AutoMapper para Mapster implementada
- [x] Aplicação compilada sem erros
- [x] Revisão funcional
- [x] Validação de compilação frontend/backend
- [x] Validação em ambiente Linux/jail

---

## 📝 Commits

- test(AppFrontend): tsconfig.build `AppFrontend/tsconfig.build.json` - 586d539
- security(.docker/config): appsettings.development `.docker/config/appsettings.Development.json` - ca954f4
- test(.backlog/pull-request): solucionar e remover dependencia automapper `.backlog/pull-request/solucionar-e-remover-dependencia-automapper.md` - 55374b4
- test(.backlog/features): feature 07 solucionar e remover dependencia automapper `.backlog/features/feature-07-solucionar-e-remover-dependencia-automapper.md` - 5725504
- fix(xUnit.Test/Migrations/DataSeeders): dataseederacessotests `xUnit.Test/Migrations/DataSeeders/DataSeederAcessoTests.cs` - 3a1cff9
- feat(migrations/DataSeeders/Seeders): dataseedercontroleacesso `migrations/DataSeeders/Seeders/DataSeederControleAcesso.cs` - 6e21e96
- feat(migrations/DataSeeders/Extensions): dataseedersservicecollectionextensions `migrations/DataSeeders/Extensions/DataSeedersServiceCollectionExtensions.cs` - 161056d
- refactor(migrations/DataSeeders/Extensions): dataseedersapplicationbuilderextensions `migrations/DataSeeders/Extensions/DataSeedersApplicationBuilderExtensions.cs` - eedfdfe
- security(AppServer): appsettings `AppServer/appsettings.json` - 7c5ad41
- fix(AppServer): appsettings.development `AppServer/appsettings.Development.json` - c9e3c36
- fix(AppServer/Properties): launchsettings `AppServer/Properties/launchSettings.json` - da3d525
- fix(AppServer): program `AppServer/Program.cs` - a5c3a8c
- fix(AppServer): appserver `AppServer/AppServer.csproj` - 2571ca6
- fix(AppHost): appsettings.development `AppHost/appsettings.Development.json` - 4eb1404
- fix(raiz): .gitignore `.gitignore` - 24b9e8f
- fix(.docker): docker compose `.docker/docker-compose.yml` - 59b2c7f
- security(.docker/config): appsettings `.docker/config/appsettings.json` - 39be2e4
- fix(.docker): dockerfile `.docker/Dockerfile` - d29112d
- fix(.docker): dockerfile `.docker/Dockerfile.dockerignore` - e996b96
- fix(.devcontainer): docker compose `.devcontainer/docker-compose.yml` - 0b855ee
- test(.backlog/pull-request): organizar migrations ef core por provider `.backlog/pull-request/organizar-migrations-ef-core-por-provider.md` - b302bdd
