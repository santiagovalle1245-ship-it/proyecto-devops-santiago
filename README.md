# Proyecto Final DevOps - Santiago Valle

## 1. Descripción del Proyecto
Este proyecto demuestra la implementación de un ciclo de vida DevOps completo para una aplicación web (Frontend en React, Backend en Node.js, Base de Datos en MongoDB). Incluye control de versiones, contenerización, infraestructura como código (IaC) y automatización de despliegue en AWS.

## 2. Aplicación y Generación de Logs
La aplicación cuenta con un frontend que se comunica con una API RESTful. El backend se conecta exitosamente a MongoDB y genera registros de actividad en el archivo `backend/logs/app.log`.

## 3. Control de Versiones (Git y GitHub)
El proyecto cuenta con un repositorio centralizado utilizando estrategias de ramificación. Todo el desarrollo principal se realizó en la rama `feature/app-base`.

## 4. Contenerización (Docker)
Toda la aplicación está paquetizada usando contenedores para garantizar su portabilidad. Se configuró un entorno multi-contenedor usando `docker-compose.yml`.

## 5. Automatización (Scripts Bash)
Se desarrollaron scripts de Bash para automatizar las tareas operativas del servidor:
* `deploy.sh`: Clona/Actualiza el repositorio y levanta los contenedores.
* `start_app.sh` y `stop_app.sh`: Controlan el ciclo de encendido y apagado. Ambas tareas se programaron de forma automatizada en el servidor mediante el uso de `crontab`.

## 6. Infraestructura como Código (AWS CloudFormation)
Se utilizó CloudFormation (`template.yaml`) para provisionar la infraestructura en AWS de manera declarativa, incluyendo una instancia EC2, un bucket S3 y Security Groups.
* **Configuración de Security Groups:** Se abrieron los puertos HTTP (8080 y 3000) para acceso web y el puerto 22 (SSH) para administración segura remota, apuntando a la IP global `0.0.0.0/0`.

## 7. Despliegue en EC2
El servidor EC2 de AWS fue provisionado y configurado con las herramientas necesarias (Git, Docker, Docker Compose). La aplicación fue desplegada en vivo clonando el repositorio y ejecutando el script de automatización para levantar los microservicios.

## 8. Almacenamiento en S3 (Backups)
Se configuró un rol de IAM (Instance Profile) en la instancia EC2 para otorgar los permisos necesarios de comunicación con S3. El archivo de logs (`app.log`) generado dinámicamente por los contenedores se respaldó de forma exitosa en el Bucket de la nube.
