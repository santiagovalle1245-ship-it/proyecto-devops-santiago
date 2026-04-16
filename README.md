# Proyecto Final DevOps - Santiago Valle

## Descripción del proyecto
Este proyecto demuestra la implementación de un ciclo de vida DevOps completo para una aplicación web. Consiste en un sistema de Bitácora donde los usuarios pueden registrar visitas, las cuales se almacenan en una base de datos y generan logs de actividad. Todo el sistema está contenerizado y desplegado de forma automatizada en la nube.

## Arquitectura
El proyecto utiliza una arquitectura de microservicios contenerizados:
* **Frontend:** Aplicación web cliente servida a través de Vite/Nginx.
* **Backend:** API RESTful construida con Node.js y Express.
* **Base de Datos:** MongoDB.
* **Infraestructura en la nube:** AWS (EC2 para cómputo, S3 para almacenamiento de logs, Security Groups para red).

## Tecnologías utilizadas
* **Desarrollo:** React, Node.js, Express, MongoDB.
* **Control de Versiones:** Git y GitHub.
* **Contenerización:** Docker y Docker Compose.
* **Automatización:** Bash Scripting y Cron.
* **Infraestructura como Código (IaC):** AWS CloudFormation (YAML).

## Instrucciones de ejecución local
1. Clonar el repositorio: `git clone <URL_DEL_REPO>`
2. Entrar al directorio del proyecto y cambiar a la rama principal: `git checkout feature/app-base`
3. Ejecutar Docker Compose: `docker-compose up -d --build`
4. Acceder a la aplicación en el navegador web a través de `http://localhost:8080`

## Instrucciones de despliegue en EC2
1. Levantar la infraestructura en AWS mediante el archivo `cloudformation/template.yaml`.
2. Conectarse a la instancia EC2 generada vía SSH.
3. Instalar Git, Docker y Docker Compose en la instancia.
4. Clonar el repositorio dentro del servidor.
5. Dar permisos de ejecución y correr el script de despliegue: `chmod +x deploy.sh && ./deploy.sh`
6. Acceder mediante la IP Pública de la instancia EC2 y el puerto 8080.

## Puertos utilizados
* **8080:** Frontend (Mapeado hacia el puerto 5173 interno del contenedor web).
* **3000:** Backend (API REST).
* **27017:** MongoDB (Base de datos interna).
* **22:** SSH (Acceso administrativo a la instancia EC2).
