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



        /* ****************** String set, get, mset, mget ****************** */
        // await client.set("user:name", "abhishek kulkarni");
        // const getSingle = await client.get("user:name");
        // console.log(getSingle);

        // await client.mSet(["user:email", "abhishek@gmail.com", "user:age", "10", "user.gender", "M"])
        // const getMultiple = await client.mGet(["user:email", "user:age", "user.gender"]);
        // console.log(getMultiple);
        // getMultiple.forEach(element => {
        //     console.log(element);
        // });



        /* ****************** Lists Lpush, Rpush, Lrange, Lpop, Rpop ****************** */
        // await client.lPush("notes", ["note 1", "note 2", "note 3"]);
        // const getAllNotes = await client.lRange("notes", 0, -1);
        // console.log(getAllNotes);

        // const popNotesLeft = await client.lPop("notes");
        // console.log(popNotesLeft);

        // const popNotesRight = await client.rPop("notes");
        // console.log(popNotesRight);

        // const getAllNotesAfterPop = await client.lRange("notes", 0, -1);
        // console.log(getAllNotesAfterPop);

        // console.log(await client.lRem("notes", "10", "note 3"));
        // const getAllNotes = await client.lRange("notes", 0, -1);
        // console.log(getAllNotes);

        // await client.rPush("tasks", ["task 1", "task 2", "task 3"]);
        // const getAllTasks = await client.lRange("tasks", 0, -1);
        // console.log(getAllTasks);

        // // const popTask = await client.lPop("tasks");
        // // console.log(popTask);

        // const popTask = await client.rPop("tasks");
        // console.log(popTask);

        // const getAllTasksAfterPop = await client.lRange("tasks", 0, -1);
        // console.log(getAllTasksAfterPop);



        /* ****************** Sets sadd smembers sismember serem ****************** */
        // await client.sAdd("names", ["john", "carlos", "charlie"]);
        // const getNames = await client.sMembers("names");
        // console.log(getNames);

        // const isMember = await client.sIsMember("names", "charlie");
        // console.log(isMember);  

        // const removeMembers = await client.sRem("names", "charlie");
        // console.log(removeMembers);

        // const isMemberAfterRemoving = await client.sIsMember("names", "charlie");
        // console.log(isMemberAfterRemoving);  

        // const getNamesAfterRemoving = await client.sMembers("names");
        // console.log(getNamesAfterRemoving);



        /* ****************** Sorted sets zadd zrange zrank zrem ****************** */
        // await client.zAdd("hens", [
        //     {
        //         score: 10,
        //         value: "hen 1"
        //     },
        //     {
        //         score: 2,
        //         value: "hen 2"
        //     },
        //     {
        //         score: 390,
        //         value: "hen 3"
        //     }
        // ])
        // const getAllHens = await client.zRange("hens", 0, -1);
        // console.log(getAllHens);

        // const getAllHensWithScores = await client.zRangeWithScores("hens", 0, -1);
        // console.log(getAllHensWithScores);

        // const getAllHensWithRanks = await client.zRank("hens", "hen 2");
        // console.log(getAllHensWithRanks);

        // const getAllHensWithRanks = await client.zRem("hens", "hen 2");
        // console.log(getAllHensWithRanks);

        // const getAllHensAfterRemoving = await client.zRange("hens", 0, -1);
        // console.log(getAllHensAfterRemoving);        



        /* ****************** Hashes hget hset hgetall hdel ****************** */
        // await client.hSet("products", 
        //     {
        //         name: "product 1",
        //         description: "this is product 1",
        //         rating: "5"
        //     }
        // )
        const getProductName = await client.hGet("products", "name");
        console.log(getProductName);

        const getAllProduct = await client.hGetAll("products");
        console.log(getAllProduct);

    } catch (error) {
        console.log(error, ".....error occured while connecting to redis.....")
    } finally { ``
        await client.quit();
    }
}

connectToRedis();