# Gestão Financeira Integrada

![.NET](https://img.shields.io/badge/.NET-10-512BD4?logo=dotnet&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-22-dd0031?logo=angular&logoColor=white)
![ASP.NET Core](https://img.shields.io/badge/ASP.NET_Core-10-512BD4)
![EF Core](https://img.shields.io/badge/EF_Core-multi--provider-512BD4)
![Redis](https://img.shields.io/badge/Redis-opcional-dc382d?logo=redis&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ed?logo=docker&logoColor=white)
![Aspire](https://img.shields.io/badge/.NET_Aspire-13-512BD4)

Aplicação para gestão financeira pessoal com cadastro de usuários, autenticação, categorias, receitas, despesas, lançamentos, saldos e gráficos. O repositório contém uma API ASP.NET Core, uma SPA Angular, uma interface Blazor/Razor .NET experimental (`AppGestao`) e recursos de orquestração local com .NET Aspire.

Este README descreve a implementação versionada no repositório. Para os detalhes por projeto e ambiente, consulte [`docs/07-projetos-e-ambientes.md`](docs/07-projetos-e-ambientes.md).

## Sumário

- [Visão geral](#visão-geral)
- [Arquitetura macro](#arquitetura-macro)
- [Arquitetura técnica por camada](#arquitetura-técnica-por-camada)
- [Ambiente de desenvolvimento](#ambiente-de-desenvolvimento)
- [Ambiente de produção](#ambiente-de-produção)
- [Tecnologias implementadas](#tecnologias-implementadas)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Funcionalidades](#funcionalidades)
- [API e autenticação](#api-e-autenticação)
- [Persistência e cache](#persistência-e-cache)
- [Observabilidade](#observabilidade)
- [Configuração](#configuração)
- [Execução local](#execução-local)
- [Build, testes e publicação](#build-testes-e-publicação)
- [Docker](#docker)
- [Segurança e pontos de atenção](#segurança-e-pontos-de-atenção)
- [Documentação relacionada](#documentação-relacionada)

## Visão geral

A solução separa a experiência web, a API e a aplicação de domínio. O caminho principal da aplicação é:

```text
Usuário
  -> Angular / AppGestao
  -> ASP.NET Core Controllers
  -> Serviços de aplicação
  -> Repositórios
  -> EF Core
  -> Banco configurado
```

O `AppServer` centraliza a API REST, autenticação JWT, cache, health checks, telemetria e os artefatos da SPA em produção. O `AppFrontend` é uma SPA Angular independente para desenvolvimento. O `AppGestao` é uma segunda superfície web baseada em Razor/Blazor Server, registrada no `AppHost` e integrada aos mesmos projetos de aplicação e infraestrutura.

## Arquitetura macro

```mermaid
flowchart LR
    Browser["Navegador"]

    subgraph Web["Camada web"]
        Angular["AppFrontend<br/>Angular 22"]
        Gestao["AppGestao<br/>Razor + Blazor Server"]
    end

    subgraph API["Camada de aplicação"]
        Server["AppServer<br/>ASP.NET Core 10"]
        Application["Application<br/>casos de uso, DTOs e Mapster"]
        Domain["Domain<br/>entidades e regras"]
    end

    subgraph Infrastructure["Infraestrutura"]
        Repository["Repository<br/>EF Core"]
        Mapping["Repository.Mapping"]
        Infra["Infrastructure"]
        DB[("SQLite, SQL Server,<br/>MySQL ou Oracle")]
        Redis[("Redis distribuído<br/>opcional")]
        S3["Amazon S3"]
        SMTP["Servidor SMTP"]
    end

    Aspire["AppHost<br/>.NET Aspire"]
    OTEL["OpenTelemetry<br/>traces, métricas e logs"]
    Migrations["Migrations + DataSeeders"]

    Browser --> Angular
    Browser --> Gestao
    Angular -->|"HTTP /api"| Server
    Gestao -->|"service discovery / HTTP"| Server
    Server --> Application
    Application --> Domain
    Application --> Repository
    Repository --> Mapping
    Mapping --> Infra
    Infra --> DB
    Server --> Redis
    Infra --> S3
    Infra --> SMTP
    Aspire -. orquestra .-> Angular
    Aspire -. orquestra .-> Gestao
    Aspire -. orquestra .-> Server
    Aspire -. referencia .-> Redis
    Server --> OTEL
    Migrations -. migra/esquema ou executa seed .-> DB
```

**Observações da implementação:**

- O frontend Angular chama a API pelo prefixo `/api`.
- O backend é responsável pela autenticação, autorização, persistência e integrações externas.
- O `AppGestao` compartilha `Application`, `Infrastructure`, `Repository` e configuração de dados.
- Redis é distribuído e opcional. Quando desativado, o backend usa `MemoryDistributedCache` e `OutputCache` em memória.
- O domínio financeiro não é exposto como processo independente: compõe a biblioteca usada pela API.

## Arquitetura técnica por camada

```mermaid
flowchart TD
    Request["HTTP request"]

    subgraph Host["AppServer"]
        Middleware["Middleware global<br/>cultura, CORS, autenticação,<br/>cache, SPA fallback"]
        Controller["Controllers"]
    end

    subgraph Application["Application"]
        Business["Business / serviços"]
        DTO["DTOs"]
        Mapster["Profiles Mapster"]
        CQRS["Handlers CQRS"]
    end

    subgraph Domain["Domain"]
        Entities["Entidades"]
        Rules["Regras e extensões"]
    end

    subgraph Persistence["Persistência"]
        Contracts["Contratos de repositório"]
        Repository["Implementações Repository"]
        Context["RegisterContext / EF Core"]
        Mapping["Mappings por provedor"]
    end

    subgraph External["Integrações"]
        Database[("Banco de dados")]
        Cache[("Redis / memória")]
        ObjectStorage["Amazon S3"]
        Email["SMTP"]
    end

    Request --> Middleware
    Middleware --> Controller
    Controller --> Business
    Business --> DTO
    Business --> Mapster
    Business --> CQRS
    CQRS --> Entities
    Business --> Rules
    Business --> Contracts
    Contracts --> Repository
    Repository --> Context
    Repository --> Mapping
    Context --> Database
    Middleware --> Cache
    Business --> ObjectStorage
    Business --> Email
```

### Responsabilidades principais

| Projeto | Responsabilidade |
| --- | --- |
| `AppServer` | Host da API, pipeline HTTP, segurança, Swagger, health checks, OpenTelemetry, cache e publicação da SPA. |
| `AppFrontend` | SPA Angular, roteamento, guards, interceptor HTTP, módulos de páginas e testes unitários/E2E. |
| `AppGestao` | Interface Razor/Blazor Server adicional, clientes HTTP por domínio e health checks. |
| `AppHost` | Orquestração Aspire, grupos de recursos, referências de serviço, bancos e Redis externo configurável. |
| `src/Domain` | Entidades e regras financeiras independentes de transporte e infraestrutura. |
| `src/Application` | DTOs, serviços de aplicação, autenticação, criptografia, Mapster e handlers CQRS. |
| `src/Repository` | Implementações de acesso a dados e contratos de persistência. |
| `src/Repository.Mapping` | Mapeamentos EF Core e seleção de tipos conforme o provedor. |
| `src/Infrastructure` | DbContexts, provedores EF Core, S3, e-mail e configuração do pool de persistência. |
| `src/CrossCutting` | Serviços transversais e dependências compartilhadas. |
| `src/GlobalException` | Handler global de exceções e transformação em respostas HTTP consistentes. |
| `migrations/` | Projetos de migration por SQL Server, MySQL e Oracle, além de seeders de dados. |
| `xUnit.Test` | Testes do backend e de integração dos componentes registrados na solução. |

## Ambiente de desenvolvimento

O repositório suporta dois modos: processos separados e orquestração .NET Aspire.

### Processo separado

```mermaid
sequenceDiagram
    autonumber
    actor User as Desenvolvedor
    participant Angular as Angular dev server :4201
    participant Proxy as proxy.conf.cjs
    participant API as AppServer :5488
    participant Cache as Memória ou Redis
    participant DB as SQLite / SQL Server / InMemory

    User->>Angular: npm run start:default
    User->>API: dotnet run --launch-profile development
    Angular->>Proxy: /api/*
    Proxy->>API: encaminha HTTP
    API->>Cache: cache distribuído ou memória
    API->>DB: EF Core pelo Database:Provider
    API-->>Angular: JSON / códigos HTTP
    Angular-->>User: SPA atualizada
```

No modo separado:

- a API usa HTTP `5488` e HTTPS `7309`;
- o Angular usa `4201`;
- o proxy prioriza `services__server__https__0`, `services__server__http__0`, `API_URL` e `http://localhost:5489`;
- Redis pode ser desativado com `Features__Redis__Enabled=false`;
- Swagger, `/health`, `/health/details` e `/health-ui` ficam disponíveis em Development.

### Topologia Aspire

```mermaid
flowchart TD
    CLI["dotnet run --project AppHost"]

    subgraph Aspire["AppHost / dashboard Aspire"]
        DatabaseGroup["Grupo database"]
        RedisGroup["Grupo redis-cache"]
        ServerResource["Recurso server"]
        AngularResource["Recurso frontend"]
        GestaoResource["Recurso gestao"]
    end

    SQLite[("SQLite")]
    SQLServer[("SQL Server")]
    Redis[("Redis externo configurável")]
    API["AppServer"]
    Angular["Angular dev server"]
    Gestao["AppGestao Razor/Blazor"]
    Browser["Navegador"]

    CLI --> DatabaseGroup
    CLI --> RedisGroup
    CLI --> ServerResource
    CLI --> AngularResource
    CLI --> GestaoResource

    DatabaseGroup --> SQLite
    DatabaseGroup --> SQLServer
    RedisGroup --> Redis

    Redis -->|"referência + WaitFor"| ServerResource
    SQLite -->|"referência"| ServerResource
    SQLServer -->|"referência"| ServerResource
    ServerResource --> API

    API -->|"service discovery"| AngularResource
    API -->|"service discovery + WaitFor"| GestaoResource
    AngularResource --> Angular
    GestaoResource --> Gestao
    Browser --> Angular
    Browser --> Gestao
    Angular -->|"proxy /api"| API
    Gestao -->|"clientes HTTP"| API
```

O `AppHost` registra Redis externo por padrão em devcontainer ou quando executado em container. Também registra referências aos recursos SQLite e SQL Server, o servidor ASP.NET Core, o servidor Angular e o `AppGestao`.

## Ambiente de produção

### Publicação integrada implementada no AppServer

Esta é a topologia de produção suportada diretamente pelo projeto:

```mermaid
flowchart LR
    Developer["Release pipeline"]
    FrontendSrc["AppFrontend/src"]
    AngularBuild["npm ci + npm run build"]
    Dist["AppFrontend/dist/browser"]
    Copy["PublishFrontend target"]
    Wwwroot["AppServer/wwwroot"]
    AppServer["AppServer.dll"]
    Browser["Navegador"]
    API["Controllers /api"]
    SPA["Static files + index.html fallback"]
    DB[("Banco persistente")]
    Redis[("Redis, se habilitado")]
    S3["Amazon S3"]
    SMTP["SMTP"]

    Developer --> AngularBuild
    FrontendSrc --> AngularBuild
    AngularBuild --> Dist
    Dist --> Copy
    Copy --> Wwwroot
    Wwwroot --> AppServer
    Developer -->|"dotnet publish"| AppServer
    Browser -->|"mesma origem"| AppServer
    AppServer --> API
    AppServer --> SPA
    API --> DB
    API --> Redis
    API --> S3
    API --> SMTP
```

O target `BuildFrontend` do `AppServer` instala as dependências e gera o bundle Angular. O target `PublishFrontend` copia `AppFrontend/dist/browser` para `wwwroot`. Em Production, a API:

- serve arquivos estáticos;
- usa `index.html` como fallback da SPA;
- expõe os controllers em `/api`;
- não habilita Swagger nem Health Checks UI;
- desabilita o Swagger de desenvolvimento.

### Topologia Docker disponível

O repositório contém `.docker/Dockerfile` e um Compose para publicar `AppServer` com HTTP/HTTPS. O Dockerfile atual realiza o publish integrado e usa `dotnet AppServer.dll` na imagem runtime.

```mermaid
flowchart LR
    Compose["Docker Compose"]
    Runtime["Container AppServer"]
    Volume[("sqlite-data")]
    Config["appsettings.json montado"]
    Cert["cert.pem + key.pem"]
    Host8080["Porta 5488"]
    Host8443["Porta 7309"]
    Browser["Navegador"]

    Compose --> Runtime
    Config --> Runtime
    Cert --> Runtime
    Volume --> Runtime
    Runtime --> Host8080
    Runtime --> Host8443
    Browser --> Host8080
    Browser --> Host8443
```

Antes de usar o Compose em produção, revise o arquivo `appsettings` montado, a rede externa, os certificados, o volume persistente e os provedores de banco. O Compose atual não substitui uma estratégia de migrations, backups, TLS, gerenciamento de segredos ou alta disponibilidade.

## Tecnologias implementadas

| Área | Tecnologias |
| --- | --- |
| Backend | .NET 10, ASP.NET Core, Minimal Hosting, Web API, EF Core |
| Frontend | Angular 22, TypeScript, RxJS, Angular Material, Bootstrap, ng-charts |
| Interface alternativa | Razor Components, Blazor Server, .NET 10 |
| Arquitetura | separação por camadas, DI, Mapster, CQRS, repositórios |
| Persistência | InMemory, SQLite, SQL Server, MySQL, Oracle |
| Cache | Redis distribuído, Memory Distributed Cache, Output Cache |
| Segurança | JWT Bearer, certificados X509, refresh token, CORS por lista de origens |
| Integrações | Amazon S3, SMTP, Google Sign-In |
| Observabilidade | OpenTelemetry, OTLP, Health Checks, Health Checks UI |
| Orquestração | .NET Aspire 13 |
| Testes | xUnit, Jasmine/Karma, Playwright |
| Empacotamento | Docker, Docker Compose, npm e MSBuild |

## Estrutura do repositório

| Caminho | Responsabilidade |
| --- | --- |
| `AppServer/` | API, controllers, pipeline HTTP, health checks e SPA publicada. |
| `AppFrontend/` | SPA Angular. |
| `AppGestao/` | Interface Razor/Blazor Server. |
| `AppHost/` | Composition root do .NET Aspire. |
| `src/Domain/` | Modelo financeiro e regras do domínio. |
| `src/Application/` | Casos de uso, DTOs, autenticação e serviços. |
| `src/Repository/` | Repositórios EF Core. |
| `src/Repository.Mapping/` | Mapeamentos e tipos por provedor. |
| `src/Infrastructure/` | Contextos, banco, S3 e e-mail. |
| `src/CrossCutting/` | Configuração e serviços transversais. |
| `src/GlobalException/` | Middleware global de exceções. |
| `migrations/` | Seeders e migrations por banco. |
| `xUnit.Test/` | Testes automatizados do backend. |
| `docs/` | Inventário, arquitetura, plano de evolução e ambientes. |
| `.docker/` | Dockerfile, Compose, nginx, certificados e configuração. |

## Funcionalidades

- cadastro e login de usuários;
- login Google;
- recuperação e alteração de senha;
- manutenção de categorias;
- cadastro de receitas e despesas;
- consulta de lançamentos por período;
- saldos por ano e mês;
- gráficos financeiros;
- perfil do usuário;
- upload e manutenção de imagem de perfil;
- dashboard protegida por autenticação;
- refresh token no Angular;
- health checks e telemetria.

## API e autenticação

Todas as rotas REST principais usam o prefixo `/api` e URLs em minúsculas.

| Grupo | Rotas principais |
| --- | --- |
| Acesso | `/api/acesso/signin`, `/api/acesso/signinwithgoogle`, `/api/acesso/recoverypassword`, `/api/acesso/refreshtoken/{refreshToken}` |
| Usuários | `/api/usuario` |
| Categorias | `/api/categoria` |
| Despesas | `/api/despesa` |
| Receitas | `/api/receita` |
| Lançamentos | `/api/lancamento/{anoMes}` |
| Saldos | `/api/saldo/byano/{ano}`, `/api/saldo/bymesano/{anoMes}` |
| Gráficos | `/api/graficos/bar/{ano}` |
| Imagem de perfil | `/api/imagemperfilusuario` |

### Fluxo de autenticação no frontend

```mermaid
sequenceDiagram
    autonumber
    actor User as Usuário
    participant Guard as AuthGuard
    participant Interceptor as HTTP Interceptor
    participant API as AppServer
    participant Storage as TokenStorageService

    User->>Guard: acessa rota protegida
    Guard->>Storage: verifica autenticação local
    alt sessão válida
        Guard-->>User: permite navegação
    else sem sessão
        Guard-->>User: redireciona para login
    end

    User->>Interceptor: operação financeira
    Interceptor->>Storage: obtém access token
    Interceptor->>API: Authorization: Bearer token
    alt token válido
        API-->>Interceptor: recurso solicitado
    else 401
        Interceptor->>API: refresh token
        API-->>Interceptor: novos tokens
        Interceptor->>Storage: salva nova sessão
        Interceptor->>API: repete requisição
        API-->>User: resposta final
    end
```

O `AuthGuard` protege a navegação da SPA, mas não substitui a autorização do servidor. Os endpoints protegidos continuam dependendo do JWT validado pelo ASP.NET Core.

### Fluxo de controle e validação do refresh token

O refresh token não é usado apenas como uma string aleatória: o backend cria uma sessão persistida no banco, relaciona essa sessão ao usuário e aplica **rotação** a cada renovação.

```mermaid
sequenceDiagram
    autonumber
    actor User as Usuário
    participant Page as Angular
    participant Storage as TokenStorageService
    participant Interceptor as HTTP Interceptor
    participant API as AcessoController
    participant Business as AcessoBusinessImpl
    participant Repository as AcessoRepositorioImpl
    participant DB as RefreshTokenSession

    User->>Page: entra ou acessa sessão existente

    alt login por credenciais ou Google
        Page->>API: POST sign-in
        API->>Business: validar credenciais
        Business->>Business: gerar JWT de refresh
        Business->>Business: criptografar refresh token
        Business->>Business: SHA-256 da representação armazenada
        Business->>DB: criar sessão com hash, verificador e expiração
        Business-->>API: access token + refresh token
        API-->>Page: AuthenticationDto
        Page->>Storage: access token em localStorage
        Page->>Storage: refresh token em cookie
    end

    Page->>Interceptor: requisição protegida
    Interceptor->>Storage: ler access token
    Interceptor->>API: Authorization: Bearer access token

    alt access token válido
        API-->>Interceptor: resposta protegida
    else HTTP 401
        Interceptor->>Storage: ler refresh token

        alt refresh token ausente
            Interceptor->>Storage: limpar sessão
            Storage-->>Page: redirecionar para login
        else refresh disponível
            Interceptor->>API: POST /api/acesso/refreshtoken/{refreshToken}
            API->>Business: validar e rotacionar sessão
            Business->>Business: calcular SHA-256 do refresh informado
            Business->>Repository: buscar sessão pelo hash
            Repository->>DB: consultar sessão e Acesso
            DB-->>Repository: sessão encontrada ou inexistente

            alt sessão inexistente
                Business->>Repository: verificar formato legado do token
                Repository-->>Business: Acesso legado ou inexistente
                alt token legado válido
                    Business->>Repository: revogar refresh legado
                    Business->>DB: criar nova sessão
                else token legado inválido
                    Business-->>API: RefreshTokenInvalidoException
                end
            else sessão encontrada
                Business->>Business: validar usuário do access autenticado
                Business->>Business: validar RevokedAt e ExpiresAt
                Business->>Business: verificar criptografia do token
                Business->>Business: validar assinatura, issuer, audience e expiração
            end

            alt validação inválida
                Business->>Repository: revogar sessão
                Business-->>API: 401 / RefreshTokenInvalidoException
                API-->>Interceptor: falha
                Interceptor->>Storage: limpar access e refresh tokens
                Storage-->>Page: sessão encerrada
            else validação válida
                Business->>Business: gerar novo refresh token
                Business->>Repository: substituir hash e verificador da sessão
                Business->>Repository: renovar ExpiresAt
                Business->>Business: gerar novo access token com sid da sessão
                Business-->>API: novos access e refresh tokens
                API-->>Interceptor: AuthenticationDto
                Interceptor->>Storage: substituir access token
                Interceptor->>Storage: substituir refresh token
                Interceptor->>API: repetir a requisição original
                API-->>Page: resposta final
            end
        end
    end
```

#### Controle de sessão no frontend

- O access token fica em `localStorage` na chave `@access-token`.
- O refresh token fica em cookie `_gi_refresh_token`, com `SameSite=Lax`, `path=/` e validade máxima de 365 dias.
- A implementação reconhece também cookies legados usados por versões anteriores.
- `isAuthenticated()` usa o access token atualmente mantido pelo serviço; o JWT não é validado criptograficamente no navegador.
- Na inicialização, `autoLogin()` decodifica o payload para verificar a expiração local:
  - access válido: restaura a sessão;
  - access expirado: remove o access token e tenta renovar com o refresh;
  - refresh ausente ou inválido: limpa a sessão e volta ao login.
- O interceptor compartilha uma única chamada de refresh durante a janela em que várias requisições recebem 401. Após o retorno, todas repetem a requisição original com o novo access token.

#### Controle de sessão no backend

Cada `RefreshTokenSession` registra:

| Campo | Finalidade |
| --- | --- |
| `AcessoId` | associa a sessão ao usuário |
| `TokenHash` | permite localizar a sessão sem buscar pelo valor íntegro do token |
| `TokenVerifier` | permite verificar a correspondência criptográfica do refresh recebido |
| `ExpiresAt` | define a expiração da sessão |
| `RevokedAt` | identifica sessão revogada |
| `Id` | vira o claim `sid` do access token |

A validação atual confirma em conjunto:

1. o hash SHA-256 corresponde a uma sessão persistida;
2. a sessão não está revogada;
3. `ExpiresAt` ainda não passou;
4. o token é válido pela criptografia da aplicação;
5. JWT, issuer, audience, chave de assinatura e lifetime são válidos;
6. o `sub` do refresh, quando presente, corresponde ao usuário da sessão;
7. o usuário associado ao access autenticado, quando informado, corresponde ao usuário da sessão.

Durante a renovação, o mesmo `RefreshTokenSession` é rotacionado:

- gera-se um novo JWT de refresh;
- calcula-se um novo hash;
- atualiza-se o verificador;
- renova-se `ExpiresAt`;
- gera-se um novo access token contendo o mesmo `sid`.

Uma falha ou incompatibilidade revoga a sessão. O endpoint `/api/acesso/RevokeToken`, protegido por JWT, recebe o claim `sid` do access token e revoca somente aquela sessão. Quando o `sid` não está disponível, o backend revoga todas as sessões do usuário.

Há compatibilidade temporária com refresh tokens legados que permanecem armazenados diretamente no campo `RefreshToken` do `Acesso`. Nesse caso, o backend valida o token contra o usuário, revoga o valor legado e cria uma nova sessão persistida.

#### Limites e consistência

- O cookie de refresh não usa `HttpOnly`: o JavaScript Angular precisa ler o token para executar o refresh. Por isso, a aplicação deve considerar o cookie um material sensível sujeito a XSS.
- O access token fica no `localStorage`, o que também o torna acessível a scripts executados na página.
- A rotação substitui o hash/verificador da sessão existente; o valor anterior deixa de ser encontrado, mas não recebe um novo `RevokedAt` próprio.
- A proteção contra refresh concorrente no frontend é uma coordenação por interceptor. Requisições simultâneas fora dessa instância exigem controle adicional no banco ou uma estratégia de estado concorrente no servidor.
- O fallback legado é uma compatibilidade de migração e não deve substituir a criação e rotação da sessão persistida.

## Persistência e cache

O provedor é selecionado pela chave `Database:Provider`:

- `InMemory`;
- `Sqlite`;
- `SqlServer`;
- `MySql`;
- `Oracle`.

As connection strings são obtidas pelo ASP.NET Core por `GetConnectionString`. Os nomes reconhecidos pelas implementações incluem `SqliteConnectionString`, `SqlServerConnectionString`, `MySqlConnectionString`, `OracleConnectionString` e `SqlConnectionString`.

Redis é controlado por `Features:Redis:Enabled`. Quando habilitado:

- usa Redis Distributed Cache;
- usa Redis Output Cache;
- espera uma conexão `cache` fornecida pelo ambiente ou pelo Aspire.

Quando desabilitado:

- usa `AddDistributedMemoryCache`;
- usa Output Cache em memória;
- não depende de servidor Redis.

Em banco relacional, migrations e seeds devem ser tratados como etapas controladas de release. O startup cria o banco via `EnsureCreatedAsync`; isso não substitui uma estratégia completa de migrations em produção.

## Observabilidade

A API registra:

- health check `self` e `/alive`;
- health check `/health`;
- métricas ASP.NET Core, HTTP Client e Runtime;
- traces ASP.NET Core e HTTP;
- resource name e `deployment.environment.name`;
- exportador OTLP quando `OTEL_EXPORTER_OTLP_ENDPOINT` estiver configurado;
- Health Checks UI em Development.

Em Development, o tracing usa amostragem configurada ou `1.0`. Em Production, o padrão da implementação é `0.1`, salvo override por `Telemetry:Tracing:SamplingRatio`.

## Configuração

Principais configurações da API:

| Chave | Uso |
| --- | --- |
| `ASPNETCORE_ENVIRONMENT` | seleciona Development ou Production |
| `Database:Provider` | seleciona EF Core/InMemory |
| `ConnectionStrings:<nome>` | connection strings por banco e Redis |
| `Features:Redis:Enabled` | ativa cache Redis ou cache em memória |
| `Telemetry:Enabled` | habilita OpenTelemetry |
| `Telemetry:Tracing:SamplingRatio` | amostra entre `0` e `1` |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | ativa exportador OTLP |
| `TokenConfigurations` | issuer, audience e parâmetros JWT |
| `CryptoConfigurations` | criptografia da aplicação |
| `AmazonS3Configurations` | integração S3 |
| `EmailConfigurations` | integração SMTP |

Exemplos de substituição por variáveis de ambiente:

```bash
Database__Provider=SqlServer
ConnectionStrings__SqlServerConnectionString='...'
Features__Redis__Enabled=true
ConnectionStrings__cache='redis-host:6379,password=...'
Telemetry__Enabled=true
OTEL_EXPORTER_OTLP_ENDPOINT='http://collector:4317'
```

Em produção, use secret manager, variável de ambiente ou secret mount. Não mantenha credenciais reais em `appsettings.json`, Compose ou Dockerfiles.

## Execução local

Pré-requisitos:

- .NET SDK 10;
- Node.js 20+ compatível com Angular 22;
- npm;
- Docker opcional;
- Redis opcional.

Restaurar a solução:

```bash
dotnet restore prj-gestao-financeira-integrada.slnx
```

API e frontend em processos separados:

```bash
# Linux/macOS
Features__Redis__Enabled=false \
dotnet run --project AppServer/AppServer.csproj --launch-profile development
```

Em um segundo terminal:

```bash
cd AppFrontend
npm ci
API_URL=http://localhost:5488 npm run start:default
```

No PowerShell:

```powershell
$env:Features__Redis__Enabled = "false"
dotnet run --project AppServer/AppServer.csproj --launch-profile development
```

```powershell
cd AppFrontend
$env:API_URL = "http://localhost:5488"
npm ci
npm run start:default
```

Endereços locais:

- SPA Angular: `http://localhost:4201`;
- API HTTP: `http://localhost:5488`;
- API HTTPS: `https://localhost:7309`;
- Swagger: `http://localhost:5488/swagger`;
- Health: `http://localhost:5488/health`;
- Aspire: dashboard exibido pelo próprio AppHost.

Com .NET Aspire:

```bash
dotnet run --project AppHost/AppHost.csproj
```

## Build, testes e publicação

Build da solução/API:

```bash
dotnet build AppServer/AppServer.csproj --configuration Release
dotnet test xUnit.Test/xUnit.Test.csproj
```

O build Release do `AppServer` executa o build Angular e inclui o dist no publish.

Frontend:

```bash
cd AppFrontend
npm ci
npm run build
npm run lint:check
npm test
npm run e2e
```

Scripts Playwright disponíveis:

- `npm run e2e`;
- `npm run e2e:mock`;
- `npm run e2e:integration`;
- `npm run e2e:apphost`.

Publicação integrada:

```bash
dotnet publish AppServer/AppServer.csproj \
  --configuration Release \
  --output ./publish
```

Publicação como Docker:

```bash
docker compose -f .docker/docker-compose.yml build
docker compose -f .docker/docker-compose.yml up -d
```

## Docker

Os arquivos principais estão em `.docker/`:

| Arquivo | Função |
| --- | --- |
| `Dockerfile` | Multi-stage: Node para o toolchain Angular, SDK .NET para publish e runtime ASP.NET |
| `docker-compose.yml` | Container único da API com SPA integrada |
| `config/appsettings.json` | Configuração montada no container |
| `config/appsettings.Development.json` | Configuração alternativa de desenvolvimento |
| `certs/` | Certificados locais de teste |
| `nginx.conf` | Modelo de proxy frontal, não usado pelo Compose atual |

No container:

- ASPNETCORE roda em HTTP `5488` e HTTPS `7309`;
- `sqlite-data` pode persistir o banco SQLite;
- `appsettings.json` é montado somente leitura;
- chaves DataProtection são armazenadas em `tmpfs`;
- o Compose usa uma rede externa existente.

O Compose atual depende de recursos externos e deve ser validado antes de usar a topologia em produção. Em particular, valide rede, volume, certificados, connection string, migrations, Redis e rotas `/api`.

## Segurança e pontos de atenção

- a `AuthGuard` Angular melhora navegação, mas não é uma fronteira de segurança;
- todas as operações protegidas devem ser validadas no servidor pelo JWT;
- não use InMemory como banco principal de produção;
- não versionar tokens JWT, credenciais SMTP/S3, connection strings ou certificados privados;
- revisar se chaves e credenciais antigas já existentes precisam ser rotacionadas;
- configurar HTTPS, proxy confiável e headers de forwarding em produção;
- não expor Swagger, Health Checks UI ou dados detalhados sem controle de acesso;
- validar CORS, pois a lista atual mistura origens HTTP/HTTPS e localhost;
- migrations relacionais devem preceder o deploy da nova versão;
- backups, restore e rollback devem existir para SQL Server, MySQL, Oracle ou SQLite externo;
- Redis é requisito funcional apenas quando `Features:Redis:Enabled=true`;
- o diretório `.docker/config` e `AppServer/appsettings*.json` devem ser tratados como superfícies de configuração sensível.

## Documentação relacionada

- [`docs/01-inventario.md`](docs/01-inventario.md) — inventário dos componentes atuais;
- [`docs/02-arquitetura-atual.md`](docs/02-arquitetura-atual.md) — arquitetura observada antes da evolução;
- [`docs/03-plano-refatoracao.md`](docs/03-plano-refatoracao.md) — plano de refatoração;
- [`docs/04-arquitetura-destino.md`](docs/04-arquitetura-destino.md) — arquitetura alvo;
- [`docs/05-mapeamento-componentes.md`](docs/05-mapeamento-componentes.md) — mapeamento de componentes;
- [`docs/06-validacao.md`](docs/06-validacao.md) — critérios e validações;
- [`docs/07-projetos-e-ambientes.md`](docs/07-projetos-e-ambientes.md) — projetos, ambiente de desenvolvimento e produção.
