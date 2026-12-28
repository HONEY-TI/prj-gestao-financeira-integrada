---
name: ajuste-ambiente-angular
type: feature
pr: 4
title: "PR(#4)-Ajuste Ambiente Angular"
branch: feature/ajuste-ambiente-angular
base: develop
extends: feature-04-ajuste-ambiente-angular
status: merged
---

## 📋 Descrição

Implementação da **Ajuste Ambiente Angular** via feature branch `feature/ajuste-ambiente-angular`, com commits atômicos por arquivo.

Feature relacionada: `.backlog/features/feature-04-ajuste-ambiente-angular.md`

---

## 📊 Estatísticas

| Métrica               | Valor                             |
| --------------------- | --------------------------------- |
| 🌿 Branch de origem   | `feature/ajuste-ambiente-angular` |
| 🎯 Branch de destino  | `develop`                         |
| 📝 Total de commits   | 230                               |
| 📁 Arquivos alterados | 156                               |
| ➕ Linhas adicionadas | 3182                              |
| ➖ Linhas removidas   | 2166                              |

## 📦 Repositórios/branches atualizados

- **[Repositório principal](https://github.com/HONEY-TI/prj-gestao-financeira-integrada)** — branch [`feature/ajuste-ambiente-angular`](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/tree/feature/ajuste-ambiente-angular)
  - Commits: 230
  - Arquivos alterados: 156 — ambiente, AppServer, frontend Angular, IDs GUID, testes mockados e testes de integração.

## Checklist

- [x] Commits separados por arquivo
- [x] Referência da PR incluída nos commits de conteúdo
- [x] Alterações revisadas e enviadas para a branch
- [x] Testes mockados e de integração separados em diretórios próprios
- [x] Datas de lançamentos exibidas sem horário
- [ ] Revisão funcional
- [ ] Validação em ambiente Linux/jail

## 📝 Commits

Os commits desta atualização foram publicados atomicamente por arquivo, com referência à PR #4.
Os principais grupos documentados são:

- `test(AppFrontend/e2e/mock)`: testes com API simulada separados em `e2e/mock/`.
- `test(AppFrontend/e2e/integration)`: testes contra backend real separados em `e2e/integration/`.
- `refactor(AppFrontend/src/app/core/ui/data-table)`: preservação de GUIDs e rastreamento estável das linhas.
- `fix(AppFrontend/src/app/pages/lancamentos)`: formatação da data para `dd/MM/yyyy`.
- `fix(AppFrontend/src/app/model)`: IDs compatíveis com GUIDs e valores numéricos legados.

- `fix(.devcontainer): devcontainer` `.devcontainer/devcontainer.json` - 4fa0c8e
- `fix(AppFrontend/.vscode): settings` `AppFrontend/.vscode/settings.json` - 98c0743
- `fix(AppFrontend): angular` `AppFrontend/angular.json` - bbeef36
- `fix(AppFrontend): eslint.config` `AppFrontend/eslint.config.js` - 51e0dea
- `fix(AppFrontend): package lock` `AppFrontend/package-lock.json` - b3f71c2
- `fix(AppFrontend): package` `AppFrontend/package.json` - afb032c
- `fix(AppFrontend/src/app): app.component` `AppFrontend/src/app/app.component.ts` - b7c0c7d
- `feat(AppFrontend/src/app/core/footer): footer.component` `AppFrontend/src/app/core/footer/footer.component.ts` - 93e3c7a
- `fix(AppFrontend/src/app/core/layout): layout.component` `AppFrontend/src/app/core/layout/layout.component.html` - 2dd2e99
- `feat(AppFrontend/src/app/core/privacy): privacy.component` `AppFrontend/src/app/core/privacy/privacy.component.ts` - bc8258a
- `fix(AppFrontend/src/app/core/ui/barra-ferramenta): barra ferramenta.component` `AppFrontend/src/app/core/ui/barra-ferramenta/barra-ferramenta.html` - 6c9f96d
- `fix(AppFrontend/src/app/core/ui/data-table): data table.component.spec` `AppFrontend/src/app/core/ui/data-table/data-table.component.spec.ts` - c41cbd6
- `fix(AppFrontend/src/app/core/ui/modal-confirm): modal.confirm.component` `AppFrontend/src/app/core/ui/modal-confirm/modal.confirm.component.ts` - e363900
- `fix(AppFrontend/src/app/core/ui/modal-form): modal.form.component.spec` `AppFrontend/src/app/core/ui/modal-form/modal.form.component.spec.ts` - 7029724
- `fix(AppFrontend/src/app/pages/acesso): acesso.component` `AppFrontend/src/app/pages/acesso/acesso.component.html` - 29b4efb
- `fix(AppFrontend/src/app/pages/acesso): acesso.component` `AppFrontend/src/app/pages/acesso/acesso.component.scss` - 1848c81
- `test(AppFrontend/src/app/pages/acesso): acesso.component.spec` `AppFrontend/src/app/pages/acesso/acesso.component.spec.ts` - 58dda6f
- `test(AppFrontend/src/app/pages/acesso): acesso.component` `AppFrontend/src/app/pages/acesso/acesso.component.ts` - 53d8b20
- `fix(AppFrontend/src/app/pages/categorias/categorias-form): categorias.form.component` `AppFrontend/src/app/pages/categorias/categorias-form/categorias.form.component.ts` - 76b467b
- `test(AppFrontend/src/app/pages/categorias): categorias.component.spec` `AppFrontend/src/app/pages/categorias/categorias.component.spec.ts` - 0a1fcb9
- `fix(AppFrontend/src/app/pages/configuracoes/change-password): change password.component.spec` `AppFrontend/src/app/pages/configuracoes/change-password/change-password.component.spec.ts` - 4f9f603
- `fix(AppFrontend/src/app/pages/dashboard): dashboard.component.spec` `AppFrontend/src/app/pages/dashboard/dashboard.component.spec.ts` - a229238
- `feat(AppFrontend/src/app/pages/dashboard): dashboard.component` `AppFrontend/src/app/pages/dashboard/dashboard.component.ts` - e8323f9
- `fix(AppFrontend/src/app/pages/despesas/despesas-form): despesas.form.component.spec` `AppFrontend/src/app/pages/despesas/despesas-form/despesas.form.component.spec.ts` - c4d527c
- `feat(AppFrontend/src/app/pages/despesas/despesas-form): despesas.form.component` `AppFrontend/src/app/pages/despesas/despesas-form/despesas.form.component.ts` - f27656b
- `fix(AppFrontend/src/app/pages/despesas): despesas.component.spec` `AppFrontend/src/app/pages/despesas/despesas.component.spec.ts` - e2acd98
- `fix(AppFrontend/src/app/pages/lancamentos): lancamentos.component.spec` `AppFrontend/src/app/pages/lancamentos/lancamentos.component.spec.ts` - 1410281
- `fix(AppFrontend/src/app/pages/perfil): perfil.component.spec` `AppFrontend/src/app/pages/perfil/perfil.component.spec.ts` - 094d961
- `fix(AppFrontend/src/app/pages/receitas/receitas-form): receitas.form.component.spec` `AppFrontend/src/app/pages/receitas/receitas-form/receitas.form.component.spec.ts` - 2c7e08e
- `feat(AppFrontend/src/app/pages/receitas/receitas-form): receitas.form.component` `AppFrontend/src/app/pages/receitas/receitas-form/receitas.form.component.ts` - 55b7db3
- `fix(AppFrontend/src/app/pages/receitas): receitas.component.spec` `AppFrontend/src/app/pages/receitas/receitas.component.spec.ts` - 59f80fa
- `fix(AppFrontend/src/app/pages/validators): custom.validators` `AppFrontend/src/app/pages/validators/custom.validators.ts` - fac44a0
- `fix(AppFrontend/src/app/routes): app.routing.module.spec` `AppFrontend/src/app/routes/app.routing.module.spec.ts` - 907f6f8
- `fix(AppFrontend/src/provider): auth.guard` `AppFrontend/src/provider/auth.guard.ts` - b68e5e1
- `fix(AppHost): apphost` `AppHost/AppHost.cs` - bae60ec
- `fix(AppServer): appserver` `AppServer/AppServer.csproj` - 2ecd371
- `fix(AppServer/Properties): launchsettings` `AppServer/Properties/launchSettings.json` - 5458310
- `fix(AppServer/certificate): gencert` `AppServer/certificate/gencert.sh` - d99eb84
- `refactor(.devcontainer): devcontainer` `.devcontainer/devcontainer.json` - 9c6865c
- `fix(.devcontainer/setup): setup shell` `.devcontainer/setup/setup-shell.sh` - b327eab
- `fix(.docker): dockerfile` `.docker/Dockerfile` - 0dedba8
- `fix(.docker): dockerfile` `.docker/Dockerfile.dockerignore` - 9e7d32d
- `test(AppFrontend): appfrontend` `AppFrontend/AppFrontend.esproj` - fc7aaa1
- `fix(AppFrontend): obfuscate` `AppFrontend/obfuscate.ts` - 443849c
- `fix(AppFrontend): package lock` `AppFrontend/package-lock.json` - 53b7386
- `fix(AppFrontend): package` `AppFrontend/package.json` - 70a5c7d
- `fix(AppFrontend/src/app/core/layout): layout.component` `AppFrontend/src/app/core/layout/layout.component.html` - 35bbc55
- `fix(AppFrontend/src/app/core/layout): layout.component` `AppFrontend/src/app/core/layout/layout.component.scss` - e9370ff
- `fix(AppFrontend/src/app/pages/despesas): despesas.component.spec` `AppFrontend/src/app/pages/despesas/despesas.component.spec.ts` - c6378f5
- `fix(AppFrontend/src/app/pages/receitas): receitas.component.spec` `AppFrontend/src/app/pages/receitas/receitas.component.spec.ts` - 0953ec6
- `fix(AppHost): apphost` `AppHost/AppHost.cs` - 308d77b
- `fix(AppServer): appserver` `AppServer/AppServer.csproj` - 62fa1ee
- `feat(.backlog/pull-request): ajuste ambiente angular` `.backlog/pull-request/ajuste-ambiente-angular.md` - d598a84
- `docs(backlog): registrar feature do ajuste angular` `.backlog/features/feature-04-ajuste-ambiente-angular.md` - 9a063d9
- `docs(backlog): atualizar documentação da PR Angular` `.backlog/pull-request/ajuste-ambiente-angular.md` - 0da746c
- `configurações` `.docker/Dockerfile` - ec6ac37
- `fix(docker): ajustar usuário padrão do container` `.docker/Dockerfile` - 595292e
- `fix(docker): excluir artefatos wwwroot do contexto` `.docker/Dockerfile.dockerignore` - 85f797d
- `fix(config): ajustar configuração do AppServer no container` `.docker/config/appsettings.json` - f676a9d
- `fix(docker): alinhar portas e rede do compose` `.docker/docker-compose.yml` - ac4457c
- `fix(frontend): ajustar build do projeto Angular` `AppFrontend/AppFrontend.esproj` - 0ad0655
- `chore(frontend): remover script de obfuscação` `AppFrontend/obfuscate.ts` - 1df65a9
- `fix(frontend): sincronizar lockfile com dependências` `AppFrontend/package-lock.json` - 9cd5492
- `fix(frontend): remover etapa de obfuscação do build` `AppFrontend/package.json` - 36dc3f3
- `fix(layout): tornar navegação acessível` `AppFrontend/src/app/core/layout/layout.component.html` - 99d5b1f
- `refactor(layout): atualizar injeção de dependências` `AppFrontend/src/app/core/layout/layout.component.ts` - 04fe4bc
- `refactor(alert): tipar conteúdo do modal` `AppFrontend/src/app/core/ui/alert/alert.component.ts` - 4520d5a
- `refactor(chart): tipar dados e opções do gráfico` `AppFrontend/src/app/core/ui/bar-chart/bar-chart.component.ts` - 6ceab4d
- `refactor(barra-ferramenta): tipar callbacks da abstração` `AppFrontend/src/app/core/ui/barra-ferramenta/barra-ferramenta.abstract.ts` - 46b4e87
- `refactor(barra-ferramenta): tipar callbacks e injeções` `AppFrontend/src/app/core/ui/barra-ferramenta/barra-ferramenta.ts` - 27e33a5
- `test(saldo): corrigir uso de datas nas specs` `AppFrontend/src/app/core/ui/barra-ferramenta/saldo/saldo.component.spec.ts` - 5fdea96
- `refactor(saldo): atualizar injeção de dependências` `AppFrontend/src/app/core/ui/barra-ferramenta/saldo/saldo.component.ts` - 554da08
- `fix(tabela): aplicar controles acessíveis e fluxo nativo` `AppFrontend/src/app/core/ui/data-table/data-table.component.html` - 12444ae
- `style(tabela): ajustar layout da paginação` `AppFrontend/src/app/core/ui/data-table/data-table.component.scss` - 01bec0a
- `refactor(tabela): tipar linhas e callbacks` `AppFrontend/src/app/core/ui/data-table/data-table.component.ts` - 3dd67de
- `refactor(modal): tipar confirmação e injeção` `AppFrontend/src/app/core/ui/modal-confirm/modal.confirm.component.ts` - 73ab6fa
- `refactor(modal): tipar conteúdo e injeção` `AppFrontend/src/app/core/ui/modal-form/modal.form.component.ts` - 71e82ab
- `refactor(model): atualizar ILancamento` `AppFrontend/src/app/model/ILancamento.ts` - 70bf2a9
- `test(pages): atualizar acesso.component.spec` `AppFrontend/src/app/pages/acesso/acesso.component.spec.ts` - 1cb2f75
- `refactor(pages): atualizar acesso.component` `AppFrontend/src/app/pages/acesso/acesso.component.ts` - 4c36eac
- `test(pages): atualizar categorias.form.component.spec` `AppFrontend/src/app/pages/categorias/categorias-form/categorias.form.component.spec.ts` - dae42cc
- `refactor(pages): atualizar categorias.form.component` `AppFrontend/src/app/pages/categorias/categorias-form/categorias.form.component.ts` - feee62c
- `test(pages): atualizar categorias.component.spec` `AppFrontend/src/app/pages/categorias/categorias.component.spec.ts` - 8de0f13
- `refactor(pages): atualizar categorias.component` `AppFrontend/src/app/pages/categorias/categorias.component.ts` - 68e1f11
- `fix(pages): atualizar change avatar.component` `AppFrontend/src/app/pages/configuracoes/change-avatar/change-avatar.component.html` - 0a6384c
- `test(pages): atualizar change avatar.component.spec` `AppFrontend/src/app/pages/configuracoes/change-avatar/change-avatar.component.spec.ts` - f4e53c6
- `refactor(pages): atualizar change avatar.component` `AppFrontend/src/app/pages/configuracoes/change-avatar/change-avatar.component.ts` - a3c4797
- `refactor(pages): atualizar change password.component` `AppFrontend/src/app/pages/configuracoes/change-password/change-password.component.ts` - a55949b
- `fix(pages): atualizar configuracoes.component` `AppFrontend/src/app/pages/configuracoes/configuracoes.component.html` - 2f2de72
- `refactor(pages): atualizar configuracoes.component` `AppFrontend/src/app/pages/configuracoes/configuracoes.component.ts` - 05f0d91
- `refactor(pages): atualizar deleteDP.component` `AppFrontend/src/app/pages/configuracoes/delete-dados-pessoais/deleteDP.component.ts` - a2198db
- `test(pages): atualizar dashboard.component.spec` `AppFrontend/src/app/pages/dashboard/dashboard.component.spec.ts` - 976705c
- `refactor(pages): atualizar dashboard.component` `AppFrontend/src/app/pages/dashboard/dashboard.component.ts` - d94a621
- `fix(pages): atualizar despesas.form.component` `AppFrontend/src/app/pages/despesas/despesas-form/despesas.form.component.html` - 902e378
- `test(pages): atualizar despesas.form.component.spec` `AppFrontend/src/app/pages/despesas/despesas-form/despesas.form.component.spec.ts` - b9c7f04
- `refactor(pages): atualizar despesas.form.component` `AppFrontend/src/app/pages/despesas/despesas-form/despesas.form.component.ts` - 3c64349
- `test(pages): atualizar despesas.component.spec` `AppFrontend/src/app/pages/despesas/despesas.component.spec.ts` - 58a268e
- `refactor(pages): atualizar despesas.component` `AppFrontend/src/app/pages/despesas/despesas.component.ts` - 1b7c340
- `test(pages): atualizar lancamentos.component.spec` `AppFrontend/src/app/pages/lancamentos/lancamentos.component.spec.ts` - 5fda753
- `refactor(pages): atualizar lancamentos.component` `AppFrontend/src/app/pages/lancamentos/lancamentos.component.ts` - 67edc40
- `fix(pages): atualizar login.component` `AppFrontend/src/app/pages/login/login.component.html` - 79adfdb
- `test(pages): atualizar login.component.spec` `AppFrontend/src/app/pages/login/login.component.spec.ts` - ab90eba
- `refactor(pages): atualizar login.component` `AppFrontend/src/app/pages/login/login.component.ts` - 1364d49
- `test(pages): atualizar perfil.component.spec` `AppFrontend/src/app/pages/perfil/perfil.component.spec.ts` - 5fb329e
- `refactor(pages): atualizar perfil.component` `AppFrontend/src/app/pages/perfil/perfil.component.ts` - d143771
- `fix(pages): atualizar receitas.form.component` `AppFrontend/src/app/pages/receitas/receitas-form/receitas.form.component.html` - a15a909
- `refactor(pages): atualizar receitas.form.component` `AppFrontend/src/app/pages/receitas/receitas-form/receitas.form.component.ts` - a4d7540
- `test(pages): atualizar receitas.component.spec` `AppFrontend/src/app/pages/receitas/receitas.component.spec.ts` - fe70b36
- `refactor(pages): atualizar receitas.component` `AppFrontend/src/app/pages/receitas/receitas.component.ts` - fb0f88f
- `test(services): atualizar acesso.service.spec` `AppFrontend/src/app/services/acesso/acesso.service.spec.ts` - 0d7022d
- `refactor(services): atualizar acesso.service` `AppFrontend/src/app/services/acesso/acesso.service.ts` - 4f964a4
- `test(services): atualizar auth.abstract.service.spec` `AppFrontend/src/app/services/auth/auth.abstract.service.spec.ts` - 4b24d45
- `refactor(services): atualizar auth.abstract.service` `AppFrontend/src/app/services/auth/auth.abstract.service.ts` - 9b55777
- `refactor(services): atualizar auth.google.service` `AppFrontend/src/app/services/auth/auth.google.service.ts` - f33ab89
- `refactor(services): atualizar auth.service` `AppFrontend/src/app/services/auth/auth.service.ts` - 9ef5c59
- `test(services): atualizar categoria.service.spec` `AppFrontend/src/app/services/categorias/categoria.service.spec.ts` - da55099
- `refactor(services): atualizar categoria.service` `AppFrontend/src/app/services/categorias/categoria.service.ts` - 7581e02
- `refactor(services): atualizar dashboard.service` `AppFrontend/src/app/services/dashboard/dashboard.service.ts` - eafe89c
- `test(services): atualizar despesa.service.spec` `AppFrontend/src/app/services/despesas/despesa.service.spec.ts` - d7c2185
- `refactor(services): atualizar despesa.service` `AppFrontend/src/app/services/despesas/despesa.service.ts` - 394827c
- `test(services): atualizar imagem.perfil.service.spec` `AppFrontend/src/app/services/imagem-perfil/imagem.perfil.service.spec.ts` - 7644041
- `refactor(services): atualizar imagem.perfil.service` `AppFrontend/src/app/services/imagem-perfil/imagem.perfil.service.ts` - 9cf817d
- `test(services): atualizar lancamento.service.spec` `AppFrontend/src/app/services/lancamentos/lancamento.service.spec.ts` - 903e378
- `refactor(services): atualizar lancamento.service` `AppFrontend/src/app/services/lancamentos/lancamento.service.ts` - b91a915
- `test(services): atualizar receita.service.spec` `AppFrontend/src/app/services/receitas/receita.service.spec.ts` - 7705908
- `refactor(services): atualizar receita.service` `AppFrontend/src/app/services/receitas/receita.service.ts` - 8cab625
- `test(services): atualizar saldo.service.spec` `AppFrontend/src/app/services/saldo/saldo.service.spec.ts` - 350f0af
- `refactor(services): atualizar saldo.service` `AppFrontend/src/app/services/saldo/saldo.service.ts` - 2610874
- `test(services): atualizar usuario.service.spec` `AppFrontend/src/app/services/usuarios/usuario.service.spec.ts` - 8bf32fe
- `refactor(services): atualizar usuario.service` `AppFrontend/src/app/services/usuarios/usuario.service.ts` - 41becc3
- `refactor(shared): atualizar dev tools guard.service` `AppFrontend/src/app/shared/dev-tools-guard-service/dev-tools-guard.service.ts` - a0bd180
- `test(shared): atualizar http.interceptor.service.spec` `AppFrontend/src/app/shared/interceptors/http.interceptor.service.spec.ts` - c1a86d2
- `refactor(shared): atualizar http.interceptor.service` `AppFrontend/src/app/shared/interceptors/http.interceptor.service.ts` - e9f06c8
- `refactor(shared): atualizar menu.strategy.interface` `AppFrontend/src/app/shared/menu-service/menu-strategy/abstractions/menu.strategy.interface.ts` - 5a2f72d
- `refactor(shared): atualizar menu.service` `AppFrontend/src/app/shared/menu-service/menu.service.ts` - 6d8c077
- `test(auth-guard-spec-ts): atualizar auth.guard.spec` `AppFrontend/src/provider/auth.guard.spec.ts` - daa15d7
- `refactor(auth-guard-ts): atualizar auth.guard` `AppFrontend/src/provider/auth.guard.ts` - 7e42eb3
- `fix(appserver): atualizar AppServer` `AppServer/AppServer.csproj` - 0fc2cbf
- `fix(appserver): atualizar appsettings.Development` `AppServer/appsettings.Development.json` - d72918b
- `fix(appserver): atualizar appsettings` `AppServer/appsettings.json` - 1364d29
- `chore(appserver): remover gencert` `AppServer/certificate/gencert.sh` - 98f207b
- `docs(backlog): atualizar documentação da PR 4` `.backlog/pull-request/ajuste-ambiente-angular.md` - 134bb15
- `fix(categorias): atualizar linhas após recarregar dados` `AppFrontend/src/app/pages/categorias/categorias.component.ts` - 0b80d91
- `fix(despesas): atualizar linhas após recarregar dados` `AppFrontend/src/app/pages/despesas/despesas.component.ts` - ed6579d
- `fix(receitas): atualizar linhas após recarregar dados` `AppFrontend/src/app/pages/receitas/receitas.component.ts` - 0d765cc
- `fix(lancamentos): atualizar linhas após recarregar dados` `AppFrontend/src/app/pages/lancamentos/lancamentos.component.ts` - 2c50dce
- `fix(interceptor): compartilhar refresh e omitir token ausente` `AppFrontend/src/app/shared/interceptors/http.interceptor.service.ts` - bfcccba

## 📝 Commits desta atualização

- refactor(AppHost): organizar extensões de health server `83a0b6b`
- refactor(AppHost): separar health check de URL Redis `f3b378c`
- refactor(AppHost): separar extensões Redis `707c379`
- refactor(AppHost): separar configurações Redis `0430674`
- refactor(AppHost): separar recurso Redis externo `0d801c5`
- refactor(AppHost): separar recurso RedisInsight `4434def`
- refactor(AppHost): separar health check Redis externo `4d35bfb`
- feat(AppHost): configurar recursos da aplicação `36031c6`
- feat(AppHost): expor composição dos recursos `1ebc76d`
- feat(AppHost): representar grupos de recursos `8c007ad`
- refactor(AppHost): organizar recurso de endpoint `0e508b1`
- refactor(AppHost): organizar health check de endpoint `9f01d4e`
- feat(AppHost): registrar recursos de banco de dados `2808a86`
- feat(AppHost): representar conexão externa de banco `f8061d5`
- feat(AppHost): definir abstração para configuradores `8c18c60`
- refactor(AppHost): remover health resources do caminho antigo `0150807`
- refactor(AppHost): remover Redis do caminho antigo `4a0d82f`
- refactor(AppHost): remover endpoint do caminho antigo `200ca46`
- refactor(AppHost): remover health check do caminho antigo `4f8be6e`
- fix(AppServer): ajustar configuração de build Angular `b4fea87`
- config(AppHost): registrar conexões de banco `e40d618`
- fix(AppHost): desativar bundle CLI do Aspire `b2e957f`
- refactor(AppHost): compor recursos por grupos `d513a8c`
- fix(AppFrontend): usar porta configurada no Aspire `57c1a44`
- feat(AppFrontend): adicionar configuração ESLint TypeScript `a60dc98`
- fix(AppFrontend): remover configuração ESLint antiga `2942df3`
