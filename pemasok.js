const { connectDB } = require("./db");
async function runPemasok() {
  const { client, db } = await connectDB();

  try {
    const pemasok = db.collection("pemasok");

    await pemasok.deleteMany({});
    await pemasok.insertMany([
      {
        id_pemasok: "PMS242",
        nama_pemasok: "Suara Nusantara",
        kontak_pemasok: "081234567242",
        jenis_alat: ["Gitar"]
      },
      {
        id_pemasok: "PMS243",
        nama_pemasok: "Nada Jaya",
        kontak_pemasok: "081234567243",
        jenis_alat: ["Drum", "Keyboard"]
      }
    ]);

    const dataPemasok = await pemasok.find().toArray();
    console.log("Data koleksi pemasok:", dataPemasok);
  } finally {
    await client.close();
  }
}

runPemasok().catch(console.error);