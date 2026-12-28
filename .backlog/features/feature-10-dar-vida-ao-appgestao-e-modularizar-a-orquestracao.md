---
name: feature-10-dar-vida-ao-appgestao-e-modularizar-a-orquestracao
file: feature-10-dar-vida-ao-appgestao-e-modularizar-a-orquestracao.md
type: feature
description: >
  Introduzir o frontend AppGestao e modularizar a integração entre a aplicação,
  o AppHost, os recursos do .NET Aspire e os serviços de infraestrutura.
pr: 9
---

# Dar Vida ao AppGestao e Modularizar a Orquestração do Aspire

## Contexto / Problema

O ambiente já possuía a infraestrutura de execução, mas ainda não tinha o novo
frontend de gestão integrado ao AppHost. Algumas decisões de persistência,
descoberta de perfil e configuração de autenticação também permaneciam
acopladas a pontos específicos da aplicação.

## Objetivo

Adicionar o frontend `AppGestao` com seus clientes de domínio e componentes
Razor, conectá-lo aos recursos do .NET Aspire e extrair registros reutilizáveis
para persistência, assinatura de tokens e resolução de perfis de execução.

## Critérios de aceite

- [x] O projeto `AppGestao` integra-se à solução e ao `AppHost`, com pipeline
      Razor Components e endpoints de saúde.
- [x] O frontend recebe referências de Redis, bancos de dados e `AppServer`,
      aguardando as dependências necessárias no Aspire.
- [x] A configuração de persistência e assinatura de tokens fica registrada por
      extensões reutilizáveis em `Application` e `Infrastructure`.
- [x] A resolução de perfil de execução é compartilhada pelos recursos do host
      por meio de `AppHost/ProjectLaunchProfileResolver.cs`.
- [ ] A documentação da PR registra os commits, métricas e repositórios
      atualizados após a publicação do changeset.

## Implementação

- Criado o projeto Blazor `AppGestao.Web`, com layout, navegação, página inicial,
  configuração de ambiente, health checks e cache distribuído.
- Adicionados clientes tipados para acesso, categorias, despesas, gráficos,
  imagens de perfil, lançamentos, receitas, saldos e usuários, além das
  abstrações compartilhadas de CRUD por usuário.
- Extraídos registros de serviços de aplicação, persistência e assinatura de
  tokens para módulos de injeção de dependência reutilizáveis.
- Adicionado `GestaoWebResourceConfigurator` para encapsular a composição do
  frontend com Redis, bancos de dados e `AppServer`.
- Reposicionado `ProjectLaunchProfileResolver` para a raiz do `AppHost`,
  mantendo o mesmo namespace e permitindo o compartilhamento entre os
  configuradores de recursos.

## Validação

- Build `Release` do projeto `AppGestao.Web` concluído com sucesso, sem
  warnings ou erros.
- O build `Debug` permanece condicionado à remoção de uma pasta de artefato
  local pré-existente em `AppGestao/bin/Debug/net10.0/AppGestao.Web`.

