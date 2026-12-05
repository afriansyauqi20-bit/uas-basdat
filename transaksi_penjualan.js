const { connectDB } = require("./db");

async function runTransaksiPenjualan() {
  const { client, db } = await connectDB();

  try {
    const transaksiPenjualan = db.collection("transaksi_penjualan");

    await transaksiPenjualan.deleteMany({});
    await transaksiPenjualan.insertMany([
      {
        id_transaksi_penjualan: "PNJ242",
        id_pelanggan: "PLG242",
        id_karyawan: "KRY243",
        total_bayar: 2500000,
        bonus_item: ["Pick"]
      },
      {
        id_transaksi_penjualan: "PNJ243",
        id_pelanggan: "PLG243",
        id_karyawan: "KRY243",
        total_bayar: 3200000,
        bonus_item: []
      }
    ]);

    const dataJual = await transaksiPenjualan.find().toArray();
    console.log("Data koleksi transaksi_penjualan:", dataJual);
  } finally {
    await client.close();
  }
}

runTransaksiPenjualan().catch(console.error);