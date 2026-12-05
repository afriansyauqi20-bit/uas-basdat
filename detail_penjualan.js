const { connectDB } = require("./db");

async function runDetailPenjualan() {
  const { client, db } = await connectDB();

  try {
    const detailPenjualan = db.collection("detail_penjualan");

    await detailPenjualan.deleteMany({});
    await detailPenjualan.insertMany([
      {
        id_detail_penjualan: "DPNJ242",
        id_transaksi_penjualan: "PNJ242",
        id_alat_musik: "ALT242",
        jumlah: 1,
        harga_satuan: 2500000,
        subtotal: 2500000
      },
      {
        id_detail_penjualan: "DPNJ243",
        id_transaksi_penjualan: "PNJ243",
        id_alat_musik: "ALT243",
        jumlah: 1,
        harga_satuan: 3200000,
        subtotal: 3200000
      }
    ]);

    const dataDetailJual = await detailPenjualan.find().toArray();
    console.log("Data koleksi detail_penjualan:", dataDetailJual);
  } finally {
    await client.close();
  }
}

runDetailPenjualan().catch(console.error);