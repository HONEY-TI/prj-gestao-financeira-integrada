---
name: corrigir-build-e-execucao-do-appserver-sem-spaproxy
pr: 3
title: "PR(#3)-Corrigir Build e Execução do AppServer sem SpaProxy"
branch: feature/corrigir-build-e-execucao-do-appserver-sem-spaproxy
base: develop
extends: feature-03-corrigir-build-e-execucao-do-appserver-sem-spaproxy
status: open
---

## 📋 Descrição

Implementação da correção do build e da execução do AppServer sem carregar o
SpaProxy em produção.

Feature relacionada: `feature-03-corrigir-build-e-execucao-do-appserver-sem-spaproxy`

## Contexto

O `dotnet run` falhava inicialmente porque não havia um projeto selecionado. Ao
executar o `AppServer`, o build do Angular falhou com dependências incompletas e
a inicialização carregou o `Microsoft.AspNetCore.SpaProxy`, embora o frontend já
fosse compilado e servido pelo próprio AppServer.

## Objetivo

Restaurar as dependências do frontend, validar o build Angular e executar o
AppServer sem a startup assembly do SpaProxy no perfil de produção.

## 📊 Estatísticas

| Métrica | Valor |
| --- | ---: |
| Branch de origem | `feature/corrigir-build-e-execucao-do-appserver-sem-spaproxy` |
| Branch de destino | `develop` |
| Total de commits | 223 |
| Arquivos alterados | 655 |
| Linhas adicionadas | 4206 |
| Linhas removidas | 737 |

## 🧩 Commits agrupados

### 📦 Repositório/branch

- **[HONEY-TI/prj-gestao-financeira-integrada](https://github.com/HONEY-TI/prj-gestao-financeira-integrada)** — branch [`feature/corrigir-build-e-execucao-do-appserver-sem-spaproxy`](https://github.com/HONEY-TI/prj-gestao-financeira-integrada/tree/feature/corrigir-build-e-execucao-do-appserver-sem-spaproxy)

- `4bd6fb3` — raiz: configurações e solução
- `1d866dd` — frontend: aplicação Angular
- `d770a94` — AppHost: orquestração
- `7e0e1d0` — AppServer: execução e recursos publicados
- `6529d06` — migrations: seeders e provedores
- `06ec59c` — core: domínio e aplicação
- `283a9ff` — xUnit: cobertura de testes
- `6d1c2d7` — backlog e documentação técnica
- `08cb1c3` — DevContainer: ambiente de desenvolvimento

Os commits atômicos anteriores permanecem preservados no histórico da branch.
Todos os commits de conteúdo incluem descrições em Markdown e referência à PR.

## ✅ Validação

- `npm ci` concluído.
- `npm run build` concluído.
- `dotnet run --project AppServer/AppServer.csproj` iniciou a aplicação.
- O erro crítico do `Microsoft.AspNetCore.SpaProxy` foi removido do perfil de produção.

## Checklist

- [x] Commits agrupados por contexto
- [x] Descrições Markdown nos commits
- [x] Referência da PR incluída nos commits
- [x] Branch publicada
- [x] Documentação local atualizada
- [x] PR #3 reutilizada; nenhuma nova PR criada
- [x] Artefatos versionados de `AppServer/wwwroot` removidos
- [x] `.gitkeep` adicionado para preservar a pasta `wwwroot`
- [ ] Revisão funcional
- [ ] Merge por squash após confirmação explícita

## 🔐 Observação de segurança

`.docker/config/appsettings.json` permaneceu fora do commit por conter
credenciais e chaves em texto puro. O arquivo precisa ser substituído por
segredos externos ou valores de exemplo antes de qualquer publicação.
