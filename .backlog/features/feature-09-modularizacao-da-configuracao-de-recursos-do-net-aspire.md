---
name: feature-09-modularizacao-da-configuracao-de-recursos-do-net-aspire
file: feature-09-modularizacao-da-configuracao-de-recursos-do-net-aspire.md
type: feature
description: >
  Modularizar a configuração dos recursos do .NET Aspire, organizando bancos,
  Redis, servidor e frontend em configuradores independentes e adequando o
  ambiente de execução.
pr: 8
---

## Contexto / Problema

> Rascunho: a configuração dos recursos do AppHost estava concentrada em um único fluxo,
> dificultando a manutenção de ambientes, integrações de Redis e validações automatizadas.

## Objetivo

> Rascunho: separar a composição dos recursos do .NET Aspire em configuradores reutilizáveis,
> suportar perfis por ambiente/container e melhorar a previsibilidade da infraestrutura local.

## Critérios de aceite

> Rascunho: revisar manualmente os critérios após a validação funcional da aplicação e dos testes.
