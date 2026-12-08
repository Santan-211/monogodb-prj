
const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://itzsan2007_db_user:dada222@cluster0.elop6pm.mongodb.net/";

const client = new MongoClient(uri);

async function run() {
    try {
        await client.connect();

        const db = client.db("contact");
        const collection = db.collection("contactlist");

        const contacts = await collection.find().toArray();

        console.log(contacts);

    } catch (error) {
        console.log(error);
    } finally {
        await client.close();
    }
}

run();
