---
name: feature-03-corrigir-build-e-execucao-do-appserver-sem-spaproxy
file: feature-03-corrigir-build-e-execucao-do-appserver-sem-spaproxy.md
type: feature
description: >
  Corrigir a instalação das dependências do frontend e impedir que o AppServer
  carregue o SpaProxy em produção.
pr: 3
---

## Contexto / Problema

O build falhava quando as dependências do Angular estavam incompletas e a execução
do AppServer carregava uma startup assembly do SpaProxy que não estava disponível.

## Objetivo

Permitir compilar o frontend e iniciar o AppServer diretamente, servindo o frontend
gerado pelo `wwwroot` sem depender do SpaProxy.

## Critérios de aceite

- [ ] O build do frontend conclui sem erro.
- [ ] `dotnet run --project AppServer/AppServer.csproj` inicia sem erro crítico do SpaProxy.
- [ ] A documentação e os arquivos de configuração refletem o fluxo de execução atual.
