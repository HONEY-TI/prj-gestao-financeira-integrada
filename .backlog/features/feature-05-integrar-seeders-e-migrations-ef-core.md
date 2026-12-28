---
name: feature-05-integrar-seeders-e-migrations-ef-core
file: feature-05-integrar-seeders-e-migrations-ef-core.md
type: feature
description: >
  Integra a execução dos data seeders à configuração do AppServer e organiza a criação
  de DbContext em design time para os projetos de migrations.
pr: 5
---

## Contexto / Problema

Os data seeders possuem opções de configuração, mas o AppServer não as conectava ao registro de serviços nem executava o runner assíncrono. Os comandos do EF Core também dependiam da inicialização do host e falhavam ao localizar o `RegisterContext` ou a connection string.

## Objetivo

Usar as opções `DataSeeders` do AppServer para controlar os seeders e fornecer factories de design time por provider, compartilhando a leitura da configuração no contexto de migrations.

## Critérios de aceite

- O AppServer registra e inicializa os data seeders com as opções configuradas.
- O projeto SQL Server consegue criar migrations pelo EF Core CLI.
- Os projetos MySQL e Oracle possuem factories de design time alinhadas ao mesmo padrão.
- A documentação explica a configuração e a organização dos arquivos de migration.
