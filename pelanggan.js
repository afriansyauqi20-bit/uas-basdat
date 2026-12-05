const { connectDB } = require("./db");

async function runPelanggan() {
  const { client, db } = await connectDB();

  try {
    const pelanggan = db.collection("pelanggan");

    await pelanggan.deleteMany({});
    await pelanggan.insertMany([
      {
        id_pelanggan: "PLG242",
        nama_pelanggan: "Afrian Syauqi",
        kota: "Surabaya",
        riwayat_catatan: ["Booking Malam"]
      },
      {
        id_pelanggan: "PLG243",
        nama_pelanggan: "Sella",
        kota: "Nganjuk",
        riwayat_catatan: ["Sewa Studio"]
      }
    ]);

    const dataPelanggan = await pelanggan.find().toArray();
    console.log("Data tabel/koleksi pelanggan:", dataPelanggan);
  } finally {
    await client.close();
  }
}

runPelanggan().catch(console.error);