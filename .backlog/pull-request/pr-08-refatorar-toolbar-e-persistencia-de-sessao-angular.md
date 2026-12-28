---
name: refatorar-toolbar-e-persistencia-de-sessao-angular
type: feature
pr: 7
title: "PR(#7)-Refatorar Toolbar e Persistência de Sessão Angular"
branch: feature/refatorar-toolbar-e-persistencia-de-sessao-angular
base: develop
extends: feature-08-refatorar-toolbar-e-persistencia-de-sessao-angular
status: merged
---

## 📋 Descrição

Implementação da **Refatorar Toolbar e Persistência de Sessão Angular** via feature branch `feature/refatorar-toolbar-e-persistencia-de-sessao-angular`, com commits atômicos e semânticos por arquivo.

Feature relacionada: `.backlog/features/feature-08-refatorar-toolbar-e-persistencia-de-sessao-angular.md`

---

## 📊 Estatísticas

| Métrica | Valor |
| --- | --- |
| 🌿 Branch de origem | `feature/refatorar-toolbar-e-persistencia-de-sessao-angular` |
| 🎯 Branch de destino | `develop` |
| 📝 Total de commits | 131 |
| 📁 Arquivos alterados | 103 |
| 📈 Diff | 103 files changed, 2363 insertions(+), 322 deletions(-) |

### Commits por tipo

| Tipo | Total |
| --- | ---: |
| build | 5 |
| chore | 32 |
| docs | 9 |
| feat | 36 |
| fix | 5 |
| refactor | 20 |
| security | 3 |
| test | 20 |

### Commits por escopo

| Escopo | Total |
| --- | ---: |
| `.devcontainer` | 4 |
| `AppFrontend/src/app` | 3 |
| `AppFrontend/src/app/core/layout` | 2 |
| `AppFrontend/src/app/core/ui` | 2 |
| `AppFrontend/src/app/core/ui/alert` | 4 |
| `AppFrontend/src/app/core/ui/alert-component` | 4 |
| `AppFrontend/src/app/core/ui/barra-ferramenta` | 6 |
| `AppFrontend/src/app/core/ui/barra-ferramenta-component` | 5 |
| `AppFrontend/src/app/core/ui/barra-ferramenta-component/saldo` | 3 |
| `AppFrontend/src/app/core/ui/barra-ferramenta/saldo` | 3 |
| `AppFrontend/src/app/core/ui/loading` | 6 |
| `AppFrontend/src/app/core/ui/loading-component` | 6 |
| `AppFrontend/src/app/core/ui/theme` | 3 |
| `AppFrontend/src/app/pages/categorias` | 1 |
| `AppFrontend/src/app/pages/configuracoes` | 1 |
| `AppFrontend/src/app/pages/dashboard` | 1 |
| `AppFrontend/src/app/pages/despesas` | 1 |
| `AppFrontend/src/app/pages/lancamentos` | 1 |
| `AppFrontend/src/app/pages/perfil` | 1 |
| `AppFrontend/src/app/pages/receitas` | 1 |
| `AppFrontend/src/app/services/auth` | 2 |
| `AppFrontend/src/app/services/auth/token` | 1 |
| `AppFrontend/src/app/services/usuarios` | 1 |
| `AppFrontend/src/app/shared/dev-tools-guard-service` | 1 |
| `AppFrontend/src/app/shared/interceptors` | 1 |
| `AppFrontend/src/environments` | 1 |
| `AppServer` | 1 |
| `AppServer/Controllers` | 2 |
| `backlog` | 7 |
| `config` | 1 |
| `migrate_mssql_to_sqlite` | 3 |
| `migrations/MsSqlServer` | 15 |
| `migrations/MsSqlServer/Migrations` | 1 |
| `migrations/MySqlServer` | 2 |
| `migrations/Oracle` | 1 |
| `raiz` | 1 |
| `src/Application/Abstractions` | 2 |
| `src/Application/Authentication` | 1 |
| `src/Application/Dtos` | 1 |
| `src/Application/Implementations` | 2 |
| `src/Domain/Entities` | 3 |
| `src/Infrastructure/CommonDependenceInject` | 1 |
| `src/Infrastructure/DatabaseContexts` | 1 |
| `src/Repository.Mapping/Mapping` | 2 |
| `src/Repository/Persistency/Abstractions` | 1 |
| `src/Repository/Persistency/Implementations` | 1 |
| `tests` | 13 |
| `xUnit.Test/Application/Implementations` | 2 |
| `xUnit.Test/Repository/Persistency/Implementations` | 1 |

---

## 📦 Repositórios/branches atualizados

- **[prj-gestao-financeira-integrada](https://github.com/HONEY-TI/prj-gestao-financeira-integrada)** — branch [`feature/refatorar-toolbar-e-persistencia-de-sessao-angular`](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/tree/feature/refatorar-toolbar-e-persistencia-de-sessao-angular)
  - Commits: 130 (exclui o commit inicial vazio)
  - Arquivos alterados: 103 — 103 files changed, 2363 insertions(+), 322 deletions(-).
  - Commit publicado: [71cba03](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/commit/71cba03725e7220fd07a9b7a471264a5e5b3e203)

---

## Checklist

- [x] Commits atômicos por arquivo publicados
- [x] Referência da PR incluída nos commits criados nesta execução
- [x] Alterações enviadas para a branch
- [ ] Revisão funcional
- [ ] Validação em ambiente Linux/jail

---

## 📝 Commits

- docs(backlog): atualizar documentação das PRs relacionadas `.backlog/pull-request/refatorar-toolbar-e-persistencia-de-sessao-angular.md, .backlog/pull-request/solucionar-e-remover-dependencia-automapper.md` - 71cba03
- refactor(migrate_mssql_to_sqlite): corrigir caminho do aguardo SQL Server `migrations/MsSqlServer/migrate_mssql_to_sqlite/wait_sqlserver.py` - 751c0eb
- refactor(migrate_mssql_to_sqlite): corrigir caminho do conversor `migrations/MsSqlServer/migrate_mssql_to_sqlite/main.py` - 7a4be3f
- refactor(migrate_mssql_to_sqlite): remover espaço do caminho do Dockerfile `migrations/MsSqlServer/migrate_mssql_to_sqlite/Dockerfile` - 0ebf8b4
- chore(migrations/MsSqlServer): atualizar configurações dos conversores `migrations/MsSqlServer/migrate_mssql_to_sqlite/docker-compose.yml, migrations/MsSqlServer/migrate_sqlite_to_mssql/docker-compose.yml` - 27ac246
- chore(raiz): ignorar documentação local de PRs `.gitignore` - 622e7f5
- test(xUnit.Test/Repository/Persistency/Implementations): validar persistência e revogação de sessão `xUnit.Test/Repository/Persistency/Implementations/AcessoRepositorioImplTest.cs` - 900544d
- test(xUnit.Test/Application/Implementations): validar preferência de tema `xUnit.Test/Application/Implementations/UsuarioBusinessImplTest.cs` - 85e77a8
- test(xUnit.Test/Application/Implementations): cobrir sessões de refresh independentes `xUnit.Test/Application/Implementations/AcessoBusinessImplTest.cs` - ca29e6f
- feat(src/Application/Dtos): definir DTO de preferência de tema `src/Application/Dtos/ThemePreferenceDto.cs` - defbca7
- feat(src/Repository.Mapping/Mapping): configurar persistência de sessões refresh `src/Repository.Mapping/Mapping/RefreshTokenSessionMap.cs` - 22b3d0f
- feat(src/Domain/Entities): modelar sessão de refresh por acesso `src/Domain/Entities/RefreshTokenSession.cs` - 6b99103
- feat(src/Repository/Persistency/Implementations): persistir e revogar sessões refresh `src/Repository/Persistency/Implementations/AcessoRepositorioImpl.cs` - 57f6e75
- feat(src/Repository/Persistency/Abstractions): declarar operações de sessões refresh `src/Repository/Persistency/Abstractions/IAcessoRepositorio.cs` - edad752
- feat(src/Repository.Mapping/Mapping): mapear preferência de tema do usuário `src/Repository.Mapping/Mapping/UsuarioMap.cs` - 480c679
- feat(src/Infrastructure/DatabaseContexts): registrar entidade de sessões de refresh `src/Infrastructure/DatabaseContexts/RegisterContext.cs` - dc3562f
- fix(src/Infrastructure/CommonDependenceInject): selecionar assembly de migrations SQL Server `src/Infrastructure/CommonDependenceInject/SqlServicesInjectDependence.cs` - 7ccc00c
- feat(src/Domain/Entities): adicionar preferência de tema ao usuário `src/Domain/Entities/Usuario.cs` - 8159331
- feat(src/Domain/Entities): relacionar acesso às sessões de refresh `src/Domain/Entities/Acesso.cs` - 97b7a27
- feat(src/Application/Implementations): persistir preferências de tema do usuário `src/Application/Implementations/UsuarioBusinessImpl.cs` - af67b9c
- security(src/Application/Implementations): isolar sessões e rotacionar refresh tokens `src/Application/Implementations/AcessoBusinessImpl.cs` - 673c708
- fix(src/Application/Authentication): definir credenciais ao criar token `src/Application/Authentication/SigningConfigurations.cs` - bc6f9fe
- feat(src/Application/Abstractions): declarar operações de preferência de tema `src/Application/Abstractions/IUsuarioBusiness.cs` - d0f8fdf
- refactor(src/Application/Abstractions): aceitar identificador de sessão na revogação `src/Application/Abstractions/IAcessoBusiness.cs` - c2fea87
- chore(migrations/MsSqlServer): aguardar o SQL Server antes da importação `migrations/MsSqlServer/migrate_sqlite_to_mssql/wait_sqlserver.py` - f14afb4
- feat(migrations/MsSqlServer): importar dados SQLite para SQL Server `migrations/MsSqlServer/migrate_sqlite_to_mssql/main.py` - c87c628
- build(migrations/MsSqlServer): instalar ODBC para importação no SQL Server `migrations/MsSqlServer/migrate_sqlite_to_mssql/Dockerfile` - 163aed6
- chore(migrations/MsSqlServer): aguardar o SQL Server antes da exportação `migrations/MsSqlServer/migrate_mssql_to_sqlite /wait_sqlserver.py` - 92a3343
- feat(migrations/MsSqlServer): exportar banco SQL Server para SQLite `migrations/MsSqlServer/migrate_mssql_to_sqlite /main.py` - 0cd59b7
- build(migrations/MsSqlServer): instalar ODBC para exportação SQL Server `migrations/MsSqlServer/migrate_mssql_to_sqlite /Dockerfile` - 3df97a0
- docs(migrations/MsSqlServer): adicionar guia de implantação do SQLite leve `migrations/MsSqlServer/READNE.md` - 8dfdefa
- chore(migrations/MsSqlServer): gerar metadados da migration de sessões `migrations/MsSqlServer/Migrations/Aplication/20261218150648_PersistThemeAndRefreshSessions.Designer.cs` - 2361a7c
- feat(migrations/MsSqlServer): persistir tema e sessões de refresh `migrations/MsSqlServer/Migrations/Aplication/20261218150648_PersistThemeAndRefreshSessions.cs` - c1a8690
- chore(migrations/MsSqlServer): limitar contexto de build do Docker `migrations/MsSqlServer/.dockerignore` - 8fed6d0
- build(migrations/Oracle): vincular configuração compartilhada `migrations/Oracle/Migrations.Oracle.csproj` - 7a5307e
- security(migrations/MySqlServer): remover configuração local com credenciais `migrations/MySqlServer/appsettings.json` - ef10590
- build(migrations/MySqlServer): vincular configuração compartilhada `migrations/MySqlServer/Migrations.MySqlServer.csproj` - 406d711
- docs(migrations/MsSqlServer): documentar configuração e migration de sessões `migrations/MsSqlServer/migrations.md` - 1582be1
- fix(migrations/MsSqlServer): resolver ambiente e raiz de configuração `migrations/MsSqlServer/Program.cs` - 3edc040
- feat(migrations/MsSqlServer): incluir sessões de refresh e preferência de tema no snapshot `migrations/MsSqlServer/Migrations/RegisterContextModelSnapshot.cs` - 4a3201b
- chore(migrations/MsSqlServer/Migrations): remover marcador de diretório vazio `migrations/MsSqlServer/Migrations/.gitkeep` - ec0ce8f
- build(migrations/MsSqlServer): vincular configuração da aplicação `migrations/MsSqlServer/Migrations.MsSqlServer.csproj` - bf95ae0
- chore(AppServer): alinhar nome do banco de dados `AppServer/appsettings.json` - 3e53670
- feat(AppServer/Controllers): disponibilizar endpoints de preferência de tema `AppServer/Controllers/UsuarioController.cs` - d0091f0
- feat(AppServer/Controllers): revogar sessão pelo identificador do token `AppServer/Controllers/AcessoController.cs` - c4cc76e
- chore(AppFrontend/src/environments): remover espaço em branco excedente `AppFrontend/src/environments/environment.ts` - af880ef
- refactor(AppFrontend/src/app/shared/interceptors): importar loading pelo novo caminho `AppFrontend/src/app/shared/interceptors/http.interceptor.service.ts` - eb643f9
- fix(AppFrontend/src/app/shared/dev-tools-guard-service): habilitar guarda por configuração `AppFrontend/src/app/shared/dev-tools-guard-service/dev-tools-guard.service.ts` - 6f55a48
- feat(AppFrontend/src/app/services/usuarios): expor APIs da preferência de tema `AppFrontend/src/app/services/usuarios/usuario.service.ts` - aad6277
- feat(AppFrontend/src/app/services/auth): recarregar preferência após autenticação `AppFrontend/src/app/services/auth/auth.abstract.service.ts` - 6265f52
- test(AppFrontend/src/app/services/auth): verificar atualização do tema após autenticação `AppFrontend/src/app/services/auth/auth.abstract.service.spec.ts` - 416cc33
- feat(AppFrontend/src/app/core/ui/theme): sincronizar tema com a conta `AppFrontend/src/app/core/ui/theme/theme.service.ts` - 86afdf5
- test(AppFrontend/src/app/core/ui/theme): cobrir sincronização da preferência `AppFrontend/src/app/core/ui/theme/theme.service.spec.ts` - e8d910e
- feat(AppFrontend/src/app/core/ui/loading): controlar modal e requisições ativas `AppFrontend/src/app/core/ui/loading/loading.service.ts` - e302e73
- feat(AppFrontend/src/app/core/ui/loading): declarar módulo de carregamento `AppFrontend/src/app/core/ui/loading/loading.module.ts` - a32e6ef
- feat(AppFrontend/src/app/core/ui/loading): controlar indicador pelo interceptor `AppFrontend/src/app/core/ui/loading/loading.interceptor.ts` - 49f1969
- feat(AppFrontend/src/app/core/ui/loading): adicionar componente spinner `AppFrontend/src/app/core/ui/loading/loading.component.ts` - e41a7da
- test(AppFrontend/src/app/core/ui/loading): cobrir criação do spinner `AppFrontend/src/app/core/ui/loading/loading.component.spec.ts` - 87bbf8c
- refactor(AppFrontend/src/app/core/ui/loading): exportar API pública do carregamento `AppFrontend/src/app/core/ui/loading/index.ts` - e06f95a
- chore(AppFrontend/src/app/core/ui/loading-component): remover serviço legado `AppFrontend/src/app/core/ui/loading-component/loading.service.ts` - bf4007b
- chore(AppFrontend/src/app/core/ui/loading-component): remover módulo legado `AppFrontend/src/app/core/ui/loading-component/loading.module.ts` - 090c839
- chore(AppFrontend/src/app/core/ui/loading-component): remover interceptor antigo `AppFrontend/src/app/core/ui/loading-component/loading.interceptor.ts` - 9354fed
- chore(AppFrontend/src/app/core/ui/loading-component): remover componente legado `AppFrontend/src/app/core/ui/loading-component/loading.component.ts` - 1435ede
- chore(AppFrontend/src/app/core/ui/loading-component): remover spec da pasta antiga `AppFrontend/src/app/core/ui/loading-component/loading.component.spec.ts` - 9a2b8a3
- chore(AppFrontend/src/app/core/ui/loading-component): remover barrel antigo `AppFrontend/src/app/core/ui/loading-component/index.ts` - 5f0bc46
- feat(AppFrontend/src/app/core/ui/alert): mover lógica do componente de alerta `AppFrontend/src/app/core/ui/alert/alert.component.ts` - 309e606
- test(AppFrontend/src/app/core/ui/alert): cobrir criação e comportamento do modal `AppFrontend/src/app/core/ui/alert/alert.component.spec.ts` - c0141d0
- feat(AppFrontend/src/app/core/ui/alert): adicionar módulo Angular do alerta `AppFrontend/src/app/core/ui/alert/alert.component.module.ts` - 3543a02
- feat(AppFrontend/src/app/core/ui/alert): adicionar template do alerta reorganizado `AppFrontend/src/app/core/ui/alert/alert.component.html` - da67081
- refactor(AppFrontend/src/app/core/ui): exportar componentes pelos novos caminhos `AppFrontend/src/app/core/ui/index.ts` - c0fd37b
- chore(AppFrontend/src/app/core/ui/alert-component): remover componente legado `AppFrontend/src/app/core/ui/alert-component/alert.component.ts` - 7f18caf
- chore(AppFrontend/src/app/core/ui/alert-component): remover spec da pasta antiga `AppFrontend/src/app/core/ui/alert-component/alert.component.spec.ts` - 18c302e
- chore(AppFrontend/src/app/core/ui/alert-component): remover módulo legado `AppFrontend/src/app/core/ui/alert-component/alert.component.module.ts` - a23c5c8
- chore(AppFrontend/src/app/core/ui/alert-component): remover template legado `AppFrontend/src/app/core/ui/alert-component/alert.component.html` - 617444b
- refactor(AppFrontend/src/app): apontar módulos para os novos diretórios de UI `AppFrontend/src/app/app.module.ts` - 2b7c402
- refactor(AppFrontend/src/app): migrar injeção de dependências do carregamento `AppFrontend/src/app/app.component.ts` - 4dce15f
- chore(.devcontainer): normalizar fechamento da função de instalação `.devcontainer/tools/tool-copilot.sh` - 17aa3a5
- chore(.devcontainer): incluir configuração do Copilot na inicialização `.devcontainer/setup/start.sh` - 3c75af9
- chore(.devcontainer): persistir estado do Copilot no volume compartilhado `.devcontainer/setup/setup-copilot.sh` - 857634b
- chore(.devcontainer): montar volume persistente do VS Code `.devcontainer/docker-compose.yml` - b35c628
- docs(backlog): atualizar caminho do componente de alerta `.backlog/pull-request/organizar-migrations-ef-core-por-provider.md` - fded578
- docs(backlog): atualizar caminho do componente de alerta `.backlog/pull-request/ajuste-ambiente-angular.md` - ba7c13b
- chore(config): atualizar configurações de desenvolvimento `AppServer/appsettings.Development.json, migrations/MsSqlServer/docker-compose.yml` - 380a2dd
- feat(AppFrontend/src/app/core/ui/barra-ferramenta/saldo): atualizar saldos reativos `AppFrontend/src/app/core/ui/barra-ferramenta/saldo/saldo.component.ts` - 61c734b
- test(tests): cobrir atualização dos saldos por ano e mês `AppFrontend/src/app/core/ui/barra-ferramenta/saldo/saldo.component.spec.ts` - 7f1d246
- feat(AppFrontend/src/app/core/ui/barra-ferramenta/saldo): estilizar seletor de mês `AppFrontend/src/app/core/ui/barra-ferramenta/saldo/saldo.component.scss` - c1401b4
- feat(AppFrontend/src/app/core/ui/barra-ferramenta/saldo): exibir saldos e seletor de mês `AppFrontend/src/app/core/ui/barra-ferramenta/saldo/saldo.component.html` - b17d336
- refactor(AppFrontend/src/app/core/ui/barra-ferramenta): centralizar exports `AppFrontend/src/app/core/ui/barra-ferramenta/index.ts` - ad39871
- feat(AppFrontend/src/app/core/ui/barra-ferramenta): declarar módulo da toolbar `AppFrontend/src/app/core/ui/barra-ferramenta/barra-ferramenta.module.ts` - 7cd14fd
- feat(AppFrontend/src/app/core/ui/barra-ferramenta): validar filtros de ano e ações `AppFrontend/src/app/core/ui/barra-ferramenta/barra-ferramenta.component.ts` - 177e5a6
- test(tests): cobrir callbacks da barra de ferramentas `AppFrontend/src/app/core/ui/barra-ferramenta/barra-ferramenta.component.spec.ts` - 50e3d5b
- feat(AppFrontend/src/app/core/ui/barra-ferramenta): estilizar toolbar responsiva `AppFrontend/src/app/core/ui/barra-ferramenta/barra-ferramenta.component.scss` - e5ec7a2
- feat(AppFrontend/src/app/core/ui/barra-ferramenta): compor filtros e ações da toolbar `AppFrontend/src/app/core/ui/barra-ferramenta/barra-ferramenta.component.html` - 0394e97
- refactor(AppFrontend/src/app/core/ui/barra-ferramenta): definir contrato base da toolbar `AppFrontend/src/app/core/ui/barra-ferramenta/barra-ferramenta.abstract.ts` - 7383634
- docs(backlog): registrar rascunho local da PR de toolbar Angular `.backlog/pull-request/refatorar-toolbar-e-persistencia-de-sessao-angular.md` - 0c0823e
- docs(backlog): registrar rascunho da feature de toolbar e sessão Angular `.backlog/features/feature-08-refatorar-toolbar-e-persistencia-de-sessao-angular.md` - 1f0dba4
- security(AppFrontend/src/app/services/auth/token): armazenar refresh token em cookie `AppFrontend/src/app/services/auth/token/token.storage.service.ts` - ad5c4d8
- test(tests): verificar refresh token em cookie e limpeza no sign-out `AppFrontend/src/app/services/auth/token/token.storage.service.spec.ts` - d188c71
- test(tests): atualizar spec de receitas para a nova toolbar `AppFrontend/src/app/pages/receitas/receitas.component.spec.ts` - 4f4aaaf
- test(tests): atualizar spec de perfil para o módulo novo da toolbar `AppFrontend/src/app/pages/perfil/perfil.component.spec.ts` - 456c30c
- test(tests): adaptar spec de lançamentos ao novo caminho da toolbar `AppFrontend/src/app/pages/lancamentos/lancamentos.component.spec.ts` - e88dbe2
- test(tests): adaptar spec de despesas ao novo caminho da toolbar `AppFrontend/src/app/pages/despesas/despesas.component.spec.ts` - 05cad38
- test(tests): atualizar spec do dashboard para nova toolbar `AppFrontend/src/app/pages/dashboard/dashboard.component.spec.ts` - cad3149
- test(tests): atualizar spec de configurações para novo módulo da toolbar `AppFrontend/src/app/pages/configuracoes/configuracoes.component.spec.ts` - c4db01f
- test(tests): adaptar spec de categorias à nova toolbar `AppFrontend/src/app/pages/categorias/categorias.component.spec.ts` - b46fe4e
- refactor(AppFrontend/src/app/pages/receitas): apontar para módulo novo da toolbar `AppFrontend/src/app/pages/receitas/receitas.module.ts` - 2ba5f87
- refactor(AppFrontend/src/app/pages/perfil): atualizar importação da toolbar `AppFrontend/src/app/pages/perfil/perfil.module.ts` - 5bc0b64
- refactor(AppFrontend/src/app/pages/lancamentos): atualizar import da toolbar `AppFrontend/src/app/pages/lancamentos/lancamentos.module.ts` - dcacb85
- refactor(AppFrontend/src/app/pages/despesas): atualizar caminho da toolbar `AppFrontend/src/app/pages/despesas/despesas.module.ts` - eeea19b
- refactor(AppFrontend/src/app/pages/dashboard): apontar para módulo novo da toolbar `AppFrontend/src/app/pages/dashboard/dashboard.module.ts` - 726f9a3
- refactor(AppFrontend/src/app/pages/configuracoes): atualizar import da toolbar `AppFrontend/src/app/pages/configuracoes/configuracoes.module.ts` - 43181fb
- refactor(AppFrontend/src/app/pages/categorias): apontar módulo para nova toolbar `AppFrontend/src/app/pages/categorias/categorias.module.ts` - dba7bd3
- feat(AppFrontend/src/app/core/ui/theme): persistir preferência de tema em cookie `AppFrontend/src/app/core/ui/theme/theme.service.ts` - c4ddf88
- test(tests): verificar persistência do tema em cookies `AppFrontend/src/app/core/ui/theme/theme.service.spec.ts` - bfab1e2
- refactor(AppFrontend/src/app/core/ui): exportar toolbar pela nova entrada `AppFrontend/src/app/core/ui/index.ts` - e306281
- chore(AppFrontend/src/app/core/ui/barra-ferramenta-component/saldo): remover componente antigo `AppFrontend/src/app/core/ui/barra-ferramenta-component/saldo/saldo.component.ts` - c9c6e05
- test(tests): remover spec antiga da visualização de saldo `AppFrontend/src/app/core/ui/barra-ferramenta-component/saldo/saldo.component.spec.ts` - 87968e1
- chore(AppFrontend/src/app/core/ui/barra-ferramenta-component/saldo): remover estilos antigos `AppFrontend/src/app/core/ui/barra-ferramenta-component/saldo/saldo.component.scss` - 8f2a635
- chore(AppFrontend/src/app/core/ui/barra-ferramenta-component/saldo): remover template antigo `AppFrontend/src/app/core/ui/barra-ferramenta-component/saldo/saldo.component.html` - b8da0b0
- chore(AppFrontend/src/app/core/ui/barra-ferramenta-component): remover componente antigo `AppFrontend/src/app/core/ui/barra-ferramenta-component/barra-ferramenta.component.ts` - e681d13
- test(tests): remover spec da localização antiga da toolbar `AppFrontend/src/app/core/ui/barra-ferramenta-component/barra-ferramenta.component.spec.ts` - f9c163d
- chore(AppFrontend/src/app/core/ui/barra-ferramenta-component): remover estilos antigos `AppFrontend/src/app/core/ui/barra-ferramenta-component/barra-ferramenta.component.scss` - 64adf23
- chore(AppFrontend/src/app/core/ui/barra-ferramenta-component): remover módulo legado `AppFrontend/src/app/core/ui/barra-ferramenta-component/barra-ferramenta.component.module.ts` - 22e1f1a
- chore(AppFrontend/src/app/core/ui/barra-ferramenta-component): remover template legado `AppFrontend/src/app/core/ui/barra-ferramenta-component/barra-ferramenta.component.html` - 8e0d584
- chore(AppFrontend/src/app/core/ui/barra-ferramenta-component): remover abstração antiga `AppFrontend/src/app/core/ui/barra-ferramenta-component/barra-ferramenta.abstract.ts` - 993a97d
- fix(AppFrontend/src/app/core/layout): ajustar navegação responsiva do perfil `AppFrontend/src/app/core/layout/layout.component.scss` - 0bdf03c
- feat(AppFrontend/src/app/core/layout): reposicionar o menu mobile e perfil `AppFrontend/src/app/core/layout/layout.component.html` - f18d643
- refactor(AppFrontend/src/app): importar toolbar pelo barrel público de UI `AppFrontend/src/app/app.module.ts` - cd9b635
- docs(backlog): registrar o novo caminho da barra de ferramentas `.backlog/pull-request/organizar-migrations-ef-core-por-provider.md` - 56f541f
- docs(backlog): alinhar caminhos da toolbar no histórico da PR Angular `.backlog/pull-request/ajuste-ambiente-angular.md` - 7963315
