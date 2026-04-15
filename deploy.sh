#!/bin/bash

echo "🚀 Iniciando el despliegue de la Bitácora DevOps..."

# Detenemos contenedores previos por si acaso
docker-compose down

# Construimos y levantamos los contenedores en segundo plano
docker-compose up -d --build

echo "✅ ¡Despliegue completado con éxito! La aplicación está corriendo."
