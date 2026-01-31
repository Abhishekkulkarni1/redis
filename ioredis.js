const redis = require("ioredis");
//redis client library for node js

const initiate = new redis();

const ioRedisDemo = async () => {
  try {
    await initiate.set("key", "value");
    const getValue = await initiate.get("key");
    console.log(getValue);
  } catch (e) {
    console.error(e);
  } finally {
    initiate.quit();
  }
}

ioRedisDemo();