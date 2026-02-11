FROM node:18-alpine

WORKDIR  /app

COPY package*.json ./

RUN npm install --legacy-peer-deps

COPY . .

RUN --mount=type=secret,id=my_env,target=.env \
    npm run build

EXPOSE 3000

CMD ["npm","start"]