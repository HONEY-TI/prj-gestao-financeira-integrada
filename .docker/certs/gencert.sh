#!/bin/bash
# gencert-private
# Gera certificado PEM e chave privada KEY sem senha.
# Uso: ./gencert-private [nome-base]

set -e

arquivo_base="${1:-certificate}"

chave_privada="key.pem"
certificado="cert.pem"

# Gera chave privada RSA sem senha
if [ ! -f "$chave_privada" ]; then
    echo "🔑 Gerando chave privada RSA..."
    openssl genpkey \
        -algorithm RSA \
        -pkeyopt rsa_keygen_bits:2048 \
        -out "$chave_privada"
else
    echo "🔑 Chave privada já existe: $chave_privada"
fi

# Gera certificado autoassinado com SAN
if [ ! -f "$certificado" ]; then
    echo "📜 Gerando certificado PEM..."

    openssl req -x509 -new \
        -key "$chave_privada" \
        -out "$certificado" \
        -days 365 \
        -sha256 \
        -subj "/CN=localhost" \
        -addext "subjectAltName=DNS:localhost,DNS:*.dev.localhost,IP:127.0.0.1"
else
    echo "📜 Certificado já existe: $certificado"
fi

# Permissões dos arquivos
chmod 600 "$chave_privada"
chmod 644 "$certificado"

echo ""
echo "✅ Certificados gerados:"
echo "   Certificado: $certificado"
echo "   Chave:       $chave_privada"
echo ""
echo "⚠️ Certificado autoassinado, válido por 365 dias."