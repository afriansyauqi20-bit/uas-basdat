const { connectDB } = require("./db");

async function runPembayaranPenjualan() {
  const { client, db } = await connectDB();

  try {
    const pembayaranPenjualan = db.collection("pembayaran_penjualan");

    await pembayaranPenjualan.deleteMany({});
    await pembayaranPenjualan.insertMany([
      {
        id_pembayaran_jual: "BYR_PNJ242",
        id_transaksi_penjualan: "PNJ242",
        id_kurir: "KRR242",
        metode_pembayaran: "QRIS",
        jumlah_bayar: 2500000,
        status_pembayaran: "Lunas"
      },
      {
        id_pembayaran_jual: "BYR_PNJ243",
        id_transaksi_penjualan: "PNJ243",
        id_kurir: "KRR243",
        metode_pembayaran: "Transfer",
        jumlah_bayar: 3200000,
        status_pembayaran: "Lunas"
      }
    ]);

    const dataBayarJual = await pembayaranPenjualan.find().toArray();
    console.log("Data koleksi pembayaran_penjualan:", dataBayarJual);
  } finally {
    await client.close();
  }
}

runPembayaranPenjualan().catch(console.error);