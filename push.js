const { connectDB } = require("./db");

async function runPush() {
  const { client, db } = await connectDB();

  try {
    const transaksiPenyewaan = db.collection("transaksi_penyewaan");

    await transaksiPenyewaan.updateOne(
      { id_transaksi_penyewaan: "SW242" },
      { $push: { alat_tambahan: "Stand Mic" } }
    );

    const hasil = await transaksiPenyewaan.findOne({
      id_transaksi_penyewaan: "SW242"
    });

    console.log("Hasil transaksi_penyewaan setelah $push:", hasil);
  } finally {
    await client.close();
  }
}

runPush().catch(console.error);