---
name: sqlite-leve
description: Instância SQLite com deploy mínimo em Docker (BusyBox, build multi-stage) usando Dockerfile e Docker Compose, com dados persistentes e limites de recursos.
---

# 🪶 SQLite com Deploy Mínimo (Docker Compose)

Instância **SQLite** em imagem **BusyBox + binário do SQLite** (build multi-stage), com volume persistente e limites de CPU/memória.

## 📁 Estrutura

- 🐳 `Dockerfile` → build multi-stage (imagem final mínima)
- ⚙️ `docker-compose.yml` → serviço, volume, limites e segurança
- 🙈 `.dockerignore` → evita enviar arquivos desnecessários ao build
- 📖 `README.md` → este guia

## ✅ Pré-requisitos

- 🐳 Docker instalado
- 🧩 Docker Compose v2 (comando `docker compose`)

Verifique:

```bash
docker --version
docker compose version
```

## 🚀 Passo a passo

### 1️⃣ Subir o container

```bash
docker compose up -d --build
```

### 2️⃣ Conferir se está rodando

```bash
docker compose ps
```

### 3️⃣ Ver o tamanho final da imagem

```bash
docker images sqlite-leve --format "{{.Repository}}: {{.Size}}"
```

### 4️⃣ Abrir o console do SQLite

```bash
docker compose exec sqlite sqlite3 /data/app.db
```

### 5️⃣ Testar (dentro do console)

```sql
CREATE TABLE usuarios (id INTEGER PRIMARY KEY, nome TEXT);
INSERT INTO usuarios (nome) VALUES ('Maria');
SELECT * FROM usuarios;
.quit
```

### 6️⃣ Executar SQL direto (sem abrir o console)

```bash
docker compose exec sqlite sqlite3 /data/app.db "SELECT * FROM usuarios;"
```

## 💾 Backup

### 📤 Gerar o backup dentro do container

```bash
docker compose exec sqlite sqlite3 /data/app.db ".backup /data/backup.db"
```

### 📥 Copiar para sua máquina

```bash
docker compose cp sqlite:/data/backup.db ./backup.db
```

## 🔍 Investigação e diagnóstico

### 📊 Consumo de recursos

```bash
docker stats sqlite --no-stream
```

### 📏 Camadas e tamanho de cada uma

```bash
docker history sqlite-leve
```

### 📜 Logs

```bash
docker compose logs sqlite
```

### ❤️ Status de saúde (healthcheck)

```bash
docker inspect --format '{{.State.Health.Status}}' sqlite
```

### 🧪 Conferir a versão do SQLite

```bash
docker compose exec sqlite sqlite3 --version
```

## 🛑 Parar e remover

### ⏹️ Parar (mantém os dados)

```bash
docker compose down
```

### 🗑️ Parar e apagar os dados

```bash
docker compose down -v
```

## 🧠 O que deixa o deploy mínimo

- 🏗️ **Multi-stage**: o Alpine só é usado para instalar; não vai para a imagem final
- 📦 **BusyBox (~1,5 MB)**: base final muito menor que o Alpine
- 🎯 **Só o necessário**: copia apenas o `sqlite3` e as bibliotecas que ele usa
- 🙈 **`.dockerignore`**: contexto de build quase vazio
- 🧮 **`mem_limit: 16m`** e **`cpus: 0.25`**: limites de recursos
- ⏱️ **Healthcheck a cada 5 min**: quase nenhum consumo extra
- 🔒 **`read_only`, `cap_drop`, usuário não-root**: mais seguro

## ⚠️ Observações

- 💡 SQLite é um **arquivo**, não um servidor: não há porta para expor. O acesso é via `docker compose exec` ou montando o volume `sqlite_data` em outro container.
- 📈 Se precisar de mais memória, ajuste `mem_limit` no `docker-compose.yml`.
- 📉 O tamanho esperado é de poucos MB (bem abaixo da versão anterior). Confirme o valor real no passo 3.