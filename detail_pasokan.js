const { connectDB } = require("./db");

async function runDetailPasokan() {
  const { client, db } = await connectDB();

  try {
    const detailPasokan = db.collection("detail_pasokan");

    await detailPasokan.deleteMany({});
    await detailPasokan.insertMany([
      {
        id_detail_pasokan: "DPSK242",
        id_pasokan: "PSK242",
        id_alat_musik: "ALT242",
        jumlah_masuk: 2,
        harga_beli: 2500000,
        subtotal: 5000000
      },
      {
        id_detail_pasokan: "DPSK243",
        id_pasokan: "PSK243",
        id_alat_musik: "ALT243",
        jumlah_masuk: 2,
        harga_beli: 3200000,
        subtotal: 6400000
      }
    ]);

    const dataDetailPasokan = await detailPasokan.find().toArray();
    console.log("Data koleksi detail_pasokan:", dataDetailPasokan);
  } finally {
    await client.close();
  }
}

runDetailPasokan().catch(console.error);