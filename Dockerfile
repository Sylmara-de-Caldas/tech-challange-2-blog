# Mudamos de alpine para slim para ter as bibliotecas libssl nativas
FROM node:20-slim

# Instala o OpenSSL, que é o que o Prisma está pedindo no erro
RUN apt-get update -y && apt-get install -y openssl

WORKDIR /usr/src/app

COPY package*.json ./

# Instalamos as dependências e o nodemon
RUN npm install && npm install -g nodemon

COPY prisma ./prisma/
RUN npx prisma generate

COPY . .

EXPOSE 3000

CMD ["nodemon", "server.js"]