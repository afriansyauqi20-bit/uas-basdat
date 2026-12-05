const express = require("express");
const { connectDB } = require("./db");

const app = express();
const PORT = 3000;

app.use(express.json());

// Mapping nama koleksi dengan nama field Primary Key masing-masing
const COLLECTION_KEYS = {
  pelanggan: "id_pelanggan",
  karyawan: "id_karyawan",
  pemasok: "id_pemasok",
  kurir: "id_kurir",
  studio_musik: "id_studio",
  alat_musik: "id_alat_musik",
  transaksi_penyewaan: "id_transaksi_penyewaan",
  transaksi_penjualan: "id_transaksi_penjualan",
  detail_penjualan: "id_detail_penjualan",
  pasokan: "id_pasokan",
  detail_pasokan: "id_detail_pasokan",
  pembayaran_penyewaan: "id_pembayaran_sewa",
  pembayaran_penjualan: "id_pembayaran_jual"
};

app.get("/", (req, res) => {
  res.json({
    status: "OK",
    database: "usahastudiomusic",
    koleksi: Object.keys(COLLECTION_KEYS)
  });
});

// Route khusus pengurutan harga sewa studio_musik
app.get("/studio-musik/sort", async (req, res) => {
  const { client, db } = await connectDB();
  try {
    const arah = req.query.dir === "desc" ? -1 : 1;
    const data = await db
      .collection("studio_musik")
      .find()
      .sort({ harga_sewa: arah })
      .toArray();
    res.json({ total: data.length, data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    await client.close();
  }
});

// Route khusus $push alat_tambahan pada transaksi_penyewaan
app.patch("/transaksi-penyewaan/:id/push-alat", async (req, res) => {
  const { client, db } = await connectDB();
  try {
    const id = req.params.id;
    const itemBaru = req.body.alat_tambahan || "Stand Mic";

    const col = db.collection("transaksi_penyewaan");
    await col.updateOne(
      { id_transaksi_penyewaan: id },
      { $push: { alat_tambahan: itemBaru } }
    );

    const updated = await col.findOne({ id_transaksi_penyewaan: id });
    res.json({ message: "Berhasil $push ke alat_tambahan", data: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    await client.close();
  }
});

// Otomatis membuat rute GET, POST, PATCH (Edit), dan DELETE untuk semua 13 koleksi
for (const [namaKoleksi, keyField] of Object.entries(COLLECTION_KEYS)) {
  // 1. GET semua data
  app.get(`/${namaKoleksi}`, async (req, res) => {
    const { client, db } = await connectDB();
    try {
      const data = await db.collection(namaKoleksi).find().toArray();
      res.json({ koleksi: namaKoleksi, total: data.length, data });
    } catch (err) {
      res.status(500).json({ error: err.message });
    } finally {
      await client.close();
    }
  });

  // 2. POST tambah data baru
  app.post(`/${namaKoleksi}`, async (req, res) => {
    const { client, db } = await connectDB();
    try {
      const dataBaru = req.body;
      await db.collection(namaKoleksi).insertOne(dataBaru);
      res.status(201).json({
        message: `Data berhasil ditambahkan ke ${namaKoleksi}`,
        payload: dataBaru
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    } finally {
      await client.close();
    }
  });

  // 3. PATCH edit data berdasarkan ID koleksi (misal: /pelanggan/PLG242)
  app.patch(`/${namaKoleksi}/:id`, async (req, res) => {
    const { client, db } = await connectDB();
    try {
      const id = req.params.id;
      const perubahan = req.body;
      delete perubahan._id; // mencegah error update _id

      const col = db.collection(namaKoleksi);
      const hasil = await col.updateOne(
        { [keyField]: id },
        { $set: perubahan }
      );

      if (hasil.matchedCount === 0) {
        return res.status(404).json({ message: `Data dengan ${keyField}=${id} tidak ditemukan` });
      }

      const dataTerbaru = await col.findOne({ [keyField]: id });
      res.json({
        message: `Data pada ${namaKoleksi} berhasil diupdate`,
        payload: dataTerbaru
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    } finally {
      await client.close();
    }
  });

  // 4. DELETE hapus data berdasarkan ID koleksi (misal: /pelanggan/PLG243)
  app.delete(`/${namaKoleksi}/:id`, async (req, res) => {
    const { client, db } = await connectDB();
    try {
      const id = req.params.id;
      const hasil = await db.collection(namaKoleksi).deleteOne({ [keyField]: id });

      if (hasil.deletedCount === 0) {
        return res.status(404).json({ message: `Data dengan ${keyField}=${id} tidak ditemukan` });
      }

      res.json({
        payload: null,
        message: `Data pada ${namaKoleksi} telah dihapus`
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    } finally {
      await client.close();
    }
  });
}

app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});