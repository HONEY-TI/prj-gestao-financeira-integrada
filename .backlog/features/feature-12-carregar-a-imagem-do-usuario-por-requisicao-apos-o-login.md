# Carregar a imagem do usuário por requisição após o login

## Contexto / Problema
Ao realizar login, a imagem do usuário deve vir do servidor, e não de cache.

## Objetivo
Exibir sempre a imagem atual do usuário autenticado.

## Escopo
Angular (carregamento e estado da imagem) e AppServer (cabeçalhos do endpoint).

## Critérios de aceite
- [ ] Cada login dispara uma requisição ao endpoint da imagem.
- [ ] A imagem não é lida nem gravada em `localStorage`, `sessionStorage` ou IndexedDB.
- [ ] A resposta do endpoint envia `Cache-Control: no-store`.
- [ ] O logout descarta a imagem da memória.
- [ ] Ao trocar de usuário, a imagem anterior não aparece.
- [ ] Falha ou ausência de imagem exibe o avatar padrão, sem impedir o login.

## Questões em aberto
- [ ] A imagem também deve ser recarregada ao restaurar a sessão (F5 ou refresh token)?