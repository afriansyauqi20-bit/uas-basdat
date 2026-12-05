const { connectDB } = require("./db");

async function runKaryawan() {
  const { client, db } = await connectDB();

  try {
    const karyawan = db.collection("karyawan");

    await karyawan.deleteMany({});
    await karyawan.insertMany([
      {
        id_karyawan: "KRY242",
        nama_karyawan: "Raka",
        jabatan: "Operator Studio",
        shift_kerja: ["Pagi"]
      },
      {
        id_karyawan: "KRY243",
        nama_karyawan: "Nadia",
        jabatan: "Kasir",
        shift_kerja: ["Sore"]
      }
    ]);

    const dataKaryawan = await karyawan.find().toArray();
    console.log("Data koleksi karyawan:", dataKaryawan);
  } finally {
    await client.close();
  }
}

runKaryawan().catch(console.error);