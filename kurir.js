const { connectDB } = require("./db");

async function runKurir() {
  const { client, db } = await connectDB();

  try {
    const kurir = db.collection("kurir");

    await kurir.deleteMany({});
    await kurir.insertMany([
      {
        id_kurir: "KRR242",
        nama_kurir: "Ainur Rosid",
        no_hp_kurir: "085678901242",
        area_antar: ["Surabaya"]
      },
      {
        id_kurir: "KRR243",
        nama_kurir: "Bima",
        no_hp_kurir: "085678901243",
        area_antar: ["Kediri", "Nganjuk"]
      }
    ]);

    const dataKurir = await kurir.find().toArray();
    console.log("Data koleksi kurir:", dataKurir);
  } finally {
    await client.close();
  }
}

runKurir().catch(console.error);