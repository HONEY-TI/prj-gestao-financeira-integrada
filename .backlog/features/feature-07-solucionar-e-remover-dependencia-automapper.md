---
name: feature-07-solucionar-e-remover-dependencia-automapper
file: feature-07-solucionar-e-remover-dependencia-automapper.md
type: feature
description: >
  Solucionar e remover a dependência do AutoMapper do projeto.
pr: 6
---

## Contexto / Problema

O projeto possuía dependências, registros, perfis e usos de AutoMapper na aplicação e nos testes.

## Objetivo

Substituir integralmente o AutoMapper por Mapster, mantendo a injeção de mapeadores, os mapeamentos existentes e o comportamento da aplicação.

## Critérios de aceite

- Nenhum projeto de produção ou teste referencia os pacotes ou namespaces do AutoMapper.
- O Mapster é registrado via `TypeAdapterConfig` e `ServiceMapper`.
- Os perfis existentes são registrados como `IRegister` do Mapster.
- A aplicação compila sem erros.
