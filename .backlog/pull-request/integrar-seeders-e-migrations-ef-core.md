---
name: integrar-seeders-e-migrations-ef-core
pr: 5
title: "PR(#5)-Organizar Migrations EF Core por Provider"
branch: feature/organizar-migrations-ef-core-por-provider
base: develop
extends: feature-05-integrar-seeders-e-migrations-ef-core
status: open
---

## 📋 Descrição

Implementa a integração configurável dos data seeders e o suporte de design time do EF Core para os projetos de migrations.

Feature relacionada: `.backlog/features/feature-05-integrar-seeders-e-migrations-ef-core.md`

## Alterações

- Registra e executa os seeders pelo runner assíncrono, controlado por `DataSeeders`.
- Compartilha o carregamento da configuração no projeto de migrations.
- Adiciona factories de design time para SQL Server, MySQL e Oracle.
- Documenta o fluxo e a organização esperada dos arquivos de migration.

## Validação

- Build de `migrations/DataSeeders` concluído com dois avisos de nulabilidade existentes.
- Build de `migrations/MsSqlServer` concluído sem avisos ou erros.
- `dotnet ef migrations add Initial` concluído para SQL Server.
- MySQL e Oracle aguardam validação com connection strings configuradas.
