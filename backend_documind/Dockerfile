# Imagen del backend DocuMind para un servidor (por ejemplo, el compartido del curso).
# Se ejecuta con tsx, como en desarrollo, para no depender de un paso de compilación.
FROM node:22-slim
WORKDIR /app

COPY package.json ./
RUN npm install --no-audit --no-fund

# tsconfig.json extiende ../tsconfig.base.json (la raíz del repositorio)
COPY tsconfig.base.json /tsconfig.base.json
COPY tsconfig.json ./
COPY src ./src

EXPOSE 3013
CMD ["node_modules/.bin/tsx", "src/server.ts"]
