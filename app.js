const http = require("http");
const util = require("lodash");

const server = http.createServer((req, res) => {
  console.log("ATENÇÃO: recebi um pedido HTTP");

  const numeros = [100, 50, 800, 30, 60];
  const maior = util.max(numeros);

  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.write(`O maior número é: ${maior}`);
  res.end();
});

server.listen(5100, () => {
  console.log("Servidor à escuta em http://localhost:5100");
});