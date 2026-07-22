import 'dotenv/config';
import dgram from 'node:dgram';

const client = dgram.createSocket('udp4');
const PORT = Number.parseInt(process.env.PORT ?? '51820', 10);
const HOST = process.env.CLIENT_HOST ?? '127.0.0.1';
const MESSAGE = process.argv.slice(2).join(' ') || 'Hello UDP';

if (Number.isNaN(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error('PORT must be a number between 1 and 65535');
}

client.on('message', (msg, rinfo) => {
  console.log(`Received echo "${msg}" from ${rinfo.address}:${rinfo.port}`);
  client.close();
});

client.on('error', err => {
  console.error(err);
  client.close();
});

client.send(MESSAGE, PORT, HOST, err => {
  if (err) {
    console.error(err);
    client.close();
    return;
  }

  console.log(`Sent "${MESSAGE}" to ${HOST}:${PORT}`);
});
