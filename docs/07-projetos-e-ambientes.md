# Projetos e ambientes de execução

Este documento descreve como os projetos da solução se relacionam e como são usados em desenvolvimento e produção. Ele complementa o [README principal](../README.md): o README apresenta o sistema; este guia detalha composição, configuração e operação por ambiente.

## 1. Mapa da solução

```mermaid
flowchart LR
    Browser["Navegador"]
    Angular["AppFrontend<br/>Angular SPA"]
    Proxy["Proxy de desenvolvimento<br/>/api"]
    Server["AppServer<br/>ASP.NET Core"]
    App["Application"]
    Domain["Domain"]
    Repositories["Repository<br/>Repository.Mapping"]
    Infrastructure["Infrastructure"]
    Database[("EF Core<br/>provedor selecionado")]
    Redis[("Redis<br/>cache distribuído")]
    S3["Amazon S3"]
    AppHost["AppHost<br/>.NET Aspire"]
    Migrations["migrations"]
    Tests["xUnit.Test"]

    Browser --> Angular
    Angular --> Proxy
    Proxy --> Server
    Server --> App
    App --> Domain
    App --> Repositories
    Repositories --> Infrastructure
    Infrastructure --> Database
    Server --> Redis
    Infrastructure --> S3
    AppHost -. orquestra .-> Angular
    AppHost -. orquestra .-> Server
    AppHost -. registra .-> Redis
    Migrations -. cria/atualiza esquema .-> Database
    Tests -. valida .-> Server
    Tests -. valida .-> App
```

O fluxo normal de uma operação financeira começa em uma página Angular, passa pelo `HttpClient` e pelo proxy `/api`, chega a um controller ASP.NET Core e segue para os serviços da camada `Application`. A persistência é acessada por repositórios e contextos EF Core. O `AppHost` é o composition root da execução distribuída local; não substitui as responsabilidades dos projetos de domínio nem é o processo que publica a SPA.

## 2. Responsabilidade e uso de cada projeto

| Projeto ou pasta | Responsabilidade técnica | Desenvolvimento | Produção |
| --- | --- | --- | --- |
| `AppHost/` | Orquestra processos com .NET Aspire, service discovery e dependências externas. | Entrada conveniente para executar API, servidor Angular e integração Redis em conjunto. | Não é o host de produção descrito pelo `AppServer`; use-o somente se a implantação for deliberadamente baseada em Aspire e configurada para esse fim. |
| `AppServer/` | Host ASP.NET Core: controllers, autenticação/autorização, pipeline, cache, health checks e integração dos serviços. | Executado com o perfil `development`; Swagger e health UI de desenvolvimento são habilitados. | Hospeda a API. Em `Production`, também serve os arquivos Angular copiados para `wwwroot` e usa fallback para `index.html`. |
| `AppFrontend/` | SPA Angular, páginas, rotas, serviços HTTP, componentes e testes de navegador. | `ng serve` em `4201`; `proxy.conf.cjs` encaminha `/api` ao backend. | `npm run build` gera `dist/browser`; o build de `AppServer` copia o resultado para `AppServer/wwwroot`. |
| `src/Application/` | Serviços de aplicação, DTOs, contratos e coordenação dos casos de uso. | Referenciada pelo host e pelos testes. | Compilada dentro da API; não é executada como processo separado. |
| `src/Domain/` | Modelo e regras do domínio financeiro. | Referenciada pela camada de aplicação e testes. | Compilada como biblioteca do backend. |
| `src/Repository/` | Acesso a dados e implementações de repositórios. | Usa o provedor selecionado para desenvolvimento/testes. | Usa o banco persistente configurado para o ambiente. |
| `src/Repository.Mapping/` | Mapeamento de entidades e modelos de persistência. | Dependência dos repositórios e do host. | Compilada como biblioteca da API. |
| `src/Infrastructure/` | Contextos EF Core, provedores de banco e integrações externas (S3/e-mail). | Pode usar InMemory e integrações substituídas/configuradas para testes. | Precisa de connection strings e credenciais externas válidas. |
| `src/CrossCutting/` | Configurações e serviços transversais. | Compartilhada pelo host. | Compilada dentro da aplicação. |
| `src/GlobalException/` | Tratamento centralizado de exceções e respostas HTTP. | Registrada na pipeline ASP.NET Core. | Registrada na pipeline ASP.NET Core. |
| `migrations/` | Seeders e projetos de migração específicos por provedor. | Pode preparar bases locais de desenvolvimento. | Deve ser executada como etapa controlada de release; o startup da API não aplica automaticamente as migrações dos provedores relacionais. |
| `xUnit.Test/` | Testes automatizados .NET, incluindo referências ao host e às camadas. | Executado pelo SDK .NET. | Não é componente de runtime; executar no CI antes da publicação. |
| `.docker/` | Dockerfiles e definições Compose. | Opcional. | Contém uma topologia separada frontend/API, mas os caminhos de build precisam ser alinhados à estrutura atual antes de usá-la (detalhes na seção 7). |

### Projetos de migração

Os projetos disponíveis são:

- `migrations/DataSeeders`
- `migrations/MsSqlServer`
- `migrations/MySqlServer`
- `migrations/Oracle`

O provedor é escolhido pela configuração `DatabaseProvider`. A API executa os seeders no startup apenas quando o provedor selecionado é `InMemory`; isso não equivale à aplicação de migrations relacionais.

## 3. Desenvolvimento

Há dois modos de execução suportados pelo código: iniciar frontend e API separadamente ou usar o `AppHost`.

### 3.1 Frontend e API separados

Instale dependências na raiz e no frontend:

```bash
dotnet restore prj-gestao-financeira-integrada.slnx
cd AppFrontend
npm ci
```

Inicie a API em um terminal, a partir da raiz:

```bash
Features__Redis__Enabled=false dotnet run \
  --project AppServer/AppServer.csproj \
  --launch-profile development
```

O perfil local usa HTTP `5488` e HTTPS `7309`. A configuração de desenvolvimento seleciona InMemory; o parâmetro acima desliga Redis para que o backend use cache em memória sem depender de um Redis externo.

Em outro terminal:

```bash
cd AppFrontend
API_URL=http://localhost:5488 npm run start:default
```

A aplicação fica em `http://localhost:4201`. O proxy envia `/api/*` para `API_URL`; se não definida, o proxy usa `http://localhost:5489`. Em Aspire, os endereços de serviço `services__server__https__0` e `services__server__http__0` têm precedência sobre `API_URL`.

No PowerShell, configure o ambiente antes de executar:

```powershell
# Terminal da API, na raiz do repositório
$env:Features__Redis__Enabled = "false"
dotnet run --project AppServer/AppServer.csproj --launch-profile development

# Segundo terminal, na pasta AppFrontend
$env:API_URL = "http://localhost:5488"
npm run start:default
```

Swagger está disponível em `http://localhost:5488/swagger`. `/health` é o endpoint básico de saúde; `/health/details` e `/health-ui` são registrados em Development.

### 3.2 Execução com .NET Aspire

```bash
dotnet run --project AppHost/AppHost.csproj
```

O diagrama abaixo detalha a topologia registrada em `AppHost/AppHost.cs`:

```mermaid
flowchart TD
    CLI["Executa AppHost"]

    subgraph Aspire["AppHost / Aspire"]
        CacheRegistration["Registra cache Redis<br/>AddRedisCache"]
        ServerRegistration["Registra API<br/>AddProject AppServer"]
        FrontendRegistration["Registra frontend<br/>AddNpmApp com comando dev"]
        Health["Links de health e Swagger"]
    end

    Redis[("Redis externo configurado")]
    API["AppServer ASP.NET Core"]
    Angular["AppFrontend Angular dev server"]
    Browser["Navegador"]

    CLI --> CacheRegistration
    CacheRegistration -->|conexão externa| Redis
    CacheRegistration -->|WaitFor cache| ServerRegistration
    ServerRegistration -->|WithReference cache| API
    ServerRegistration --> Health
    ServerRegistration -->|WaitFor server e WithReference server| FrontendRegistration
    FrontendRegistration -->|PORT e endpoint HTTP| Angular
    FrontendRegistration -->|endpoints via service discovery| Angular
    Browser --> Angular
    Angular -->|proxy /api| API
    API -->|distributed cache e output cache| Redis
```

Ordem e dependências:

1. O AppHost declara o recurso `cache` com `AddRedisCache`. `useExternalByDefault: true` significa que a topologia espera Redis externo; o AppHost não deve ser interpretado como iniciador de um container Redis local.
2. O projeto `server` recebe a referência de conexão ao cache com `WithReference(cache)` e espera sua disponibilidade com `WaitFor(cache)`.
3. `AddServerHealthResources` associa links de Swagger e health ao recurso do servidor no dashboard Aspire.
4. O `webfrontend` inicia o comando npm `dev`, aguarda o servidor com `WaitFor(server)` e recebe a referência dele via `WithReference(server)`.
5. `WithHttpEndpoint(env: "PORT")` disponibiliza a porta do servidor Angular pela variável `PORT`. O service discovery fornece os endpoints do `server`; `proxy.conf.cjs` prioriza HTTPS descoberto, HTTP descoberto, `API_URL` e, por fim, `http://localhost:5489`.
6. O navegador acessa a SPA; chamadas `/api/*` passam pelo proxy Angular ao `AppServer`, que usa o cache referenciado.

Esse fluxo mantém a API e o frontend como processos separados em desenvolvimento. Em produção integrada, o caminho é diferente: o Angular é compilado e servido pelo `AppServer`, conforme descrito na seção [Publicação integrada pelo AppServer](#41-publicação-integrada-pelo-appserver).

O AppHost é útil para validar a topologia e service discovery local. Para executar sem cache distribuído, prefira o modo separado e desabilite `Features__Redis__Enabled`.

## 4. Produção

### 4.1 Publicação integrada pelo AppServer

O caminho de produção implementado no projeto ASP.NET Core é a publicação integrada:

```mermaid
flowchart LR
    Source["AppFrontend"]
    AngularBuild["Angular production build"]
    Dist["dist/browser"]
    Copy["BuildFrontend<br/>AppServer.csproj"]
    Wwwroot["AppServer/wwwroot"]
    Runtime["AppServer<br/>ASPNETCORE_ENVIRONMENT=Production"]
    Browser["Navegador"]
    API["Controllers /api"]
    SPA["Arquivos estáticos + fallback index.html"]
    DB[("Banco persistente")]
    Cache[("Redis, se habilitado")]

    Source --> AngularBuild --> Dist --> Copy --> Wwwroot --> Runtime
    Browser --> Runtime
    Runtime --> API
    Runtime --> SPA
    API --> DB
    API --> Cache
```

O target `BuildFrontend` em `AppServer/AppServer.csproj`:

1. executa `npm ci` se `AppFrontend/node_modules/@angular/build` não existir;
2. executa `npm run build`;
3. copia `AppFrontend/dist/browser` para `AppServer/wwwroot`.

Em Production, `ApplicationBuilderExtensions` habilita `UseDefaultFiles`, `UseStaticFiles` e o fallback para `index.html`. Assim, uma única aplicação ASP.NET Core pode servir a SPA e os endpoints `/api` na mesma origem.

Comando de publicação:

```bash
dotnet publish AppServer/AppServer.csproj --configuration Release
```

O ambiente de produção precisa substituir explicitamente os valores de desenvolvimento:

- selecionar `DatabaseProvider` relacional;
- fornecer a connection string persistente;
- configurar Redis e `ConnectionStrings__cache` se o cache distribuído estiver habilitado;
- configurar chaves JWT e credenciais de S3/e-mail fora dos arquivos versionados;
- configurar TLS, proxy reverso, CORS e encaminhamento de certificado conforme a infraestrutura.

**Atenção:** o `appsettings` atual usa InMemory. Não publique sem sobrescrever essa configuração, pois os dados InMemory são voláteis. Swagger, Health Checks UI e detalhes de health estão habilitados apenas em Development; não conte com `/swagger`, `/health/details` ou `/health-ui` como endpoints públicos de produção.

### 4.2 Topologia Docker fornecida

Os arquivos `.docker/docker-compose.yml` e `.docker/docker-compose.prod.yml` descrevem um frontend Nginx separado da API. Os Compose declaram redes externas e volume de Node modules; produção também depende de `.docker/.env` e de uma instância Redis.

**Os caminhos dos Dockerfiles precisam ser corrigidos antes de usar esses Compose:** os arquivos atuais contêm referências a `prj-gestao-financeira-integrada.Server/...` e/ou à pasta `frontend/`, enquanto a solução atual usa `AppServer/AppServer.csproj` e `AppFrontend/`. Também confirme que o caminho de saída do Angular corresponde a `dist/browser`. Portanto, trate os Compose como modelos de infraestrutura, não como um procedimento de publicação validado.

Não publique imagens até que Dockerfiles, caminhos do projeto, upstream `/api`, redes, volume e variáveis de ambiente tenham sido reconciliados e testados juntos.

## 5. Configuração por ambiente

| Configuração | Desenvolvimento | Produção |
| --- | --- | --- |
| `ASPNETCORE_ENVIRONMENT` | `Development`; habilita Swagger e health UI de desenvolvimento. | `Production`; habilita HTTPS/HSTS e hospedagem estática da SPA. |
| `DatabaseProvider` | `InMemory` no perfil/configuração local. | Deve ser `SqlServer`, `MySql` ou `Oracle` para persistência real. |
| `Features__Redis__Enabled` | Pode ser `false` para usar cache em memória. | Definir explicitamente de acordo com Redis disponível. O código assume `true` se omitido. |
| `ConnectionStrings__cache` | Usada quando Redis está habilitado. | Apontar para Redis de produção e injetar segredo externamente. |
| Connection string do banco | Não necessária para InMemory. | Obrigatória para o provedor relacional selecionado. |
| `API_URL` | Proxy do Angular quando frontend e API são iniciados separadamente. | Não usada pelo bundle Angular publicado; configure o mesmo origin ou proxy reverso. |
| Chaves JWT / S3 / e-mail | Valores de desenvolvimento isolados. | Segredos fornecidos por secret store, nunca por commits ou README. |

Nomes de connection strings reconhecidos incluem `SqlServerConnectionString`, `MySqlConnectionString`, `OracleConnectionString` e a alternativa `SqlConnectionString`. Variáveis de ambiente do .NET usam `__` para representar hierarquia, por exemplo `ConnectionStrings__SqlServerConnectionString`.

`AppServer/Properties/launchSettings.json` é uma configuração local do processo; não substitui a configuração do container, service manager ou plataforma de produção. Em container, defina explicitamente `ASPNETCORE_URLS`/`ASPNETCORE_HTTP_PORTS`, ambiente, certificados e proxy confiável conforme o runtime.

## 6. API, autenticação e observabilidade

As rotas HTTP usam o prefixo `/api`; `AppServer` configura URLs minúsculas. Principais grupos:

| Grupo | Exemplos |
| --- | --- |
| Acesso | `POST /api/acesso/signin`, `POST /api/acesso/signinwithgoogle`, `POST /api/acesso/recoverypassword`, `GET /api/acesso/refreshtoken/{refreshToken}` |
| Categorias | `/api/categoria` |
| Despesas | `/api/despesa` |
| Receitas | `/api/receita` |
| Lançamentos | `/api/lancamento/{anoMes}` |
| Saldos | `/api/saldo/byano/{ano}`, `/api/saldo/bymesano/{anoMes}` |
| Gráficos | `/api/graficos/bar/{ano}` |
| Usuário | `/api/usuario` |

Consulte Swagger em Development para verbos, DTOs, validações e códigos de resposta atualizados. A pipeline também registra health checks, service discovery, HTTP resilience e OpenTelemetry conforme as opções do host.

### Caminho da autenticação no frontend

```mermaid
sequenceDiagram
    autonumber
    actor User as Usuário
    participant Page as Login / página protegida
    participant Guard as AuthGuard
    participant Interceptor as CustomInterceptor
    participant Access as AcessoService
    participant API as AppServer

    User->>Page: envia credenciais
    Page->>Access: sign-in ou Google sign-in
    Access->>Interceptor: chamada HTTP
    Interceptor->>API: POST /api/acesso/signin*
    API-->>Interceptor: tokens de autenticação
    Interceptor-->>Page: resposta do login
    User->>Guard: acessa rota financeira
    Guard->>Guard: verifica sessão/autenticação no frontend
    Guard-->>Page: autoriza navegação ou redireciona
    Page->>Interceptor: chamada a endpoint protegido
    Interceptor->>API: Authorization: Bearer access token
    API-->>Interceptor: resposta ou 401
    Interceptor->>Access: solicita refresh em caso de 401
    Access->>Interceptor: envia requisição HTTP de refresh
    Interceptor->>API: GET /api/acesso/refreshtoken/{refreshToken}
    API-->>Interceptor: novos tokens
    Interceptor->>API: repete a chamada original
    API-->>Page: resposta final
```

O `AuthGuard` melhora o controle de navegação da SPA, mas não é uma fronteira de segurança do servidor. Cada operação que manipula dados de usuário precisa validar a autenticação e autorização no backend.

## 7. Build, testes e release

### Restaurar e buildar

```bash
dotnet restore prj-gestao-financeira-integrada.slnx
dotnet build AppServer/AppServer.csproj --configuration Release
```

O build do `AppServer` requer Node/npm disponíveis porque compila o Angular como parte do target `BuildFrontend`.

### Testes

```bash
dotnet test xUnit.Test/xUnit.Test.csproj
```

Frontend:

```bash
cd AppFrontend
npm ci
npx ng test --watch=false --browsers=ChromeHeadless
npm run lint:check
npm run e2e
```

Os E2E usam Playwright e iniciam o Angular na porta `4200` conforme `playwright.config.ts`. Execute-os com as dependências de navegador instaladas e com os serviços necessários ao cenário de teste.

### Sequência recomendada de release

1. Validar build e testes no CI.
2. Criar/atualizar a base relacional usando o projeto de migrations correspondente; não depender do seed automático InMemory.
3. Injetar configurações e segredos do ambiente de produção.
4. Publicar `AppServer` com o bundle Angular integrado, ou corrigir e validar explicitamente a topologia Docker separada.
5. Validar health checks, rotas `/api`, logs e telemetria após o deploy.

## 8. Segurança e limites operacionais

- Não use InMemory para dados de produção: ele perde conteúdo quando o processo reinicia.
- Não grave connection strings, chaves JWT, tokens de provedor, credenciais S3 ou SMTP em commits, documentação ou imagens.
- Antes de publicar, revise `AppHost/AppHost.cs` e `AppServer/appsettings*.json`: há configurações sensíveis mantidas nesses arquivos. Remova-as da configuração versionada, injete-as por secret store e rotacione qualquer credencial que tenha sido usada fora de desenvolvimento.
- A configuração Redis do AppHost é para Redis externo; confirme host, autenticação, TLS e rede do ambiente. Não presuma que o recurso é iniciado localmente pelo AppHost.
- Configure HTTPS e proxy reverso confiável; não exponha health UI ou Swagger em produção sem uma decisão explícita de acesso.
- Planeje migrations e rollback como etapa de release; o startup da API não migra automaticamente bancos SQL Server, MySQL ou Oracle.
- Revise os Dockerfiles antes de usá-los, pois seus caminhos atuais não correspondem à estrutura `AppServer`/`AppFrontend`.
