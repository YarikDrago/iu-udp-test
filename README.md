# IU UDP Test

Simple Node.js project for testing UDP echo messages.

## Requirements

- Node.js 18 or newer
- npm

## Setup

Install dependencies:

```bash
npm install
```

Create local environment file if it does not exist:

```bash
cp .env.example .env
```

Default configuration:

```env
PORT=51820
HOST=0.0.0.0
```

## Run Server

```bash
npm start
```

Expected output:

```text
UDP server listening on 0.0.0.0:51820
```

## Test With Client

In another terminal, run:

```bash
npm run client
```

Or send a custom message:

```bash
npm run client -- "Test message"
```

The client sends a UDP packet to `127.0.0.1:${PORT}` by default. To test another host, set `CLIENT_HOST`:

```bash
CLIENT_HOST=192.168.1.10 npm run client -- "Hello remote UDP"
```

On Windows PowerShell:

```powershell
$env:CLIENT_HOST="192.168.1.10"; npm run client -- "Hello remote UDP"
```

## Files

- `src/server.js` - UDP echo server
- `src/client.js` - UDP test client
- `.env` - local environment variables
- `.env.example` - example environment variables
- `.gitignore` - ignored local files and dependencies
