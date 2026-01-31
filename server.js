const redis = require("redis");

const client = redis.createClient({
    host: "localhost",
    port: "6379"
})

client.on("error", (error) => {
    console.log(error, ".......error occured......")
})

const connectToRedis = async () => {
    try {
        await client.connect();
        console.log("connected to redis");

        // const setKeyValue = await client.set("key", "abhishek");
        // console.log(setKeyValue);
        // const getValue = await client.get("key");
        // console.log(getValue);

        const setValue = await client.set("key", 100);
        console.log(setValue, "value set");

        const incrementValue = await client.incrBy("key", 10);
        console.log(incrementValue);

        const decrementValue = await client.decr("key");
        await client.decr("key");
        await client.decr("key");
        await client.decr("key");
        await client.decr("key");
        await client.decr("key");

        console.log(await client.get("key"));
    } catch (error) {
        console.log(error, ".....error occured while connecting to redis.....")
    } finally {
        await client.quit();
    }
}

connectToRedis();