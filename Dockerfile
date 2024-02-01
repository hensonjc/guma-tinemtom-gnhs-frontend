FROM node:latest as buildStep

WORKDIR /frontend

COPY . /frontend

RUN npm install
RUN npm run build

FROM node:latest

WORKDIR /frontend

COPY --from=buildStep /frontend/build /frontend

RUN npm install --global http-server

EXPOSE 3000

ENTRYPOINT ["http-server"]

CMD ["./", "-p", "3000", "-a", "0.0.0.0", "-c-1", "--proxy", "http://localhost:3000?"]