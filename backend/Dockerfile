# versión ligera de Node.js
FROM node:18-alpine

# Creamos la carpeta donde vivirá nuestra app dentro del contenedor
WORKDIR /app

# Copiamos el archivo de dependencias y las instalamos
COPY package*.json ./
RUN npm install

# Copiamos el resto del código (server.js)
COPY . .

# Exponemos el puerto 3000
EXPOSE 3000

# Comando para encender el servidor
CMD ["node", "server.js"]
