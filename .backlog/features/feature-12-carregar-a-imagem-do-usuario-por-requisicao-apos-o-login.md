---
name: feature-12-carregar-a-imagem-do-usuario-por-requisicao-apos-o-login
file: feature-12-carregar-a-imagem-do-usuario-por-requisicao-apos-o-login.md
type: feature
description: >
  Carregar a imagem do usuário por requisição após o login, sem cache local
  e com atualização após restauração de sessão.
pr: 12
---

# Carregar a imagem do usuário por requisição após o login

## Contexto / Problema
Ao realizar login, a imagem do usuário deve vir do servidor, e não de cache.

## Objetivo
Exibir sempre a imagem atual do usuário autenticado.

## Escopo
Angular (carregamento e estado da imagem) e AppServer (cabeçalhos do endpoint).

## Critérios de aceite
- [x] Cada login dispara uma requisição ao endpoint da imagem.
- [x] A restauração bem-sucedida da sessão após F5 ou refresh token dispara uma nova requisição à imagem.
- [x] A imagem não é lida nem gravada em `localStorage`, `sessionStorage` ou IndexedDB.
- [x] A resposta do endpoint envia `Cache-Control: no-store`.
- [x] O logout descarta a imagem da memória.
- [x] Ao trocar de usuário, a imagem anterior não aparece.
- [x] Falha ou ausência de imagem exibe o avatar padrão, sem impedir o login.
