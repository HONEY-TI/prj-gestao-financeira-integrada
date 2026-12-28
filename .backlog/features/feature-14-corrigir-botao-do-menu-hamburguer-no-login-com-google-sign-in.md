---
name: feature-14-corrigir-botao-do-menu-hamburguer-no-login-com-google-sign-in
file: feature-14-corrigir-botao-do-menu-hamburguer-no-login-com-google-sign-in.md
type: hotfix
priority: Urgent
issue: https://github.com/HONEY-TI/prj-gestao-financeira-integrada/issues/27
size: M
estimate: 3
start: 2026-12-28
target: 2027-01-08
description: >
  Corrigir o comportamento do botão do menu hambúrguer ao autenticar com Google Sign-In
  no frontend Angular.
---

# Corrigir botão do menu hambúrguer no login com Google Sign-In

## Contexto / Problema

### Relatado

Ao fazer login com Google Sign-In, o botão do menu hambúrguer (navbar-toggler) apresenta
comportamento incorreto. O relato não detalhou se o botão aparece indevidamente, fica sobreposto
ou deixa de abrir/fechar o menu.

### Confirmado no código

- O botão do menu hambúrguer está em `AppFrontend/src/app/core/layout/layout.component.html`
  (`.navbar-toggler.menu-toggle`) e alterna `isOffcanvasOpen` por `toggleOffcanvas()`.
- `layout.component.scss` oculta `.menu-toggle` em viewports `>= 992px` e o mantém visível em
  viewports menores; o painel `.app-menu` usa a classe `menu-open`.
- A página de login não usa `app-layout`; o layout aparece nas páginas internas, como o
  dashboard para o qual o login navega.
- O login Google usa `AuthGoogleService.handleGoogleLogin()`, que chama
  `google.accounts.id.renderButton` sobre o elemento `.g_signin`, o mesmo contêiner do botão
  personalizado `#googleSignInButton`.
- Após autenticação Google, `LoginComponent.navigateAfterSuccessfulLogin()` navega para
  `/dashboard`.
- Não existe vínculo direto no código entre a autenticação Google e o estado `isOffcanvasOpen` do
  layout; a causa do sintoma depende da reprodução no navegador.

## Objetivo

Garantir que o botão do menu hambúrguer funcione conforme o viewport após o login com Google
Sign-In, sem interferir no fluxo de autenticação.

## Escopo

- Incluído: `AppFrontend` (login Google, layout e estilos responsivos do menu).
- Fora do escopo: AppServer, regras de autenticação no backend e provedor Google.

## Critérios de aceite

- [ ] Após autenticar com Google Sign-In, o botão do menu hambúrguer segue o comportamento
      responsivo esperado (oculto em desktop e visível em mobile).
- [ ] Em viewport mobile, abrir e fechar o menu pelo botão hambúrguer funciona após o login
      Google, sem sobreposição do botão do Google.
- [ ] O login com Google continua concluindo a autenticação e navegando ao dashboard.
- [ ] O login por credenciais mantém o comportamento existente.

## Questões em aberto

- Qual é o sintoma exato no botão do menu hambúrguer após o Google Sign-In: aparece em tela
  desktop, fica sobreposto, não abre/fecha o menu ou desaparece?
- Em qual viewport e navegador o problema foi reproduzido?
- Ocorre apenas com Google Sign-In ou também com o login por credenciais?
