const { MongoClient } = require("mongodb");

const URI = "mongodb://127.0.0.1:27017";
const DB_NAME = "usahastudiomusic";

const client = new MongoClient(URI);

async function connectDB() {
  await client.connect();
  const db = client.db(DB_NAME);
  console.log("Terhubung ke database:", DB_NAME);
  return { client, db };
}

module.exports = { connectDB };