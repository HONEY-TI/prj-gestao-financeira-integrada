# Gestão Financeira Integrada

Aplicação web para organizar receitas, despesas e categorias, acompanhar lançamentos e consultar saldos mensais e anuais. O repositório reúne a interface Angular, uma API ASP.NET Core e projetos de domínio, persistência e testes.

Para a descrição técnica de cada projeto e seus modos de uso em desenvolvimento e produção, consulte [`docs/07-projetos-e-ambientes.md`](docs/07-projetos-e-ambientes.md).

## Sumário

- [Gestão Financeira Integrada](#gestão-financeira-integrada)
  - [Sumário](#sumário)
  - [Funcionalidades](#funcionalidades)
  - [Arquitetura](#arquitetura)
  - [Estrutura do repositório](#estrutura-do-repositório)
  - [Pré-requisitos](#pré-requisitos)
  - [Execução local](#execução-local)
    - [API e frontend em processos separados](#api-e-frontend-em-processos-separados)
    - [Orquestração com Aspire](#orquestração-com-aspire)
  - [Configuração](#configuração)
  - [API](#api)
  - [Build e testes](#build-e-testes)
  - [Docker](#docker)

## Funcionalidades

- Cadastro e autenticação de usuários, incluindo login Google e recuperação/alteração de senha.
- Cadastro e manutenção de receitas, despesas e categorias.
- Consulta de lançamentos, saldos por mês/ano e gráficos de acompanhamento.
- Perfil do usuário e gerenciamento de imagem de perfil.
- Dashboard protegida por autenticação.

## Arquitetura

```text
Angular (AppFrontend)
       │ /api
       ▼
ASP.NET Core (AppServer)
       │
       ├── Application ── Domain
       ├── Repository / Repository.Mapping
       ├── Infrastructure
       └── CrossCutting / GlobalException

AppHost: orquestra API, frontend de desenvolvimento e cache Redis
```

O backend segue uma separação em camadas. O `AppServer` expõe os controllers, configura autenticação, persistência, cache e serviços compartilhados. O `AppFrontend` consome a API pelo prefixo `/api`. O `AppHost` usa .NET Aspire para orquestrar os processos e suas dependências.

## Estrutura do repositório

| Caminho | Responsabilidade |
| --- | --- |
| `AppHost/` | Orquestração local com .NET Aspire. |
| `AppServer/` | API ASP.NET Core e hospedagem da aplicação publicada. |
| `AppFrontend/` | Aplicação Angular, rotas, páginas, componentes e testes E2E. |
| `src/Domain/` | Entidades e regras do domínio. |
| `src/Application/` | Serviços, contratos e casos de uso. |
| `src/Repository/` e `src/Repository.Mapping/` | Persistência e mapeamentos. |
| `src/Infrastructure/` | Banco de dados e integrações externas. |
| `src/CrossCutting/` e `src/GlobalException/` | Serviços transversais e tratamento de exceções. |
| `migrations/` | Seeders e projetos de migração para os provedores de banco suportados. |
| `xUnit.Test/` | Testes automatizados do backend. |
| `.docker/` | Dockerfiles e definições de Compose. |

## Pré-requisitos

- .NET SDK 10.
- Node.js e npm compatíveis com o projeto Angular. O `AppFrontend/package.json` declara npm `12.2.2`.
- Redis para executar o perfil orquestrado pelo Aspire com cache distribuído habilitado.
- Docker e Docker Compose apenas para os cenários containerizados.

## Execução local

### API e frontend em processos separados

Restaure a solução e instale as dependências do frontend:

```bash
dotnet restore prj-gestao-financeira-integrada.slnx
cd AppFrontend
npm ci
```

Inicie a API em um terminal, usando o provedor InMemory e desabilitando Redis para desenvolvimento local sem cache externo:

```bash
cd ..
Features__Redis__Enabled=false dotnet run --project AppServer/AppServer.csproj --launch-profile development
```

No PowerShell, configure a variável antes de iniciar:

```powershell
$env:Features__Redis__Enabled = "false"
dotnet run --project AppServer/AppServer.csproj --launch-profile development
```

O perfil `development` disponibiliza a API em `http://localhost:5488` e o Swagger em `http://localhost:5488/swagger`.

Em outro terminal, inicie o Angular apontando o proxy `/api` para essa API:

```bash
cd AppFrontend
API_URL=http://localhost:5488 npm run start:default
```

No PowerShell:

```powershell
$env:API_URL = "http://localhost:5488"
npm run start:default
```

A interface fica disponível em `http://localhost:4201`. O proxy de desenvolvimento usa `API_URL`; sem essa variável, o destino padrão é `http://localhost:5489`.

### Orquestração com Aspire

O `AppHost` inicia o backend e o servidor de desenvolvimento Angular, além de configurar a integração com Redis:

```bash
dotnet run --project AppHost/AppHost.csproj
```

```mermaid
flowchart TD
    Run["Executa AppHost"]
    CacheReg["Registra cache Redis<br/>AddRedisCache"]
    ServerReg["Registra API<br/>AddProject AppServer"]
    FrontendReg["Registra frontend<br/>AddNpmApp com comando dev"]
    Redis[("Redis externo configurado")]
    API["AppServer ASP.NET Core"]
    Angular["AppFrontend Angular dev server"]
    Health["Links de health e Swagger"]
    Browser["Navegador"]

    Run --> CacheReg
    CacheReg -->|conexão externa| Redis
    CacheReg -->|WaitFor cache| ServerReg
    ServerReg -->|WithReference cache| API
    ServerReg --> Health
    ServerReg -->|WaitFor server e WithReference server| FrontendReg
    FrontendReg -->|PORT e endpoint HTTP| Angular
    FrontendReg -->|endpoints via service discovery| Angular
    Browser --> Angular
    Angular -->|proxy /api| API
    API -->|distributed cache e output cache| Redis
```

O AppHost inicia o backend depois que a dependência Redis está disponível e, em seguida, inicia o servidor Angular. `WithReference` compartilha conexões e endpoints; `WaitFor` ordena a inicialização. A configuração atual usa Redis externo por padrão, não um container Redis iniciado localmente pelo Aspire.

O proxy Angular prioriza os endpoints descobertos pelo Aspire (`services__server__https__0` e `services__server__http__0`), depois `API_URL`, e por fim `http://localhost:5489`. Assim, o navegador acessa a SPA e as chamadas `/api/*` são encaminhadas ao `AppServer`.

O Redis precisa estar acessível conforme a configuração do AppHost. A interface e os endpoints dos recursos também podem ser consultados no dashboard do Aspire.

## Configuração

O backend seleciona o provedor de dados pela configuração `DatabaseProvider`. Os valores aceitos são `InMemory`, `SqlServer`, `MySql` e `Oracle`. O ambiente local do projeto está configurado para InMemory; os dados são recriados quando o processo reinicia.

Para usar um banco persistente, configure o provedor e sua connection string fora do código versionado. As chaves de connection string reconhecidas incluem `SqlServerConnectionString`, `MySqlConnectionString` e `OracleConnectionString`; também há uma chave genérica `SqlConnectionString` como alternativa.

Redis é habilitado por padrão (`Features:Redis:Enabled`). Defina `Features__Redis__Enabled=false` para usar cache em memória no backend local. Configurações de assinatura JWT, Amazon S3 e demais integrações externas devem ser fornecidas por variáveis de ambiente, User Secrets ou um gerenciador de segredos. Não adicione credenciais reais ao repositório.

## API

Em ambiente de desenvolvimento, a documentação interativa está em `/swagger`. O endpoint `/health` está disponível na API; `/health/details` e `/health-ui` são expostos no ambiente de desenvolvimento.

Principais grupos de rotas:

| Recurso | Prefixo |
| --- | --- |
| Autenticação e acesso | `/api/acesso` |
| Usuários e perfil | `/api/usuario` |
| Categorias | `/api/categoria` |
| Despesas | `/api/despesa` |
| Receitas | `/api/receita` |
| Lançamentos | `/api/lancamento` |
| Saldos | `/api/saldo` |
| Gráficos | `/api/graficos` |

## Build e testes

O build do backend também executa o build do Angular e copia os artefatos para `AppServer/wwwroot`.

```bash
dotnet build AppServer/AppServer.csproj
dotnet test xUnit.Test/xUnit.Test.csproj
```

Para trabalhar diretamente no frontend:

```bash
cd AppFrontend
npm run build
npx ng test --watch=false --browsers=ChromeHeadless
npm run lint:check
npm run e2e
```

## Docker

Os arquivos de containerização ficam em `.docker/`. Os Compose de produção dependem de configuração externa para Redis, redes Docker e variáveis de ambiente. Revise `.docker/.env.example` e confirme os caminhos de build e os recursos externos do ambiente antes de publicar; não copie segredos para o arquivo de exemplo.