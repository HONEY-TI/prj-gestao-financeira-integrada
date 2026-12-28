---
name: corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login
type: feature
pr: 11
title: "PR(#11)-Corrigir controle do refresh token e inicialização da sessão sem novo login"
branch: feature/corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login
base: develop
extends: feature-11-corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login
status: merged
---
## 📋 Descrição

Implementação da **Corrigir controle do refresh token e inicialização da sessão sem novo login** via feature branch `feature/corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login`, com commits atômicos e semânticos por arquivo. Inclui restauração da sessão sem novo login, validação e rotação do refresh token, compatibilidade com cookies legados e testes de backend, frontend e inicialização E2E.

Feature relacionada: `.backlog/features/feature-11-corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login.md`

---

## 📊 Estatísticas

| Métrica | Valor |
| --- | ---: |
| 🌿 Branch de origem | `feature/corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login` |
| 🎯 Branch de destino | `develop` |
| 📝 Total de commits | 146 |
| 📁 Arquivos alterados | 121 |
| ➕ Linhas adicionadas | 1877 |
| ➖ Linhas removidas | 901 |

---

## 📦 Repositórios/branches atualizados

- **[.ai](https://github.com/HONEY-TI/.ai)** — branch [`main`](https://github.com/HONEY-TI/.ai/tree/main)
  - Commits: 18
  - Arquivos alterados: 18 — atualização de agentes, skills, contexto e scripts auxiliares
  - Commit publicado: [6427e7a](https://github.com/HONEY-TI/.ai/commit/6427e7aaf4521b42b1f3a3b032eb24fecfb00579)
- **[HONEY-TI/prj-gestao-financeira-integrada](https://github.com/HONEY-TI/prj-gestao-financeira-integrada)** — branch [`feature/corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login`](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/tree/feature/corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login)
  - Commits: 145 (exclui o commit vazio de inicialização da PR)
  - Arquivos alterados: 121 — sessão/refresh token, configuração do AppHost e Dev Container, testes e reorganização E2E
  - Commit publicado: [4d30be2](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/commit/4d30be2f4913cc2bc3eada8ce1ac7e54ba314988)

---

## Checklist

- [x] Commits separados por arquivo
- [x] Referência do PR incluída nos commits de conteúdo (pai e submódulo)
- [x] Alterações enviadas para as branches
- [ ] Revisão funcional
- [ ] Validação em ambiente Linux/jail

---

## 📝 Commits

- chore(raiz): add .ai as git submodule `.gitmodules` - 9c7a102
- fix(AppFrontend/src/app/routes): app.routing.module `AppFrontend/src/app/routes/app.routing.module.ts` - 88a663a
- fix(AppFrontend/src/provider): auth.guard `AppFrontend/src/provider/auth.guard.ts` - 2b8fe6b
- fix(AppServer): appsettings.development `AppServer/appsettings.Development.json` - 2872f6e
- security(.backlog/features): feature 11 corrigir controle do refresh token e inicializacao da sessao sem novo login `.backlog/features/feature-11-corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login.md` - 8d107f1
- docs(backlog): detalhar escopo e critérios da restauração de sessão `.backlog/features/feature-11-corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login.md` - bf330c0
- chore(.devcontainer): remover opções comentadas do ciclo de vida `.devcontainer/devcontainer.json` - 84218b0
- chore(.devcontainer): limitar memória do serviço de desenvolvimento `.devcontainer/docker-compose.yml` - 367f9e1
- feat(.devcontainer/tools): incluir Playwright no bootstrap `.devcontainer/tools/tool-install.sh` - d04bad8
- feat(.devcontainer/tools): instalar Playwright e Chromium no container `.devcontainer/tools/tool-playwright.sh` - cf29e18
- test(AppFrontend/e2e/mock): cobrir refresh na abertura e rotas autenticadas `AppFrontend/e2e/mock/authentication.spec.ts` - 7aa7d90
- test(AppFrontend/e2e/mock): alinhar mock financeiro ao armazenamento atual `AppFrontend/e2e/mock/financial-data-loading.spec.ts` - 435e709
- test(AppFrontend/e2e/mock): ajustar mocks de tema e imagem do layout `AppFrontend/e2e/mock/layout.spec.ts` - 2cc9ba9
- test(AppFrontend/e2e/support): preparar sessão no localStorage `AppFrontend/e2e/support/financial-page.ts` - 5041a2c
- fix(AppFrontend/src/app/core/layout): direcionar marca para tela inicial `AppFrontend/src/app/core/layout/layout.component.html` - 3a33ef7
- test(AppFrontend/src/app/routes): verificar destino da rota raiz `AppFrontend/src/app/routes/app.routing.module.spec.ts` - a62bdfa
- fix(AppFrontend/src/app/routes): redirecionar raiz para dashboard protegido `AppFrontend/src/app/routes/app.routing.module.ts` - 2f393f4
- test(AppFrontend/src/app/services/auth): cobrir restauração e erros de refresh `AppFrontend/src/app/services/auth/auth.abstract.service.spec.ts` - 2fb129f
- fix(AppFrontend/src/app/services/auth): restaurar sessão sem exigir novo login `AppFrontend/src/app/services/auth/auth.abstract.service.ts` - 17fe506
- refactor(AppFrontend/src/app/services/auth): centralizar hidratação do token `AppFrontend/src/app/services/auth/auth.service.ts` - 6ceee0d
- refactor(AppFrontend/src/app/shared): exportar guard e interceptor explicitamente `AppFrontend/src/app/shared/index.ts` - 8606d74
- test(AppFrontend/src/app/shared/interceptors): verificar refresh único e retry limitado `AppFrontend/src/app/shared/interceptors/http.interceptor.service.spec.ts` - 94d75fd
- fix(AppFrontend/src/app/shared/interceptors): limitar retries e compartilhar refresh `AppFrontend/src/app/shared/interceptors/http.interceptor.service.ts` - bfa6460
- test(AppFrontend/src/provider): cobrir restauração de sessão no guard `AppFrontend/src/provider/auth.guard.spec.ts` - ce8b192
- fix(AppFrontend/src/provider): restaurar sessão antes de abrir o login `AppFrontend/src/provider/auth.guard.ts` - ea108a4
- chore(AppServer): reduzir expiração do access token em desenvolvimento `AppServer/appsettings.Development.json` - 09a8852
- refactor(src/Application/Authentication/Abstractions): remover contrato de validação JWT do refresh `src/Application/Authentication/Abstractions/ISigningConfigurations.cs` - ba484a1
- refactor(src/Application/Authentication): remover validação JWT de refresh criptografado `src/Application/Authentication/SigningConfigurations.cs` - c38e2cd
- fix(src/Application/Implementations): validar refresh pela sessão persistida `src/Application/Implementations/AcessoBusinessImpl.cs` - 3165345
- test(xUnit.Test/Application/Implementations): cobrir hash e expiração do refresh `xUnit.Test/Application/Implementations/AcessoBusinessImplTest.cs` - a39c92d
- chore(xUnit.Test): importar value objects globalmente `xUnit.Test/Usings.cs` - 74e14f6
- test(.backlog/features): feature 11 corrigir controle do refresh token e inicializacao da sessao sem novo login `.backlog/features/feature-11-corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login.md` - 94b5d43
- fix(.devcontainer): dockerfile `.devcontainer/Dockerfile` - e647327
- fix(.devcontainer): devcontainer `.devcontainer/devcontainer.json` - 3f7b8b3
- fix(.devcontainer): docker compose `.devcontainer/docker-compose.yml` - f1831bf
- fix(.devcontainer/setup): start `.devcontainer/setup/start.sh` - df976de
- fix(.devcontainer/tools): tool install `.devcontainer/tools/tool-install.sh` - 9d70bae
- chore(.devcontainer/tools): tool playwright `.devcontainer/tools/tool-playwright.sh` - 529368d
- security(.docker/config): appsettings.development `.docker/config/appsettings.Development.json` - 868581a
- security(.docker/config): appsettings `.docker/config/appsettings.json` - d1d5f25
- test(AppFrontend): angular `AppFrontend/angular.json` - c80e824
- refactor(AppFrontend/e2e/integration/categorias): categorias.spec `AppFrontend/e2e/integration/categorias.spec.ts`, `AppFrontend/e2e/integration/categorias/categorias.spec.ts` - 4fea9c1
- refactor(AppFrontend/e2e/integration/despesas): despesas.spec `AppFrontend/e2e/integration/despesas.spec.ts`, `AppFrontend/e2e/integration/despesas/despesas.spec.ts` - e86b3ac
- refactor(AppFrontend/e2e/integration/frontend): frontend.spec `AppFrontend/e2e/integration/frontend.spec.ts`, `AppFrontend/e2e/integration/frontend/frontend.spec.ts` - 2f27169
- refactor(AppFrontend/e2e/integration/lancamentos): lancamentos.spec `AppFrontend/e2e/integration/lancamentos.spec.ts`, `AppFrontend/e2e/integration/lancamentos/lancamentos.spec.ts` - 4ed9cdc
- refactor(AppFrontend/e2e/integration/receitas): receitas.spec `AppFrontend/e2e/integration/receitas.spec.ts`, `AppFrontend/e2e/integration/receitas/receitas.spec.ts` - 9711608
- refactor(AppFrontend/e2e/mocked/authentication): authentication.spec `AppFrontend/e2e/mock/authentication.spec.ts`, `AppFrontend/e2e/mocked/authentication/authentication.spec.ts` - 1e86fdf
- refactor(AppFrontend/e2e/mocked/categorias): categorias.spec `AppFrontend/e2e/mock/categorias.spec.ts`, `AppFrontend/e2e/mocked/categorias/categorias.spec.ts` - 27699f1
- refactor(AppFrontend/e2e/mocked/dashboard): financial data loading.spec `AppFrontend/e2e/mock/financial-data-loading.spec.ts`, `AppFrontend/e2e/mocked/dashboard/financial-data-loading.spec.ts` - 842cf78
- refactor(AppFrontend/e2e/mocked/despesas): despesas.spec `AppFrontend/e2e/mock/despesas.spec.ts`, `AppFrontend/e2e/mocked/despesas/despesas.spec.ts` - 5b3cf32
- refactor(AppFrontend/e2e/mocked/lancamentos): lancamentos.spec `AppFrontend/e2e/mock/lancamentos.spec.ts`, `AppFrontend/e2e/mocked/lancamentos/lancamentos.spec.ts` - 0551de6
- refactor(AppFrontend/e2e/mocked/layout): layout.spec `AppFrontend/e2e/mock/layout.spec.ts`, `AppFrontend/e2e/mocked/layout/layout.spec.ts` - 1b54f31
- refactor(AppFrontend/e2e/mocked/receitas): receitas.spec `AppFrontend/e2e/mock/receitas.spec.ts`, `AppFrontend/e2e/mocked/receitas/receitas.spec.ts` - 8c0c225
- feat(AppFrontend): karma.conf `AppFrontend/karma.conf.cjs` - d6e53f9
- test(AppFrontend): package `AppFrontend/package.json` - 5031c73
- test(AppFrontend): playwright.config `AppFrontend/playwright.config.ts` - b4f26dc
- test(AppFrontend/src/app/core/layout): layout.component.spec `AppFrontend/src/app/core/layout/layout.component.spec.ts` - e080392
- test(AppFrontend/src/app/core/ui/data-table): data table.component.spec `AppFrontend/src/app/core/ui/data-table/data-table.component.spec.ts` - a395779
- test(AppFrontend/src/app/core/ui/modal-form): modal.form.component.spec `AppFrontend/src/app/core/ui/modal-form/modal.form.component.spec.ts` - 93a26b2
- fix(AppFrontend/src/app/core/ui/theme): theme.service.spec `AppFrontend/src/app/core/ui/theme/theme.service.spec.ts` - f22fbdf
- refactor(AppFrontend/src/app/core/ui/theme): theme.service `AppFrontend/src/app/core/ui/theme/theme.service.ts` - f7d70d5
- fix(AppFrontend/src/app/pages/acesso): acesso.component.spec `AppFrontend/src/app/pages/acesso/acesso.component.spec.ts` - 62cee21
- feat(AppFrontend/src/app/pages/categorias/categorias-form): categorias.form.component.spec `AppFrontend/src/app/pages/categorias/categorias-form/categorias.form.component.spec.ts` - b9d5458
- feat(AppFrontend/src/app/pages/categorias): categorias.component.spec `AppFrontend/src/app/pages/categorias/categorias.component.spec.ts` - fa044e1
- fix(AppFrontend/src/app/pages/configuracoes/change-avatar): change avatar.component.spec `AppFrontend/src/app/pages/configuracoes/change-avatar/change-avatar.component.spec.ts` - fc77619
- fix(AppFrontend/src/app/pages/configuracoes/change-password): change password.component.spec `AppFrontend/src/app/pages/configuracoes/change-password/change-password.component.spec.ts` - 00ecc27
- fix(AppFrontend/src/app/pages/dashboard): dashboard.component.spec `AppFrontend/src/app/pages/dashboard/dashboard.component.spec.ts` - b6c5b85
- fix(AppFrontend/src/app/pages/despesas/despesas-form): despesas.form.component.spec `AppFrontend/src/app/pages/despesas/despesas-form/despesas.form.component.spec.ts` - 74ca4c2
- feat(AppFrontend/src/app/pages/despesas): despesas.component.spec `AppFrontend/src/app/pages/despesas/despesas.component.spec.ts` - 234f7b0
- feat(AppFrontend/src/app/pages/lancamentos): lancamentos.component.spec `AppFrontend/src/app/pages/lancamentos/lancamentos.component.spec.ts` - aacca8d
- test(AppFrontend/src/app/pages/login): login.component.spec `AppFrontend/src/app/pages/login/login.component.spec.ts` - 4c38eef
- fix(AppFrontend/src/app/pages/perfil): perfil.component.spec `AppFrontend/src/app/pages/perfil/perfil.component.spec.ts` - deb336b
- fix(AppFrontend/src/app/pages/receitas/receitas-form): receitas.form.component.spec `AppFrontend/src/app/pages/receitas/receitas-form/receitas.form.component.spec.ts` - c37a405
- feat(AppFrontend/src/app/pages/receitas): receitas.component.spec `AppFrontend/src/app/pages/receitas/receitas.component.spec.ts` - 50e5763
- test(AppFrontend/src/app/services/acesso): acesso.service.spec `AppFrontend/src/app/services/acesso/acesso.service.spec.ts` - 1c00e65
- security(AppFrontend/src/app/services/acesso): acesso.service `AppFrontend/src/app/services/acesso/acesso.service.ts` - 6388b70
- test(AppFrontend/src/app/services/auth): auth.abstract.service.spec `AppFrontend/src/app/services/auth/auth.abstract.service.spec.ts` - 0df1cad
- fix(AppFrontend/src/app/services/auth): auth.abstract.service `AppFrontend/src/app/services/auth/auth.abstract.service.ts` - e00989e
- test(AppFrontend/src/app/services/auth/token): token.storage.service.spec `AppFrontend/src/app/services/auth/token/token.storage.service.spec.ts` - 13622e5
- test(AppFrontend/src/app/services/auth/token): token.storage.service `AppFrontend/src/app/services/auth/token/token.storage.service.ts` - 1d103fb
- fix(AppFrontend/src/app/services/categorias): categoria.service.spec `AppFrontend/src/app/services/categorias/categoria.service.spec.ts` - 3e729dc
- fix(AppFrontend/src/app/services/categorias): categoria.service `AppFrontend/src/app/services/categorias/categoria.service.ts` - 98f799e
- fix(AppFrontend/src/app/services/dashboard): dashboard.service.spec `AppFrontend/src/app/services/dashboard/dashboard.service.spec.ts` - 33911c0
- fix(AppFrontend/src/app/services/despesas): despesa.service.spec `AppFrontend/src/app/services/despesas/despesa.service.spec.ts` - d005b32
- fix(AppFrontend/src/app/services/despesas): despesa.service `AppFrontend/src/app/services/despesas/despesa.service.ts` - 91225ae
- test(AppFrontend/src/app/services/imagem-perfil): imagem.perfil.service.spec `AppFrontend/src/app/services/imagem-perfil/imagem.perfil.service.spec.ts` - eab417b
- fix(AppFrontend/src/app/services/lancamentos): lancamento.service.spec `AppFrontend/src/app/services/lancamentos/lancamento.service.spec.ts` - 0ee3149
- fix(AppFrontend/src/app/services/receitas): receita.service.spec `AppFrontend/src/app/services/receitas/receita.service.spec.ts` - ea57c10
- fix(AppFrontend/src/app/services/saldo): saldo.service.spec `AppFrontend/src/app/services/saldo/saldo.service.spec.ts` - d7d9659
- fix(AppFrontend/src/app/services/usuarios): usuario.service.spec `AppFrontend/src/app/services/usuarios/usuario.service.spec.ts` - 62674f0
- fix(AppFrontend/src/app/services/usuarios): usuario.service `AppFrontend/src/app/services/usuarios/usuario.service.ts` - 091e8a9
- test(AppFrontend/src/app/shared/interceptors): http.interceptor.service.spec `AppFrontend/src/app/shared/interceptors/http.interceptor.service.spec.ts` - 100f2e5
- security(AppFrontend/src/app/shared/interceptors): http.interceptor.service `AppFrontend/src/app/shared/interceptors/http.interceptor.service.ts` - c63b487
- test(AppFrontend/src/app/shared/menu-service): menu.service.spec `AppFrontend/src/app/shared/menu-service/menu.service.spec.ts` - 96e2863
- test(AppFrontend/src/provider): auth.guard.spec `AppFrontend/src/provider/auth.guard.spec.ts` - a592f7e
- fix(AppHost/Resources/Frontends): frontendresourceconfigurator `AppHost/Resources/Frontends/FrontendResourceConfigurator.cs` - 483407d
- fix(AppHost/Resources/Groups): resourcegroups `AppHost/Resources/Groups/ResourceGroups.cs` - c486190
- security(AppHost/Resources/Servers): serverresourceconfigurator `AppHost/Resources/Servers/ServerResourceConfigurator.cs` - 80c5431
- feat(AppServer/CommonDependenceInject): autorizationdependenceinject `AppServer/CommonDependenceInject/AutorizationDependenceInject.cs` - 6416e84
- feat(AppServer/Controllers): acessocontroller `AppServer/Controllers/AcessoController.cs` - cd03522
- fix(AppServer/Controllers): imagemperfilusuariocontroller `AppServer/Controllers/ImagemPerfilUsuarioController.cs` - 38a6a54
- security(AppServer): appsettings.development `AppServer/appsettings.Development.json` - a0ecfaf
- security(AppServer): appsettings `AppServer/appsettings.json` - 8398eab
- fix(migrations/MsSqlServer/Migrations): registercontextmodelsnapshot `migrations/MsSqlServer/Migrations/RegisterContextModelSnapshot.cs` - 9164a29
- security(src/Application/Abstractions): iacessobusiness `src/Application/Abstractions/IAcessoBusiness.cs` - 4485b7a
- security(src/Application/Authentication/Abstractions): isigningconfigurations `src/Application/Authentication/Abstractions/ISigningConfigurations.cs` - 8eb05c1
- security(src/Application/Authentication/Configuration): tokenoptions `src/Application/Authentication/Configuration/TokenOptions.cs` - 88a9518
- test(src/Application/Authentication): signingconfigurations `src/Application/Authentication/SigningConfigurations.cs` - dde36a3
- feat(src/Application/Implementations): acessobusinessimpl `src/Application/Implementations/AcessoBusinessImpl.cs` - 179dce9
- fix(src/Repository.Mapping/Mapping): acessomap `src/Repository.Mapping/Mapping/AcessoMap.cs` - 262b138
- feat(src/Repository.Mapping/Mapping): lancamentomap `src/Repository.Mapping/Mapping/LancamentoMap.cs` - c942e2a
- feat(src/Repository.Mapping/Mapping): refreshtokensessionmap `src/Repository.Mapping/Mapping/RefreshTokenSessionMap.cs` - d53d9e3
- fix(src/Repository/Persistency/Implementations): lancamentorepositorioimpl `src/Repository/Persistency/Implementations/LancamentoRepositorioImpl.cs` - 4b47adc
- feat(xUnit.Test/Api/Controllers): acessocontrollertest `xUnit.Test/Api/Controllers/AcessoControllerTest.cs` - b32574d
- security(xUnit.Test/Api/Controllers): categoriacontrollertest `xUnit.Test/Api/Controllers/CategoriaControllerTest.cs` - 91ca17f
- feat(xUnit.Test/Api/Controllers): despesacontrollertest `xUnit.Test/Api/Controllers/DespesaControllerTest.cs` - a4e6dcf
- feat(xUnit.Test/Api/Controllers): receitacontrollertest `xUnit.Test/Api/Controllers/ReceitaControllerTest.cs` - 802e031
- fix(xUnit.Test/Api/Controllers): saldocontrollertest `xUnit.Test/Api/Controllers/SaldoControllerTest.cs` - 1b3d81c
- feat(xUnit.Test/Api/Controllers): usuariocontrollertest `xUnit.Test/Api/Controllers/UsuarioControllerTest.cs` - f08e880
- fix(xUnit.Test/AppServer): persistenceconfigurationtests `xUnit.Test/AppServer/PersistenceConfigurationTests.cs` - f88f920
- security(xUnit.Test/Application/Authentication): signingconfigurationstest `xUnit.Test/Application/Authentication/SigningConfigurationsTest.cs` - 4d4a3b9
- security(xUnit.Test/Application/Authentication): tokenoptionsbindingtests `xUnit.Test/Application/Authentication/TokenOptionsBindingTests.cs` - aa92f4f
- fix(xUnit.Test/Application/Generic): genericbusinesstest `xUnit.Test/Application/Generic/GenericBusinessTest.cs` - 9ef7963
- test(xUnit.Test/Application/Implementations): acessobusinessimpltest `xUnit.Test/Application/Implementations/AcessoBusinessImplTest.cs` - 3a97ada
- feat(xUnit.Test/Application/Implementations): usuariobusinessimpltest `xUnit.Test/Application/Implementations/UsuarioBusinessImplTest.cs` - 352cee8
- feat(xUnit.Test/CommonDependenceInject): autorizationinjectdependencetest `xUnit.Test/CommonDependenceInject/AutorizationInjectDependenceTest.cs` - 505c14f
- fix(xUnit.Test/Integrations/AppHost): apphostconnectionstringsintegrationtests `xUnit.Test/Integrations/AppHost/AppHostConnectionStringsIntegrationTests.cs` - a079fe3
- fix(xUnit.Test/Repository/Mapping): lancamentomaptest `xUnit.Test/Repository/Mapping/LancamentoMapTest.cs` - 7cbe4b1
- test(xUnit.Test/Repository/Persistency/Implementations): acessorepositorioimpltest `xUnit.Test/Repository/Persistency/Implementations/AcessoRepositorioImplTest.cs` - 84b82d6
- fix(xUnit.Test/Repository/Persistency/Implementations): categoriarepositorioimpltest `xUnit.Test/Repository/Persistency/Implementations/CategoriaRepositorioImplTest.cs` - 7756755
- feat(xUnit.Test/Repository/Persistency/Implementations): despesarepositorioimpltest `xUnit.Test/Repository/Persistency/Implementations/DespesaRepositorioImplTest.cs` - 2bdf0c1
- fix(xUnit.Test/Repository/Persistency/Implementations/Fixtures): acessorepositoriofixture `xUnit.Test/Repository/Persistency/Implementations/Fixtures/AcessoRepositorioFixture.cs` - 2db1eba
- fix(xUnit.Test/Repository/Persistency/Implementations/Fixtures): despesafixture `xUnit.Test/Repository/Persistency/Implementations/Fixtures/DespesaFixture.cs` - 04306e1
- test(xUnit.Test/Repository/Persistency/Implementations/Fixtures): saldorepositoriofixture `xUnit.Test/Repository/Persistency/Implementations/Fixtures/SaldoRepositorioFixture.cs` - dc1e4da
- feat(xUnit.Test/Repository/Persistency/Implementations): saldorepositorioimpltest `xUnit.Test/Repository/Persistency/Implementations/SaldoRepositorioImplTest.cs` - f5ea82f
- feat(xUnit.Test/Repository/Persistency/Implementations): usuariorepositorioimpltest `xUnit.Test/Repository/Persistency/Implementations/UsuarioRepositorioImplTest.cs` - 0549f96
- security(xUnit.Test): usings `xUnit.Test/Usings.cs` - 12d0c3f
- test(.devcontainer/setup): setup playwright `.devcontainer/setup/setup-playwright.sh` - 8d045be
- test(AppFrontend/e2e/integration/authentication): refresh token.spec `AppFrontend/e2e/integration/authentication/refresh-token.spec.ts` - 13b7f6e
- feat(AppFrontend): karma.auth.conf `AppFrontend/karma.auth.conf.cjs` - d898c3d
- test(AppFrontend): tsconfig.auth.spec `AppFrontend/tsconfig.auth.spec.json` - 3f4dbf4
- security(src/Application/Authentication): signedtoken `src/Application/Authentication/SignedToken.cs` - ebcd2ec
- feat(src/Application/Dtos/Core): refreshtokenrequestdto `src/Application/Dtos/Core/RefreshTokenRequestDto.cs` - df2319a
- test(src/Repository.Mapping/Abstractions): utcdatetimeconverters `src/Repository.Mapping/Abstractions/UtcDateTimeConverters.cs` - 4d60f0a
- test(xUnit.Test/Repository/Mapping): utcdatetimeconverterstests `xUnit.Test/Repository/Mapping/UtcDateTimeConvertersTests.cs` - 4d30be2

## 📝 Submodules Committs

- fix(raiz): bootstrap ai full `bootstrap-ai-full.sh` - [6cfccbf](https://github.com/HONEY-TI/.ai/commit/6cfccbf53200b651c9c681a12f636b9af5e3175f)
- fix(context): project `context/project.md` - [80f7878](https://github.com/HONEY-TI/.ai/commit/80f78784c96ef7068f7d1bf1eb08ec4b7df2e6cc)
- fix(skills/auto-pr-commit): skill `skills/auto-pr-commit/SKILL.md` - [7539af3](https://github.com/HONEY-TI/.ai/commit/7539af3cb37495e1a34527894ddb224ba662ab66)
- test(raiz): system `system.md` - [dd4ced6](https://github.com/HONEY-TI/.ai/commit/dd4ced6e88c514eda45b002295092d846eb70a0c)
- feat(agents): analyst `agents/analyst.md` - [60db844](https://github.com/HONEY-TI/.ai/commit/60db8444f21a3f4d8ba17aed45c05ef4550dac2c)
- feat(agents): backend dev `agents/backend-dev.md` - [637675c](https://github.com/HONEY-TI/.ai/commit/637675cc178b310c9475d6aebcbd93e0953d699a)
- test(agents): code review `agents/code-review.md` - [bbb6f36](https://github.com/HONEY-TI/.ai/commit/bbb6f3690a1678cfd93c18cb3d5e16fd3169154f)
- fix(agents): frontend dev `agents/frontend-dev.md` - [a50d74a](https://github.com/HONEY-TI/.ai/commit/a50d74a41b3a420249951f6b9a2240ed8770567c)
- test(agents): tester `agents/tester.md` - [6041c9c](https://github.com/HONEY-TI/.ai/commit/6041c9c2e7d1c4da6b5e680002b34089e637828b)
- test(raiz): bootstrap ai full.sh `bootstrap-ai-full.sh.bak` - [58c1646](https://github.com/HONEY-TI/.ai/commit/58c1646c6851c87a588d734b2cb41a4ff731a1f2)
- feat(config): cluade `config/cluade.yaml` - [bc08285](https://github.com/HONEY-TI/.ai/commit/bc08285cf552afe18114ed8192ecfea4f1d690ed)
- test(raiz): install backlog skill `install-backlog-skill.sh` - [b234034](https://github.com/HONEY-TI/.ai/commit/b23403487929acd61fea5e1d232e50ac91413be6)
- test(skills/auto-pr-commit): skill.md `skills/auto-pr-commit/SKILL.md.bak` - [d520ee8](https://github.com/HONEY-TI/.ai/commit/d520ee88f4ae90a017f4cddaf89ffbe3358105d6)
- test(skills/backlog-feature): skill `skills/backlog-feature/SKILL.md` - [6c54956](https://github.com/HONEY-TI/.ai/commit/6c54956a17ca4be9b4a767176bd34fb58a6829b6)
- feat(skills/backlog-feature/scripts): resolve feature `skills/backlog-feature/scripts/resolve-feature.sh` - [04623a2](https://github.com/HONEY-TI/.ai/commit/04623a2cab2f71ac778dafbb889ae2cd7042114e)
- test(skills/backlog-feature/scripts): validate `skills/backlog-feature/scripts/validate.sh` - [e4c2041](https://github.com/HONEY-TI/.ai/commit/e4c2041ca9ac3887b2e34d038164817e9d056209)
- test(skills/new-feature): skill `skills/new-feature/SKILL.md` - [866b716](https://github.com/HONEY-TI/.ai/commit/866b716884c4ab8b50ceeaae8d9e6759cc9f3188)
- feat(skills/new-feature): new feature `skills/new-feature/new-feature.sh` - [6427e7a](https://github.com/HONEY-TI/.ai/commit/6427e7aaf4521b42b1f3a3b032eb24fecfb00579)

---

## Validação de cobertura do AppFrontend

- Comando: `cd AppFrontend && npm test`
- Resultado sem exclusões: 252 testes passaram; linhas 81,73% (1.092/1.336), statements 81,33% (1.142/1.404), branches 62,78% (248/395) e funções 76,87% (369/480).
- `dotnet test xUnit.Test/xUnit.Test.csproj`: 426 testes passaram; 0 falhas e 0 ignorados.
- Também passaram `npm --prefix AppFrontend run build` e `dotnet build prj-gestao-financeira-integrada.slnx`.
- Após reativar os 22 testes xUnit, `bash .ai/skills/backlog-feature/scripts/validate.sh` passou no build .NET, nos 426 testes xUnit (sem ignorados) e no build Angular. A etapa de testes Angular encerrou com código 1 antes de gerar novo relatório; a execução Angular anterior havia passado com 252 testes e a cobertura sem exclusões informada acima.

---

## Complemento: E2E com banco real em Development

### Causa raiz

O Playwright aguardava a porta fixa 4201, enquanto o Aspire atribuía uma porta dinâmica ao frontend. As durações de teste não eram aplicadas ao AppServer e o AppHost não verificava a prontidão por `/alive`. No logout, a revogação dependia do access token e do `sid`, deixando de funcionar se o token local estivesse ausente.

### Alterações

- No modo E2E, o Aspire publica o frontend em 4201; fora do E2E, mantém a configuração de endpoint existente.
- AppServer expõe `/alive` como health check do recurso; o frontend espera o AppServer, cuja inicialização só termina depois da conexão e preparação do banco.
- AppHost aplica ao AppServer as durações reduzidas do access token e refresh token somente no modo E2E.
- O refresh token do cookie é enviado no logout; o backend revoga a sessão correspondente mesmo se o access token não existir. Chamadas antigas com bearer continuam revogando pelo `sid`.
- Playwright inicia o AppHost em `Development` usando `dotnet run --no-restore`, com o Aspire controlando AppServer e frontend.
- O cenário registra e autentica uma conta pela interface, rotaciona o refresh token e confirma uma segunda renovação após a expiração original usando o SQL Server.
- No E2E, AppGestao é omitido e o Angular usa um worker para reduzir o consumo de memória sem remover AppServer, frontend ou SQL Server do fluxo.

### Critérios de aceite (evidência)

- [x] AppHost inicia em `Development`; AppServer usa SQL Server e o frontend só inicia após a API ficar pronta pelo health check `/alive`.
- [x] Registro e login retornam sucesso após a gravação/leitura da conta no banco.
- [x] A segunda renovação, após o vencimento original, retorna sucesso usando a sessão persistida.

### Validação (resultado real)

- `cd AppHost && RUNNING_IN_DEVCONTAINER=true DOTNET_ENVIRONMENT=Development ASPNETCORE_ENVIRONMENT=Development E2E=true dotnet run --no-restore`: AppHost iniciou; AppServer respondeu `Healthy` em `/alive` e `/health`, e o frontend respondeu em `/register`.
- Antes da alteração do logout, `PLAYWRIGHT_BROWSERS_PATH=/tmp/playwright-browsers npm run e2e:auth-refresh` passou com 1 teste, access `20s` e refresh `25s`; confirmou registro/login e renovação após a expiração original.
- `dotnet build AppServer/AppServer.csproj --no-restore -m:1 /p:UseSharedCompilation=false`: build passou com as alterações atuais de backend.
- Testes direcionados de revogação e usuário inativo: 4 passaram, 0 falhas.
- Com os tempos atuais access `60s` e refresh `90s`, o build do AppHost passou, mas a execução integrada não disponibilizou `/alive` nem o frontend; foi interrompida após 240s com o container próximo do limite de 6 GiB. Nenhum resultado E2E foi obtido para a nova verificação de logout.
- `bash .ai/skills/backlog-feature/scripts/validate.sh`: build da solução .NET e build Angular passaram; xUnit teve 424 aprovados e 2 falhas. A etapa Angular foi encerrada durante a geração dos bundles sob pressão de memória.
- Reexecução dos testes Angular com Chromium em cache temporário e `NG_BUILD_MAX_WORKERS=1`: 252 testes passaram.

### Pendências

- Investigar as falhas xUnit `UsuarioRepositorioImplTest.Update_Should_Update_Item_And_SaveChanges` e `UtcDateTimeConvertersTests.RefreshTokenSessionMap_UsesUtcConvertersWithoutDatabaseLocalDefaults`.
- Reexecutar o E2E com os tempos `60s/90s` e validar a revogação final quando houver memória suficiente.

## Regressão reportada: renovação ao expirar o access token

### Causa raiz identificada

O `TokenStorageService` reconhecia o cookie atual `_gi_refresh_token` e o legado
`@refresh-token`, mas não lia o nome anterior `refresh-token`, embora já o
removesse ao limpar a sessão. Sessões ainda persistidas com esse nome eram
tratadas como sem refresh token. O teste E2E também substituía artificialmente
o access token por um JWT vencido, em vez de aguardar a expiração emitida pelo
servidor.

### Alterações

- Adicionada a leitura do cookie legado `refresh-token`.
- E2E atualizado para aguardar o vencimento real do access token e, depois, do
  token renovado antes de solicitar a próxima restauração.

### Validação (resultado real)

- `git diff --check` passou para os arquivos alterados.
- `PLAYWRIGHT_BROWSERS_PATH=/tmp/playwright-browsers NG_BUILD_MAX_WORKERS=1 npm --prefix AppFrontend run e2e:auth-refresh`
  compilou o AppHost, mas o Playwright expirou após 180 segundos aguardando
  `http://127.0.0.1:4201`; o teste de navegador não começou. Em uma execução
  diagnóstica com AppHost em E2E e SQL Server alcançável por TCP, o AppServer
  não respondeu em `/alive` após mais de dois minutos de inicialização e o
  frontend não iniciou. Os processos dessa tentativa foram encerrados.
- `NG_BUILD_MAX_WORKERS=1 npm --prefix AppFrontend run test:auth-coverage`:
  36 testes passaram, 0 falhas.

### Pendências

- Reexecutar o E2E integrado após resolver a inicialização do AppServer com
  SQL Server; a renovação após a expiração real ainda não tem resultado
  funcional verificado.
