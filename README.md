# Redis Node.js Demos

Small collection of demo scripts showing basic Redis usage from Node.js.

Files
- [ioredis.js](ioredis.js) — demo using ioredis; see function [`ioRedisDemo`](ioredis.js).
- [server.js](server.js) — basic string/increment demos; see [`connectToRedis`](server.js).
- [redisDataStructures.js](redisDataStructures.js) — examples for strings, lists, sets, sorted sets, hashes; see [`connectToRedis`](redisDataStructures.js).
- [pubsub.js](pubsub.js) — publish/subscribe and pipelines/transactions examples; see [`connectToRedis`](pubsub.js).
- [package.json](package.json) — project metadata and scripts.
- [.gitignore](.gitignore)

Prerequisites
- Redis server running on localhost:6379
- Node.js (v16+ recommended)

Setup
```bash
npm install
```

Run a demo
- Run ioredis demo (default start script):
```bash
npm start
# or
node ioredis.js
```
- Run the other demos:
```bash
node server.js
node redisDataStructures.js
node pubsub.js
```

Notes
- Each demo connects to Redis at localhost:6379 and calls `client.quit()` when finished.
- The demo files include commented snippets you can enable to try specific commands (lists, sets, hashes, pub/sub, pipelines, transactions).

License
- ISC (see [package.json](package.json))
