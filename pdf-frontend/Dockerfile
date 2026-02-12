# Build stage
FROM node:22-bookworm AS build

WORKDIR /app
COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

# Production stage
FROM node:22-bookworm
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/out ./out
EXPOSE 3000
CMD ["serve", "-s", "out", "-l", "3000"] 