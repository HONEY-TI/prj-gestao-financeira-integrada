---
name: aprimorar-a-inicializacao-do-ambiente-e-o-fluxo-de
type: feature
pr: 13
title: "PR(#13)-Aprimorar a inicialização do ambiente e o fluxo de login"
branch: feature/aprimorar-a-inicializacao-do-ambiente-e-o-fluxo-de
base: develop
extends: feature-13-aprimorar-a-inicializacao-do-ambiente-e-o-fluxo-de-login
status: merged
---

## 📋 Descrição

Implementação da **Aprimorar a inicialização do ambiente e o fluxo de login** via feature branch `feature/aprimorar-a-inicializacao-do-ambiente-e-o-fluxo-de`, com commits atômicos e semânticos por arquivo.

Feature relacionada: `.backlog/features/feature-13-aprimorar-a-inicializacao-do-ambiente-e-o-fluxo-de-login.md`

---

## 📊 Estatísticas

| Métrica               | Valor              |
| --------------------- | ------------------ |
| 🌿 Branch de origem   | `feature/aprimorar-a-inicializacao-do-ambiente-e-o-fluxo-de` |
| 🎯 Branch de destino  | `develop` |
| 📝 Total de commits   | 19 (18 de conteúdo e 1 vazio de abertura) |
| 📁 Arquivos alterados | 15 |
| ➕ Linhas adicionadas | 582 |
| ➖ Linhas removidas   | 80 |

---

## 📦 Repositórios/branches atualizados

- **[HONEY-TI/.ai](https://github.com/HONEY-TI/.ai)** — branch [`main`](https://github.com/HONEY-TI/.ai/tree/main)
  - Commits internos: 0; o gitlink aponta para o commit publicado [14b0afae](https://github.com/HONEY-TI/.ai/commit/14b0afae449e5e83c297fed936643c485255b1da).
  - Arquivos alterados dentro do submódulo: 0.
- **[HONEY-TI/prj-gestao-financeira-integrada](https://github.com/HONEY-TI/prj-gestao-financeira-integrada)** — branch [`feature/aprimorar-a-inicializacao-do-ambiente-e-o-fluxo-de`](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/tree/feature/aprimorar-a-inicializacao-do-ambiente-e-o-fluxo-de)
  - Commits de conteúdo: 18 (exclui o commit vazio de abertura).
  - Arquivos alterados: 15 — inicialização e configuração do Dev Container, autenticação Angular, dashboard, submódulo `.ai` e backlog.
  - Commit publicado: [fb6ec5f91683117a64e28d8f731f7d627a1ed764](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/commit/fb6ec5f91683117a64e28d8f731f7d627a1ed764).

---

## Resultados da validação

- `dotnet build prj-gestao-financeira-integrada.slnx`: passou.
- `dotnet test xUnit.Test/xUnit.Test.csproj`: 4 falhas e 426 sucessos em 430 testes; falharam dois testes de cache da imagem de usuário, um teste dos conversores UTC e um teste de rotação do refresh token.
- `npm --prefix AppFrontend run build`: passou.
- `npm --prefix AppFrontend test -- --watch=false --browsers=ChromeHeadless`: 2 falhas e 264 sucessos em 266 testes. O teste de login espera a mensagem antiga `[object Object]`; o teste de `DashboardComponent` esperava 2026, mas recebeu 2030.

---

## Checklist

- [x] Commits separados por contexto
- [x] Referência do PR incluída nos commits de conteúdo (pai e submodules)
- [x] Alterações revisadas e enviadas para a branch
- [ ] Revisão funcional
- [ ] Validação em ambiente Linux/jail

---

## 📝 Commits

- feat(.devcontainer): adicionar setup do Copilot com provedor DeepSeek `.devcontainer/setup/setup-deepseek.sh` - fb6ec5f
- feat(.devcontainer): incluir setup-deepseek nas tarefas padrão `.devcontainer/setup/start.sh` - bc41c3c
- fix(.devcontainer): usar env_file para carregar o .env `.devcontainer/docker-compose.yml` - 57233a8
- fix(.vscode): tornar inicialização resiliente a fileMode e flock `.vscode/init-tasks.sh` - 0a0de67
- chore(submodule): atualizar .ai para o commit publicado de main `.ai` - 770a433
- docs(backlog): especificar inicialização do ambiente e fluxo de login `.backlog/features/feature-13-aprimorar-a-inicializacao-do-ambiente-e-o-fluxo-de-login.md` - 384ce98
- refactor(auth): persistir login Google pelo serviço base `AppFrontend/src/app/services/auth/auth.google.service.ts` - 8898840
- refactor(login): centralizar resposta dos provedores de autenticação `AppFrontend/src/app/pages/login/login.component.ts` - 828e3a4
- refactor(login): simplificar marcação dos controles e do rodapé `AppFrontend/src/app/pages/login/login.component.html` - 9e0b3f4
- fix(dashboard): inicializar gráfico ao construir componente `AppFrontend/src/app/pages/dashboard/dashboard.component.ts` - 4a4320f
- fix(.devcontainer): explicitar nome do volume do VS Code `.devcontainer/docker-compose.yml` - 1b3672c
- fix(.devcontainer): remover mount do socket Docker do host `.devcontainer/devcontainer.json` - 4672237
- fix(.devcontainer): remover dependências Docker e Chrome fixas `.devcontainer/Dockerfile` - d4965fd
- feat(.vscode): inicializar submódulos ao abrir workspace `.vscode/tasks.json` - 653f8de
- feat(.vscode): automatizar inicialização sequencial do workspace `.vscode/init-tasks.sh` - f81accd
- fix(raiz): permitir versionamento do submódulo e script de inicialização `.gitignore` - 8e32b79
- chore(submodule): registrar .ai no commit publicado de main `.ai` - dd9e380
- chore(raiz): selecionar main para o submódulo .ai `.gitmodules` - d3629c3

## 📝 Submodules Committs

### [HONEY-TI/.ai](https://github.com/HONEY-TI/.ai) — branch [`main`](https://github.com/HONEY-TI/.ai/tree/main)

Submódulo registrado no repositório pai; nenhum commit interno foi criado nesta PR. O gitlink aponta para o commit publicado [14b0afae](https://github.com/HONEY-TI/.ai/commit/14b0afae449e5e83c297fed936643c485255b1da).
