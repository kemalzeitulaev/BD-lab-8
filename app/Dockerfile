FROM node:22-alpine

WORKDIR /electronics-store

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

EXPOSE 8080
CMD ["npm", "start"]
