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

        // const suscriber = client.duplicate();
        // await suscriber.connect()
        // console.log("connected to subscriber");

        // await suscriber.subscribe("dummyChannel", (message, channel) => {
        //     console.log(`Message received from ${channel}: ${message}`);
        // })

        // await client.publish("dummyChannel", "hi hello how are you")
        // await client.publish("dummyChannel", "hi hello how are you sending again");

        // await new Promise((resolve) => setTimeout(resolve, "3000"))

        // await suscriber.unsubscribe("dummyChannel");
        // await suscriber.quit();


        const multipleCommands = client.multi();

        // multipleCommands.set("key-transaction1", "value1");
        // multipleCommands.set("key-transaction2", "value2");
        // multipleCommands.get("key-transaction1");
        // multipleCommands.get("key-transaction2");

        // const results = await multipleCommands.exec();
        // console.log(results);

        const pipeline = client.multi();
        multipleCommands.set("key-pipeline1", "value1");
        multipleCommands.set("key-pipeline2", "value2");
        multipleCommands.get("key-pipeline1");
        multipleCommands.get("key-pipeline2");

        const pipelineresults = await multipleCommands.exec();
        console.log(pipelineresults);

        const pipelineOne = client.multi()

        for(let i=0; i<10; i++){
            pipeline.set(`user:${i}:action`, `Action ${i} in progress`)
        }

        console.log(await pipelineOne.exec())
    } catch (error) {
        console.log(error, ".....error occured while connecting to redis.....")
    } finally { ``
        await client.quit();
    }
}

connectToRedis();