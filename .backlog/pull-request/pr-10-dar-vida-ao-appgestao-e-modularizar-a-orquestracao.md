---
name: dar-vida-ao-appgestao-e-modularizar-a-orquestracao
type: feature
pr: 9
title: "PR(#9)-Dar Vida ao AppGestao e Modularizar a Orquestração do Aspire"
branch: feature/dar-vida-ao-appgestao-e-modularizar-a-orquestracao
base: develop
extends: feature-10-dar-vida-ao-appgestao-e-modularizar-a-orquestracao
status: merged
---
## 📋 Descrição

Implementação da **Dar Vida ao AppGestao e Modularizar a Orquestração do Aspire** via feature branch `feature/dar-vida-ao-appgestao-e-modularizar-a-orquestracao`, com commits atômicos e semânticos por arquivo.

Feature relacionada: `.backlog/features/feature-10-dar-vida-ao-appgestao-e-modularizar-a-orquestracao.md`

---

## 📊 Estatísticas

| Métrica | Valor |
| --- | ---: |
| 🌿 Branch de origem | `feature/dar-vida-ao-appgestao-e-modularizar-a-orquestracao` |
| 🎯 Branch de destino | `develop` |
| 📝 Total de commits | 61 |
| 📁 Arquivos alterados | 57 |
| ➕ Linhas adicionadas | 1693 |
| ➖ Linhas removidas | 112 |

---

## 📦 Repositórios/branches atualizados

- **[prj-gestao-financeira-integrada](https://github.com/HONEY-TI/prj-gestao-financeira-integrada)** — branch [`feature/dar-vida-ao-appgestao-e-modularizar-a-orquestracao`](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/tree/feature/dar-vida-ao-appgestao-e-modularizar-a-orquestracao)
  - Commits: 61
  - Arquivos alterados: 57 — frontend AppGestao, clientes tipados, registros de infraestrutura e configuração modular do AppHost.
  - Atualização final: `ProjectLaunchProfileResolver.cs` reposicionado para `AppHost/`, mantendo o namespace compartilhado.

---

## ✅ Checklist

- [x] Commits separados por arquivo
- [x] Referência do PR incluída nos commits de conteúdo
- [x] Alterações revisadas e enviadas para a branch
- [ ] Revisão funcional
- [ ] Validação em ambiente Linux/jail

---

## 📝 Commits
- feat(AppHost): projectlaunchprofileresolver `AppHost/ProjectLaunchProfileResolver.cs` - 278e280
- chore(AppHost/Resources/Abstractions): projectlaunchprofileresolver `AppHost/Resources/Abstractions/ProjectLaunchProfileResolver.cs` - 4780de9
- fix(.backlog/features): feature 10 dar vida ao appgestao e modularizar a orquestracao `.backlog/features/feature-10-dar-vida-ao-appgestao-e-modularizar-a-orquestracao.md` - 8fe73b6
- feat(src/Infrastructure/CommonDependenceInject): applicationpersistenceextensions `src/Infrastructure/CommonDependenceInject/ApplicationPersistenceExtensions.cs` - a9a48bd
- feat(src/Application/CommonDependenceInject): signingconfigurationsdependenceinject `src/Application/CommonDependenceInject/SigningConfigurationsDependenceInject.cs` - 4bc62c2
- feat(AppHost/Resources/Frontends): gestaowebresourceconfigurator `AppHost/Resources/Frontends/GestaoWebResourceConfigurator.cs` - c5af7d2
- feat(AppHost/Resources/Abstractions): projectlaunchprofileresolver `AppHost/Resources/Abstractions/ProjectLaunchProfileResolver.cs` - 71f2a88
- feat(AppGestao): appsettings `AppGestao/appsettings.json` - 604fc74
- feat(AppGestao): appsettings.development `AppGestao/appsettings.Development.json` - 58977bc
- feat(AppGestao/Properties): launchsettings `AppGestao/Properties/launchSettings.json` - 55fb914
- feat(AppGestao): program `AppGestao/Program.cs` - 62e0a9f
- feat(AppGestao/Components):  imports `AppGestao/Components/_Imports.razor` - 527d764
- feat(AppGestao/Components): routes `AppGestao/Components/Routes.razor` - ec8e43f
- feat(AppGestao/Components/Pages): home.razor `AppGestao/Components/Pages/Home.razor.css` - 8183e9c
- feat(AppGestao/Components/Pages): home `AppGestao/Components/Pages/Home.razor` - 2ef08df
- feat(AppGestao/Components/Pages): error `AppGestao/Components/Pages/Error.razor` - d374b4a
- feat(AppGestao/Components/Layout): navmenu.razor `AppGestao/Components/Layout/NavMenu.razor.js` - db0f880
- refactor(AppGestao/Components/Layout): navmenu.razor `AppGestao/Components/Layout/NavMenu.razor.css` - 95a5a14
- feat(AppGestao/Components/Layout): navmenu `AppGestao/Components/Layout/NavMenu.razor` - 50a10f8
- fix(AppGestao/Components/Layout): mainlayout.razor `AppGestao/Components/Layout/MainLayout.razor.css` - d43ba46
- fix(AppGestao/Components/Layout): mainlayout `AppGestao/Components/Layout/MainLayout.razor` - db175cf
- refactor(AppGestao/Components): app `AppGestao/Components/App.razor` - 9b65d96
- feat(AppGestao/CommonDependenceInject): applicationserviceregistration `AppGestao/CommonDependenceInject/ApplicationServiceRegistration.cs` - eddb251
- feat(AppGestao/Clients/Usuarios): usuarioclient `AppGestao/Clients/Usuarios/UsuarioClient.cs` - 7fba3bb
- refactor(AppGestao/Clients/Usuarios): iusuarioclient `AppGestao/Clients/Usuarios/IUsuarioClient.cs` - bc2a94c
- refactor(AppGestao/Clients/Shared): userownedcrudclient `AppGestao/Clients/Shared/UserOwnedCrudClient.cs` - 8bfa104
- refactor(AppGestao/Clients/Shared): iuserownedcrudclient `AppGestao/Clients/Shared/IUserOwnedCrudClient.cs` - 87d3bce
- feat(AppGestao/Clients/Shared): clientguard `AppGestao/Clients/Shared/ClientGuard.cs` - cd4bb5c
- feat(AppGestao/Clients/Saldos): saldoclient `AppGestao/Clients/Saldos/SaldoClient.cs` - 97aca9d
- refactor(AppGestao/Clients/Saldos): isaldoclient `AppGestao/Clients/Saldos/ISaldoClient.cs` - 721b431
- feat(AppGestao/Clients/Receitas): receitaclient `AppGestao/Clients/Receitas/ReceitaClient.cs` - ead3a19
- refactor(AppGestao/Clients/Receitas): ireceitaclient `AppGestao/Clients/Receitas/IReceitaClient.cs` - 3a5c950
- feat(AppGestao/Clients/Lancamentos): lancamentoclient `AppGestao/Clients/Lancamentos/LancamentoClient.cs` - 9f66850
- refactor(AppGestao/Clients/Lancamentos): ilancamentoclient `AppGestao/Clients/Lancamentos/ILancamentoClient.cs` - d35d745
- feat(AppGestao/Clients/ImagensPerfil): imagemperfilclient `AppGestao/Clients/ImagensPerfil/ImagemPerfilClient.cs` - 9c16c4a
- refactor(AppGestao/Clients/ImagensPerfil): iimagemperfilclient `AppGestao/Clients/ImagensPerfil/IImagemPerfilClient.cs` - c96c9c0
- refactor(AppGestao/Clients/Graficos): igraficosclient `AppGestao/Clients/Graficos/IGraficosClient.cs` - 99f90f0
- feat(AppGestao/Clients/Graficos): graficosclient `AppGestao/Clients/Graficos/GraficosClient.cs` - 80d38f2
- refactor(AppGestao/Clients/Despesas): idespesaclient `AppGestao/Clients/Despesas/IDespesaClient.cs` - 31cefd3
- feat(AppGestao/Clients/Despesas): despesaclient `AppGestao/Clients/Despesas/DespesaClient.cs` - c776389
- feat(AppGestao/Clients): clientregistration `AppGestao/Clients/ClientRegistration.cs` - fbf5474
- refactor(AppGestao/Clients/Categorias): icategoriaclient `AppGestao/Clients/Categorias/ICategoriaClient.cs` - 85a2f3b
- feat(AppGestao/Clients/Categorias): categoriaclient `AppGestao/Clients/Categorias/CategoriaClient.cs` - 3a40404
- refactor(AppGestao/Clients/Acesso): iacessoclient `AppGestao/Clients/Acesso/IAcessoClient.cs` - d1ca080
- feat(AppGestao/Clients/Acesso): acessoclient `AppGestao/Clients/Acesso/AcessoClient.cs` - e55040d
- feat(AppGestao): appgestao.web `AppGestao/AppGestao.Web.csproj` - fb65333
- test(.backlog/features): feature 10 dar vida ao appgestao e modularizar a orquestracao `.backlog/features/feature-10-dar-vida-ao-appgestao-e-modularizar-a-orquestracao.md` - ffaa054
- fix(src/Infrastructure/CommonDependenceInject): sqlservicesinjectdependence `src/Infrastructure/CommonDependenceInject/SqlServicesInjectDependence.cs` - f7bfd3c
- refactor(src/CrossCutting): crosscutting `src/CrossCutting/CrossCutting.csproj` - b2f4ed3
- fix(src/Application/Authentication/Configuration): tokenoptions `src/Application/Authentication/Configuration/TokenOptions.cs` - 91229d2
- chore(src/Application/Authentication/Configuration): tokenconfiguration `src/Application/Authentication/Configuration/TokenConfiguration.cs` - fb30974
- chore(src/Application/Authentication/Configuration): expiry `src/Application/Authentication/Configuration/Expiry.cs` - 61775e2
- fix(src/Application): application `src/Application/Application.csproj` - 5362ca0
- fix(raiz): prj gestao financeira integrada `prj-gestao-financeira-integrada.slnx` - 8460dce
- fix(AppServer): extensions `AppServer/Extensions.cs` - 936db49
- fix(AppHost/Resources/Servers): serverresourceconfigurator `AppHost/Resources/Servers/ServerResourceConfigurator.cs` - e7beb58
- fix(AppHost/Resources/Servers): appserverlaunchprofileresolver `AppHost/Resources/Servers/AppServerLaunchProfileResolver.cs` - 4bfb3d3
- feat(AppHost/Resources/Redis): redisresourceextensions `AppHost/Resources/Redis/RedisResourceExtensions.cs` - 3d31ee0
- fix(AppHost/Resources/Groups): resourcegroups `AppHost/Resources/Groups/ResourceGroups.cs` - fd9294e
- fix(AppHost): apphost `AppHost/AppHost.csproj` - 653b17a
- chore: iniciar feature feature/dar-vida-ao-appgestao-e-modularizar-a-orquestracao `commit inicial vazio` - 0321d29
