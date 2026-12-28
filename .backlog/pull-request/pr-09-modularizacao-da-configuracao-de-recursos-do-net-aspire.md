---
name: modularizacao-da-configuracao-de-recursos-do-net-aspire
type: feature
pr: 8
title: "PR(#8)-Modularização da Configuração de Recursos do .NET Aspire"
branch: feature/modularizacao-da-configuracao-de-recursos-do-net-aspire
base: develop
extends: feature-09-modularizacao-da-configuracao-de-recursos-do-net-aspire
status: merged
---
## 📋 Descrição

Implementação da **Modularização da Configuração de Recursos do .NET Aspire** via feature branch `feature/modularizacao-da-configuracao-de-recursos-do-net-aspire`, com commits atômicos e semânticos por arquivo.

A alteração separa a composição do AppHost em configuradores de bancos, Redis, servidor e frontend; adiciona resolução de perfis por ambiente/container; melhora o parsing e health check do Redis; ajusta certificados JWT e configurações de desenvolvimento; e inclui testes automatizados para os novos componentes.

Feature relacionada: `.backlog/features/feature-09-modularizacao-da-configuracao-de-recursos-do-net-aspire.md`

---

## 📊 Estatísticas

| Métrica | Valor |
| --- | --- |
| 🌿 Branch de origem | `feature/modularizacao-da-configuracao-de-recursos-do-net-aspire` |
| 🎯 Branch de destino | `develop` |
| 📝 Total de commits | 36 |
| 📁 Arquivos alterados | 35 |
| 📈 Linhas adicionadas | 457 |
| 📉 Linhas removidas | 115 |

---

## 📦 Repositórios/branches atualizados

- **[prj-gestao-financeira-integrada](https://github.com/HONEY-TI/prj-gestao-financeira-integrada)** — branch [`feature/modularizacao-da-configuracao-de-recursos-do-net-aspire`](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/tree/feature/modularizacao-da-configuracao-de-recursos-do-net-aspire)
  - Commits: 35 de conteúdo, além do commit inicial vazio
  - Arquivos alterados: 35 — configuradores Aspire, ambiente, segurança JWT, testes e documentação
  - Commit publicado: [0378522](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/commit/03785220284d8833d0c2074ec1125fc09493660e)

---

## Checklist

- [x] Commits separados por arquivo
- [x] Referência da PR incluída nos commits de conteúdo
- [x] Alterações revisadas e enviadas para a branch
- [x] Revisão funcional
- [x] Validação em ambiente Linux/jail

---

## 📝 Commits

- test(tests): validar conversão de URI Redis `xUnit.Test/AppHost/RedisConnectionOptionsFactoryTest.cs` - 0378522
- test(tests): validar resolução de perfis do AppServer `xUnit.Test/AppHost/AppServerLaunchProfileResolverTest.cs` - 8d92d54
- feat(Servers): extrair composição do AppServer `AppHost/Resources/Servers/ServerResourceConfigurator.cs` - 509e762
- feat(Servers): resolver perfil pelo ambiente de execução `AppHost/Resources/Servers/AppServerLaunchProfileResolver.cs` - f926096
- feat(Redis): extrair composição do recurso Redis `AppHost/Resources/Redis/RedisResourceConfigurator.cs` - cb19e7e
- feat(Redis): suportar parsing de URI Redis `AppHost/Resources/Redis/RedisConnectionOptionsFactory.cs` - 1c34061
- feat(Frontends): extrair configuração do frontend `AppHost/Resources/Frontends/FrontendResourceConfigurator.cs` - 401e6b8
- feat(Databases): modelar recursos de conexão agrupados `AppHost/Resources/Databases/DatabaseResources.cs` - 2c1d365
- feat(Databases): extrair configuração dos bancos `AppHost/Resources/Databases/DatabaseResourceConfigurator.cs` - 139cf94
- test(tests): referenciar o projeto AppHost `xUnit.Test/xUnit.Test.csproj` - 28b4610
- test(tests): cobrir carregamento de certificado por ambiente `xUnit.Test/Application/Authentication/SigningConfigurationsTest.cs` - 9a7f377
- security(Authentication): validar assinatura conforme ambiente `src/Application/Authentication/SigningConfigurations.cs` - 5818dad
- security(app): resolver certificado com IHostEnvironment `src/Application/ApplicationCertificateLoader.cs` - 213af37
- chore(raiz): reorganizar documentação na solução `prj-gestao-financeira-integrada.slnx` - 320f83c
- fix(docker): corrigir identidade e health check do SQL Server `migrations/MsSqlServer/docker-compose.yml` - 99e7e0c
- fix(config): configurar SQL Server e seeders padrão `AppServer/appsettings.json` - 45afded
- fix(config): habilitar certificado e recriação no desenvolvimento `AppServer/appsettings.Development.json` - 281a5c7
- fix(config): padronizar perfis de execução do servidor `AppServer/Properties/launchSettings.json` - 4b4342d
- chore(AppServer): remover imports obsoletos do bootstrap `AppServer/Program.cs` - a5ceeb0
- security(AppServer): resolver certificados pelo ambiente do host `AppServer/CommonDependenceInject/AutorizationDependenceInject.cs` - 5bedb47
- chore(AppServer): ajustar conteúdo e build do frontend `AppServer/AppServer.csproj` - 5808c55
- fix(config): atualizar conexões do ambiente de desenvolvimento `AppHost/appsettings.Development.json` - 65a501a
- chore(Redis): remover dependência não utilizada do health check `AppHost/Resources/Redis/UrlHealthCheck.cs` - dcfea37
- refactor(Redis): modularizar recursos Redis e Redis Insight `AppHost/Resources/Redis/RedisResourceExtensions.cs` - 02b510f
- fix(Redis): corrigir URL de health do Redis Insight `AppHost/Resources/Redis/ExternalRedisSettings.cs` - fc9e14c
- refactor(Groups): delegar composição aos configuradores `AppHost/Resources/Groups/ResourceGroups.cs` - d857a3d
- feat(Databases): vincular conexões ao grupo de bancos `AppHost/Resources/Databases/DatabaseResourceExtensions.cs` - 6ffc33b
- fix(config): alinhar perfis e endpoints ao host Aspire `AppHost/Properties/launchSettings.json` - 30e9963
- test(AppHost): habilitar acesso interno para testes `AppHost/AppHost.csproj` - 8aba5aa
- fix(AppFrontend): padronizar certificados do host Aspire `AppFrontend/package.json` - 1e9411d
- chore(AppFrontend): normalizar propriedades do projeto JavaScript `AppFrontend/AppFrontend.esproj` - a961c1c
- fix(docker): remover limites fixos do serviço de desenvolvimento `.devcontainer/docker-compose.yml` - e07c8ae
- chore(.devcontainer): remover extensão C# obsoleta `.devcontainer/devcontainer.json` - ac31387
- fix(.devcontainer): alinhar perfil Linux ao ambiente de desenvolvimento `.devcontainer/Dockerfile` - 741d3e8
- docs(docs): registrar feature de modularização do AppHost Aspire `.backlog/features/feature-09-modularizacao-da-configuracao-de-recursos-do-net-aspire.md` - a0ac40b
