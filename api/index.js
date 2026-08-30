// TanstackTutorial_1/api/index.js
const jsonServer = require('json-server');
const path = require('path');

const server = jsonServer.create();
// Points to your db.json file in TanstackTutorial_1
const router = jsonServer.router(path.join(__dirname, '../db.json')); 
const middlewares = jsonServer.defaults();

server.use(middlewares);
// Rewrite /api routes if needed
server.use(jsonServer.rewriter({
  '/api/*': '/$1'
}));
server.use(router);

module.exports = server;