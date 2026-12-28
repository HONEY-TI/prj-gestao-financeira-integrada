---
name: carregar-imagem-do-usuario-por-requisicao-apos-o-l
type: feature
pr: 12
title: "PR(#12)-Carregar Imagem do Usuario por requisicao apos o login"
branch: feature/carregar-imagem-do-usuario-por-requisicao-apos-o-l
base: develop
extends: feature-12-carregar-a-imagem-do-usuario-por-requisicao-apos-o-login
status: merged
---
## 📋 Descrição

Implementação da feature **Carregar Imagem do Usuario por requisicao apos o login** via branch `feature/carregar-imagem-do-usuario-por-requisicao-apos-o-l`, com commits atômicos por arquivo.

Principais alterações:

- Atualiza a imagem de perfil após login e restauração de sessão, mantendo o cache em memória e limpando-o no logout ou troca de identidade.
- Atualiza o layout para exibir o avatar padrão durante falhas e mudanças assíncronas.
- Adiciona testes unitários e um fluxo Playwright para a persistência da imagem após novo login.
- Inclui ajustes responsivos no layout, toolbar e tabela.
- Adiciona asserções para `Cache-Control: no-store`; a execução atual dos testes indica que a resposta ainda não contém esse cabeçalho.

Feature relacionada: `.backlog/features/feature-12-carregar-a-imagem-do-usuario-por-requisicao-apos-o-login.md`

---

## 📊 Estatísticas

| Métrica | Valor |
| --- | ---: |
| 🌿 Branch de origem | `feature/carregar-imagem-do-usuario-por-requisicao-apos-o-l` |
| 🎯 Branch de destino | `develop` |
| 📝 Total de commits | 21 |
| 📁 Arquivos alterados | 19 |
| ➕ Linhas adicionadas | 971 |
| ➖ Linhas removidas | 210 |

---

## 📦 Repositórios/branches atualizados

- **[HONEY-TI/prj-gestao-financeira-integrada](https://github.com/HONEY-TI/prj-gestao-financeira-integrada)** — branch [`feature/carregar-imagem-do-usuario-por-requisicao-apos-o-l`](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/tree/feature/carregar-imagem-do-usuario-por-requisicao-apos-o-l)
  - Commits: 20 (exclui o commit vazio de inicialização da PR)
  - Arquivos alterados: 19 — autenticação, imagem de perfil, layout responsivo, toolbar, tabela, testes e backlog
  - Commit publicado: [ee83552](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/commit/ee83552db7af0b54bd9ff6705669a0397308fdc6)

---

## Checklist

- [x] Commits separados por arquivo
- [x] Referência da PR incluída nos commits de conteúdo
- [x] Alterações enviadas para a branch
- [ ] Revisão funcional
- [ ] Validação em ambiente Linux/jail

## Validação

- `dotnet build prj-gestao-financeira-integrada.slnx`: passou.
- `dotnet test xUnit.Test/xUnit.Test.csproj`: falhou em 5 de 430 testes (425 passaram):
  - `UsuarioControllerTest.GetProfileImage_Should_Return_File_When_ImageExists` e `GetProfileImage_Should_Return_NoContent_When_ImageIsNull`: esperavam `Cache-Control: no-store`, mas o cabeçalho recebido estava vazio.
  - `UtcDateTimeConvertersTests.RefreshTokenSessionMap_UsesUtcConvertersWithoutDatabaseLocalDefaults`: esperava `null`, recebeu `GetDate()`.
  - `AcessoBusinessImplTest.ValidateCredentials_Should_Rotate_Refresh_Token_Within_Existing_Session` e `ValidateCredentials_Should_Return_Authentication_Success_When_Credentials_Are_Valid`: falharam com `RefreshTokenInvalidoException`.
- `npm --prefix AppFrontend run build`: passou.
- `npm --prefix AppFrontend test -- --watch=false --browsers=ChromeHeadless`: passou, 265 testes.
- Testes direcionados da toolbar: passaram, 6 testes.
- `git diff --check`: passou.
- O teste Playwright foi incluído, mas não executado nesta validação completa.

## 📝 Commits

- test(AppFrontend/e2e/integration/authentication): profile image persistence.spec `AppFrontend/e2e/integration/authentication/profile-image-persistence.spec.ts` - ee83552
- fix(xUnit.Test/Api/Controllers): usuariocontrollertest `xUnit.Test/Api/Controllers/UsuarioControllerTest.cs` - 81ff607
- feat(AppFrontend/src/app/services/imagem-perfil): imagem.perfil.service `AppFrontend/src/app/services/imagem-perfil/imagem.perfil.service.ts` - 5127490
- test(AppFrontend/src/app/services/imagem-perfil): imagem.perfil.service.spec `AppFrontend/src/app/services/imagem-perfil/imagem.perfil.service.spec.ts` - 60a6164
- feat(AppFrontend/src/app/services/auth): auth.abstract.service `AppFrontend/src/app/services/auth/auth.abstract.service.ts` - eef004c
- test(AppFrontend/src/app/services/auth): auth.abstract.service.spec `AppFrontend/src/app/services/auth/auth.abstract.service.spec.ts` - 9a4fc30
- fix(AppFrontend/src/app/pages/login): login.component `AppFrontend/src/app/pages/login/login.component.ts` - 667e6ff
- fix(AppFrontend/src/app/pages/login): login.component `AppFrontend/src/app/pages/login/login.component.html` - d5f77e2
- fix(AppFrontend/src/app/core/ui/data-table): data table.component `AppFrontend/src/app/core/ui/data-table/data-table.component.scss` - 3201846
- fix(AppFrontend/src/app/core/ui/data-table): data table.component `AppFrontend/src/app/core/ui/data-table/data-table.component.html` - e162e54
- test(AppFrontend/src/app/core/ui/barra-ferramenta): barra ferramenta.component `AppFrontend/src/app/core/ui/barra-ferramenta/barra-ferramenta.component.ts` - b7bf274
- test(AppFrontend/src/app/core/ui/barra-ferramenta): barra ferramenta.component.spec `AppFrontend/src/app/core/ui/barra-ferramenta/barra-ferramenta.component.spec.ts` - e4e005e
- fix(AppFrontend/src/app/core/ui/barra-ferramenta): barra ferramenta.component `AppFrontend/src/app/core/ui/barra-ferramenta/barra-ferramenta.component.scss` - 7848a5d
- fix(AppFrontend/src/app/core/ui/barra-ferramenta): barra ferramenta.component `AppFrontend/src/app/core/ui/barra-ferramenta/barra-ferramenta.component.html` - 617f4e4
- feat(AppFrontend/src/app/core/layout): layout.component `AppFrontend/src/app/core/layout/layout.component.ts` - 4e3085d
- test(AppFrontend/src/app/core/layout): layout.component.spec `AppFrontend/src/app/core/layout/layout.component.spec.ts` - 2c2cbac
- fix(AppFrontend/src/app/core/footer): footer.component `AppFrontend/src/app/core/footer/footer.component.html` - 21f506c
- fix(AppFrontend/src/app/core/cookie-consent): cookie consent.component `AppFrontend/src/app/core/cookie-consent/cookie-consent.component.scss` - 354698e
- security(.backlog/features): feature 12 carregar a imagem do usuario por requisicao apos o login `.backlog/features/feature-12-carregar-a-imagem-do-usuario-por-requisicao-apos-o-login.md` - 2b9e8d2
- security(.backlog/features): feature 12 carregar a imagem do usuario por requisicao apos o login `.backlog/features/feature-12-carregar-a-imagem-do-usuario-por-requisicao-apos-o-login.md` - cee868e
