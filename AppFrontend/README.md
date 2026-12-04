# AppFrontend

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.2.6.

## Production integrada ao AppServer

Inicie o perfil `AppServer Debug` (porta 5489) ou `AppServer Release` (porta 5490) no Visual Studio. O build do AppServer compila o Angular e copia os arquivos para `AppServer/wwwroot`; a API serve a aplicação e os endpoints `/api` na mesma origem. Não é necessário iniciar o SpaProxy nem um servidor Angular separado.

Esses perfis locais usam cache em memória e o certificado .NET de localhost para assinatura JWT. Se o certificado não estiver instalado, execute `dotnet dev-certs https --trust`. Implantações Production reais continuam exigindo o certificado PEM configurado.

## Desenvolvimento do frontend

Para executar o Angular separadamente com proxy para o AppServer, inicie o perfil correspondente no Visual Studio e execute na pasta `AppFrontend`:

```bash
npm run start:appserver-debug
npm run start:appserver-release
```

Acesse `http://localhost:4201/`. O proxy envia as chamadas `/api` para a porta 5489 (Debug) ou 5490 (Release).

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
