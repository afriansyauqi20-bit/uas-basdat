const { connectDB } = require("./db");

async function runPembayaranPenyewaan() {
  const { client, db } = await connectDB();

  try {
    const pembayaranPenyewaan = db.collection("pembayaran_penyewaan");

    await pembayaranPenyewaan.deleteMany({});
    await pembayaranPenyewaan.insertMany([
      {
        id_pembayaran_sewa: "BYR_SW242",
        id_transaksi_penyewaan: "SW242",
        metode_pembayaran: "QRIS",
        jumlah_bayar: 120000,
        status_pembayaran: "Lunas"
      },
      {
        id_pembayaran_sewa: "BYR_SW243",
        id_transaksi_penyewaan: "SW243",
        metode_pembayaran: "Transfer",
        jumlah_bayar: 85000,
        status_pembayaran: "Pending"
      }
    ]);

    const dataBayarSewa = await pembayaranPenyewaan.find().toArray();
    console.log("Data koleksi pembayaran_penyewaan:", dataBayarSewa);
  } finally {
    await client.close();
  }
}

runPembayaranPenyewaan().catch(console.error);