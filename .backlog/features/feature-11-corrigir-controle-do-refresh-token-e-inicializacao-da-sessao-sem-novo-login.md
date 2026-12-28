---
name: feature-11-corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login
file: feature-11-corrigir-controle-do-refresh-token-e-inicializacao-da-sessao-sem-novo-login.md
type: feature
description: >
  Corrigir o controle do refresh token e a inicialização da sessão Angular para
  restaurar sessões válidas sem exigir novo login e encaminhar sessões inválidas
  ao fluxo de autenticação.
pr: 11
---

## Contexto / Problema

### Relatado

Na inicialização da SPA, o usuário deve continuar autenticado quando o refresh
token ainda for válido. Um novo login só deve ser exigido quando não houver uma
sessão restaurável ou quando a renovação falhar.

### Confirmado no código

- O `APP_INITIALIZER` executa `AuthService.autoLogin()` antes da inicialização da
  aplicação.
- Um access token não expirado é reutilizado e a sessão é encaminhada ao
  dashboard.
- Um access token expirado é removido, enquanto o refresh token armazenado é
  enviado ao endpoint `POST /api/Acesso/refreshToken/{refreshToken}` para obter
  novos tokens.
- O backend valida o refresh token por meio de `AcessoController` e retorna uma
  nova autenticação ou uma falha.
- A rota inicial anteriormente exibia o login diretamente; a alteração local
  passa a protegê-la com `AuthGuard` e a exibir o dashboard para sessões
  autenticadas.
- O `AuthGuard` redireciona sessões não autenticadas para `/login`, evitando o
  redirecionamento circular para a rota inicial.
- A leitura do refresh token precisa aceitar o cookie atual e os nomes usados
  por versões anteriores; o cookie legado `refresh-token` era removido, mas
  não era lido, impedindo a renovação em sessões já persistidas nesse formato.

## Objetivo

Garantir que a aplicação restaure a sessão durante a inicialização usando o
access token ainda válido ou renovando-o com o refresh token válido, sem exigir
novo login. Quando a sessão não puder ser restaurada, o usuário deve ser levado
ao fluxo de login de forma determinística.

## Escopo

### Incluído

- **Angular (`AppFrontend`)**: inicialização da autenticação, persistência dos
  tokens, rota inicial e `AuthGuard`.
- **AppServer**: integração com o endpoint de refresh já existente e parâmetros
  de expiração do token no ambiente de desenvolvimento, quando necessário para
  validar o fluxo.
- **Testes**: cenários de restauração com access token válido, renovação com
  access token expirado, ausência de refresh token e falha na renovação.

### Fora do escopo

- Alteração do contrato de login ou do formato dos tokens.
- Criação de um novo provedor de identidade.
- Alteração da política de segurança do refresh token no banco de dados.
- Uso do `AuthGuard` como substituto da autorização no backend.

## Critérios de aceite

- [ ] Com access token não expirado, a aplicação inicializa a sessão e abre o
      dashboard sem chamar o login.
- [ ] Com access token expirado e refresh token válido, a aplicação solicita a
      renovação, persiste os novos tokens e abre o dashboard sem novo login.
- [ ] Quando o refresh token estiver ausente, a sessão é limpa e o usuário é
      encaminhado para `/login`.
- [ ] Quando o backend rejeitar o refresh token (expirado, revogado, usuário
      inativo ou incompatível), revoga a sessão correspondente; o frontend
      remove os tokens locais e encaminha o usuário para `/login`.
- [ ] A rota `/` usa o `AuthGuard` e abre o dashboard para uma sessão
      autenticada.
- [ ] Uma tentativa de acessar uma rota protegida sem sessão redireciona para
      `/login`, sem loop de navegação.
- [ ] O logout envia o refresh token do cookie para revogar a sessão específica
      mesmo sem access token e remove os tokens locais após a tentativa.
- [ ] Várias respostas 401 simultâneas geram uma única chamada de refresh.
- [ ] Cada requisição é repetida no máximo uma vez após a renovação.
- [ ] Refresh recusado encerra a sessão e redireciona para o login.
- [ ] Falha de rede no refresh não apaga a sessão.
- [x] A expiração em desenvolvimento pode ser testada sem esperar a tolerância padrão de 5 minutos.
- [x] O E2E real inicia o AppHost em `Development` e usa o Aspire para controlar AppServer e frontend; o AppServer usa SQL Server (sem EF InMemory), e o frontend/navegador aguardam `/alive` depois que o banco inicializa.
- [x] O E2E confirma a persistência da sessão de refresh no banco: após rotacionar o refresh token, uma nova renovação deve retornar sucesso mesmo depois da expiração original.
