FROM alexfariakof/node-base:latest AS node
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /app

# =============================================================================
# Node.js, npm, npx, Angular CLI e NestJS CLI
# =============================================================================
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules /usr/local/lib/node_modules

RUN ln -sf /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
    && ln -sf /usr/local/lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx \
    && if [ -f /usr/local/lib/node_modules/@angular/cli/bin/ng.js ]; then \
        ln -sf /usr/local/lib/node_modules/@angular/cli/bin/ng.js /usr/local/bin/ng; \
    fi 

COPY AppFrontend/ AppFrontend/
COPY AppServer/ AppServer/
COPY src/ src/
COPY migrations/ migrations/

WORKDIR /app/AppServer

RUN dotnet build
RUN dotnet publish AppServer.csproj \
    --configuration Release \
    --no-restore
    
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/AppServer/bin/publish/ .

# =============================================================================
# 🧹 LIMPEZA DE USUÁRIOS DESNECESSÁRIOS
# =============================================================================
RUN for user in games man lp mail news uucp proxy backup list irc; do \
        if id "$user" >/dev/null 2>&1; then \
            userdel "$user"; \
        fi; \
    done

# =============================================================================
# 🔄 AUTO SWITCH — ROOT ➜ ubuntu
# =============================================================================
# 📌 true = ATIVADO | false = DESATIVADO
# =============================================================================
RUN ENABLE_SWITCH_USER=true && \
    if [ "$ENABLE_SWITCH_USER" = "true" ]; then \
        echo "🔄 Configurando auto switch: root ➜ ubuntu"; \
        printf '%s\n' \
            'if [ "${AUTO_SWITCHED}" != "1" ]; then' \
            '    export AUTO_SWITCHED=1' \
            '    exec su --whitelist-environment=VSCODE_IPC_HOOK_CLI,REMOTE_CONTAINERS_IPC,BROWSER,GIT_ASKPASS,VSCODE_GIT_ASKPASS_NODE,VSCODE_GIT_ASKPASS_MAIN,VSCODE_GIT_IPC_HANDLE -l ubuntu' \
            'fi' \
            > /root/.switch_user; \
        echo "source /root/.switch_user" >> /root/.bashrc; \
        echo "source /root/.switch_user" >> /root/.bash_profile; \
        echo ". /root/.switch_user" >> /root/.profile; \
    else \
        echo "⏭️ Auto switch root ➜ ubuntu: DESATIVADO"; \
    fi

#CMD ["/bin/bash"]
ENTRYPOINT ["dotnet", "AppServer.dll"]
