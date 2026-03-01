const { PeerServer } = require('peer');

const server = PeerServer({
  port: process.env.PORT || 9000,
  path: '/',
  allow_discovery: true,
  alive_timeout: 60000,
  concurrent_limit: 5000,
  corsOptions: { origin: '*' },
});

server.on('connection', (c) => console.log('+', c.getId()));
server.on('disconnect', (c) => console.log('-', c.getId()));
console.log('PeerServer ready on port', process.env.PORT || 9000);
