const { connectDB } = require("./db");

async function runTransaksiPenyewaan() {
  const { client, db } = await connectDB();

  try {
    const transaksiPenyewaan = db.collection("transaksi_penyewaan");

    await transaksiPenyewaan.deleteMany({});
    await transaksiPenyewaan.insertMany([
      {
        id_transaksi_penyewaan: "SW242",
        id_pelanggan: "PLG242",
        id_studio: "STD242",
        total_biaya: 120000,
        alat_tambahan: ["Kabel XLR"]
      },
      {
        id_transaksi_penyewaan: "SW243",
        id_pelanggan: "PLG243",
        id_studio: "STD244",
        total_biaya: 85000,
        alat_tambahan: []
      }
    ]);

    const dataSewa = await transaksiPenyewaan.find().toArray();
    console.log("Data koleksi transaksi_penyewaan:", dataSewa);
  } finally {
    await client.close();
  }
}

runTransaksiPenyewaan().catch(console.error);