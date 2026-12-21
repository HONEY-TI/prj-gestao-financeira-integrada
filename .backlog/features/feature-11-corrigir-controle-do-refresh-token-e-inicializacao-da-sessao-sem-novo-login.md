---
name: feature-11-corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login
file: feature-11-corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login.md
description: >
  Corrigir o controle do refresh token e a inicialização da sessão Angular para
  reutilizar uma sessão válida sem exigir novo login.
---

## Contexto / Problema

O fluxo inicial da SPA precisa distinguir uma sessão restaurável por refresh token
de uma sessão inexistente ou expirada, mantendo o usuário autenticado durante a
inicialização quando os tokens armazenados ainda forem válidos.

## Objetivo

Garantir que a navegação inicial use o `AuthGuard` e que uma sessão válida seja
restaurada sem redirecionamento indevido para o login.

## Critérios de aceite

- [ ] A sessão com refresh token válido é restaurada sem novo login.
- [ ] O access token expirado pode ser renovado pelo fluxo de inicialização.
- [ ] Usuários sem sessão válida são encaminhados para `/login`.
- [ ] A rota inicial autenticada abre o dashboard.
