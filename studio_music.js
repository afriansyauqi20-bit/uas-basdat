const { connectDB } = require("./db");

async function runStudioMusik() {
  const { client, db } = await connectDB();

  try {
    const studioMusik = db.collection("studio_musik");

    await studioMusik.deleteMany({});
    await studioMusik.insertMany([
      {
        id_studio: "STD242",
        nama_studio: "Studio Utama 242",
        harga_sewa: 120000,
        status_studio: "Tersedia",
        fasilitas: ["Drum Set"]
      },
      {
        id_studio: "STD243",
        nama_studio: "Studio Recording",
        harga_sewa: 180000,
        status_studio: "Tersedia",
        fasilitas: ["Mixer", "Mic"]
      },
      {
        id_studio: "STD244",
        nama_studio: "Studio Latihan A",
        harga_sewa: 85000,
        status_studio: "Disewa",
        fasilitas: ["Ampli Gitar"]
      }
    ]);

    const dataStudio = await studioMusik.find().sort({ harga_sewa: 1 }).toArray();
    console.log("Data koleksi studio_musik (harga_sewa ASC):", dataStudio);
  } finally {
    await client.close();
  }
}

runStudioMusik().catch(console.error);