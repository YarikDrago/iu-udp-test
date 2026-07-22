import 'dotenv/config';
import dgram from 'node:dgram';

const server = dgram.createSocket('udp4');
const PORT = Number.parseInt(process.env.PORT ?? '51820', 10);
const HOST = process.env.HOST ?? '0.0.0.0';

if (Number.isNaN(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error('PORT must be a number between 1 and 65535');
}

server.on('listening', () => {
  const addr = server.address();
  console.log(`UDP server listening on ${addr.address}:${addr.port}`);
});

server.on('message', (msg, rinfo) => {
  console.log(`Received "${msg}" from ${rinfo.address}:${rinfo.port}`);

  server.send(msg, rinfo.port, rinfo.address, err => {
    if (err) {
      console.error(err);
      return;
    }

    console.log(`Echo sent back to ${rinfo.address}:${rinfo.port}`);
  });
});

server.on('error', err => {
  console.error(err);
  server.close();
});

server.bind(PORT, HOST);
