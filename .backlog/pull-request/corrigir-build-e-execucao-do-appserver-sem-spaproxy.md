---
name: corrigir-build-e-execucao-do-appserver-sem-spaproxy
pr: 3
title: "PR(#3)-Corrigir Build e Execução do AppServer sem SpaProxy"
branch: feature/corrigir-build-e-execucao-do-appserver-sem-spaproxy
base: develop
extends: feature-03-corrigir-build-e-execucao-do-appserver-sem-spaproxy
status: draft
---

## 📋 Descrição

Implementação da correção do build e da execução do AppServer sem carregar o
SpaProxy em produção.

Feature relacionada: `feature-03-corrigir-build-e-execucao-do-appserver-sem-spaproxy`

## 📊 Estatísticas

| Métrica | Valor |
| --- | ---: |
| Branch de origem | `feature/corrigir-build-e-execucao-do-appserver-sem-spaproxy` |
| Branch de destino | `develop` |
| Commits publicados | 76 |
| Arquivos alterados | 650 |
| Linhas adicionadas | 4472 |
| Linhas removidas | 230 |

## 🧩 Commits agrupados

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
- [ ] Revisão funcional
- [ ] Merge por squash após confirmação explícita
