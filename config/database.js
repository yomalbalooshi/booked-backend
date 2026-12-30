const mongoose = require('mongoose')

// await mongoose.connect(process.env.MONGODB_URI, {
//   dbName: "bookedDB",
//   minPoolSize: 0,
//   maxIdleTimeMS: 30000,
// })

const mongoUri=process.env.MONGODB_URI

async function start() {
  if (!mongoUri) {
    throw new Error("Missing MONGO_URL environment variable");
  }

  await mongoose.connect(mongoUri, {
    dbName: "bookedDB",
    minPoolSize: 0,
    maxIdleTimeMS: 30000,
  });

  // app.listen(port, "0.0.0.0", () => {
  //   console.log(`Listening on port ${port}`);
  // });
}

start().catch((err) => {
  console.error(err);
  process.exit(1);
});

// shortcut to mongoose.connection object
const db = mongoose.connection

db.on('connected', () => {
  console.log(`Connected to MongoDB ${db.name} at ${db.host}:${db.port}`)
})
