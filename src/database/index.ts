import { MongoClient } from "mongodb";
// Replace the uri string with your connection string.
const uri =
  "mongodb+srv://beta-user:cr1vVwuAhX1unaJK@cluster0.c1tbi1c.mongodb.net/test";
const client = new MongoClient(uri);
async function run() {
  try {
    const database = client.db('dnotifier');
    const table = database.collection('contracts');
    // Query for a movie that has the title 'Back to the Future'
    const query = { title: 'Back to the Future' };
  //  table.insertOne({});
   // const movie = await movies.findOne(query);
  //  console.log(movie);
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);