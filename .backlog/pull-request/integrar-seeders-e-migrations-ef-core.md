---
name: integrar-seeders-e-migrations-ef-core
pr: 5
title: "PR(#5)-Organizar Migrations EF Core por Provider"
branch: feature/organizar-migrations-ef-core-por-provider
base: develop
extends: feature-05-integrar-seeders-e-migrations-ef-core
status: draft
---

## 📋 Descrição

Integra as opções de data seeders ao startup do AppServer e adiciona factories de design time para que o EF Core CLI consiga criar o `RegisterContext` usando a configuração da aplicação.

## Alterações

- Registra e executa os seeders pelo runner assíncrono, controlado por `DataSeeders`.
- Compartilha o carregamento da configuração no projeto de migrations.
- Configura factories para SQL Server, MySQL e Oracle com connection strings e assemblies de migrations próprios.
- Documenta o fluxo de migrations e a estrutura esperada dos arquivos.

## Validação

- Builds do projeto DataSeeders e dos projetos de migrations.
- Criação de migration pelo EF Core CLI para SQL Server.

## Revisão

- [ ] Revisão funcional
- [ ] Validar MySQL e Oracle com suas connection strings
- [ ] Validar suporte SQLite separadamente; o provider não está implementado nesta PR
