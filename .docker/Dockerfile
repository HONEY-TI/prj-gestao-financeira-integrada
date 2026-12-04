FROM alexfariakof/dotnet-sdk-10-with-node:latest
USER root
WORKDIR /src

COPY . .
RUN dotnet build 
RUN dotnet publish AppServer/AppServer.csproj \
    --configuration Release \
    --no-restore \
    --output /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
ENV ASPNETCORE_HTTP_PORTS=80
ENV ASPNETCORE_HTTPS_PORTS=443
EXPOSE 80
EXPOSE 443
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "AppServer.dll"]
