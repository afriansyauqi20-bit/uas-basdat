const { connectDB } = require("./db");

async function runAlatMusik() {
  const { client, db } = await connectDB();

  try {
    const alatMusik = db.collection("alat_musik");

    await alatMusik.deleteMany({});
    await alatMusik.insertMany([
      {
        id_alat_musik: "ALT242",
        nama_alat_musik: "Gitar Elektrik 242",
        kategori: "Gitar",
        harga_jual: 2500000,
        kelengkapan: ["Kabel Jack"]
      },
      {
        id_alat_musik: "ALT243",
        nama_alat_musik: "Keyboard Digital",
        kategori: "Keyboard",
        harga_jual: 3200000,
        kelengkapan: ["Adaptor"]
      },
      {
        id_alat_musik: "ALT244",
        nama_alat_musik: "Snare Drum",
        kategori: "Drum",
        harga_jual: 950000,
        kelengkapan: ["Stick Drum"]
      }
    ]);

    const dataAlat = await alatMusik.find().sort({ harga_jual: 1 }).toArray();
    console.log("Data koleksi alat_musik (harga_jual ASC):", dataAlat);
  } finally {
    await client.close();
  }
}

runAlatMusik().catch(console.error);