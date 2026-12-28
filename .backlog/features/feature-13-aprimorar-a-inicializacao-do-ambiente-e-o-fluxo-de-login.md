---
name: feature-13-aprimorar-a-inicializacao-do-ambiente-e-o-fluxo-de-login
file: feature-13-aprimorar-a-inicializacao-do-ambiente-e-o-fluxo-de-login.md
type: feature
priority: High
size: M
estimate: 3
start: 2026-12-28
target: 2027-01-08
description: >
  Aprimorar a inicialização do ambiente de desenvolvimento e tornar consistentes
  os fluxos de autenticação por credenciais e Google no frontend Angular.
pr: 29
---

# Aprimorar a inicialização do ambiente e o fluxo de login

## Contexto / Problema

### Relatado

Foi solicitado agrupar em uma única feature os ajustes locais de inicialização do
ambiente e de autenticação do login.

### Confirmado no código

- O Dev Container executa uma tarefa de inicialização de submódulos ao abrir a
  pasta no VS Code; a tarefa usa `.vscode/init-tasks.sh`, que também inicializa
  o submódulo `.ai` e executa seu bootstrap.
- A configuração do submódulo `.ai` especifica `main` como branch.
- O repositório declara `.ai` como submódulo e fixa seu gitlink em um commit
  publicado nessa branch.
- As configurações do Dev Container removem a instalação de `docker.io` e o
  mount direto do socket Docker, e ajustam a declaração de um volume.
- Os fluxos de login por credenciais e Google passam pelo mesmo método de
  autenticação do componente, com aviso quando a autenticação falha.
- O componente do dashboard inicializa o gráfico durante a construção.

## Objetivo

Alinhar a inicialização do ambiente de desenvolvimento e consolidar o tratamento
dos resultados dos fluxos de login no frontend, preservando o acesso ao dashboard
após uma autenticação bem-sucedida.

## Escopo

### Incluído

- **Dev Container / VS Code**: configuração de containers, tarefas de abertura e
  inicialização de submódulos, incluindo o script executável de inicialização e
  o registro versionado do submódulo `.ai`.
- **Angular (`AppFrontend`)**: fluxos de login por credenciais e Google,
  apresentação de falhas de autenticação e inicialização do gráfico do dashboard.

### Fora do escopo

- Alterações no contrato ou nas regras de autenticação do AppServer.
- Alterações na política de identidade ou segurança do provedor Google.
- Mudanças funcionais nos dados ou na visualização do gráfico.

## Critérios de aceite

- [ ] Ao abrir a pasta no VS Code, a tarefa de inicialização configurada é
      executada no máximo uma vez por instância e o script versionado inicializa
      o submódulo `.ai` antes de executar o bootstrap.
- [ ] A configuração versionada do submódulo `.ai` aponta para a branch `main`.
- [ ] O gitlink do submódulo `.ai` aponta para um commit disponível em
      `origin/main`.
- [ ] A configuração do Dev Container continua declarando corretamente seus
      serviços e volumes sem depender do mount direto do socket Docker.
- [ ] Login por credenciais e login Google submetem a resposta autenticada ao
      serviço de autenticação e navegam ao dashboard após sucesso.
- [ ] Uma resposta não autenticada ou erro no login apresenta um aviso e não
      navega ao dashboard.
- [ ] O dashboard inicializa o gráfico ao ser criado.

## Questões em aberto

- Confirmar durante a revisão funcional que a forma de inicialização do Google
  Identity continua compatível com o botão exibido na tela de login.
