const { connectDB } = require("./db");

async function runPasokan() {
  const { client, db } = await connectDB();

  try {
    const pasokan = db.collection("pasokan");

    await pasokan.deleteMany({});
    await pasokan.insertMany([
      {
        id_pasokan: "PSK242",
        id_pemasok: "PMS242",
        id_karyawan: "KRY242",
        tanggal_pasokan: "2026-12-01",
        total_pasokan: 5000000
      },
      {
        id_pasokan: "PSK243",
        id_pemasok: "PMS243",
        id_karyawan: "KRY242",
        tanggal_pasokan: "2026-12-02",
        total_pasokan: 6400000
      }
    ]);

    const dataPasokan = await pasokan.find().toArray();
    console.log("Data koleksi pasokan:", dataPasokan);
  } finally {
    await client.close();
  }
}

runPasokan().catch(console.error);