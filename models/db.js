const { MongoClient } = require('mongodb');

const dbURL = process.env.ATLAS_URI;
const client = new MongoClient(dbURL);

let db;

async function connectToDB() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    db = client.db("ai_tutor_db"); // Rubric requires name cs355db
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
}

function getCollection(collectionName) {
  if (!db) {
    throw new Error('Database connection not established.');
  }
  return db.collection(collectionName);
}

module.exports = { connectToDB, getCollection };