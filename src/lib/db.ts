import { MongoClient, Db } from "mongodb";
const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/salonbook";
async function connect(): Promise<{ client: MongoClient; db: Db }> {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  await client.connect();
  return { client, db: client.db() };
}
export { connect as clientPromiseDb };
export default connect;
