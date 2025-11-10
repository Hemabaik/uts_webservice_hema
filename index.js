const express = require('express');
const bodyParser = require('body-parser');
const sequelize = require('./config/database');
const AnggotaBimbel = require('./models/AnggotaBimbelModel');

const app = express();
const port = 3000;

app.use(bodyParser.json());

// Sinkronisasi database
sequelize.sync().then(() => {
    console.log('Database berhasil disinkronkan');
}).catch((error) => {
    console.error('Gagal sinkronisasi database:', error);
});

// GET - Mendapatkan semua anggota bimbel
app.get('/anggota-bimbel', async (req, res) => {
    try {
        const anggotaBimbel = await AnggotaBimbel.findAll();
        res.json(anggotaBimbel);
    } catch (error) {
        res.status(500).json({ pesan: 'Terjadi kesalahan saat mengambil data anggota bimbel' });
    }
});

// GET - Mendapatkan satu anggota bimbel berdasarkan ID
app.get('/anggota-bimbel/:id', async (req, res) => {
    try {
        const anggota = await AnggotaBimbel.findByPk(req.params.id);
        if (anggota) {
            res.json(anggota);
        } else {
            res.status(404).json({ pesan: 'Anggota bimbel tidak ditemukan' });
        }
    } catch (error) {
        res.status(500).json({ pesan: 'Terjadi kesalahan saat mengambil data anggota bimbel' });
    }
});

// POST - Menambah anggota bimbel baru
app.post('/anggota-bimbel', async (req, res) => {
    try {
        const anggotaBaru = await AnggotaBimbel.create(req.body);
        res.status(201).json(anggotaBaru);
    } catch (error) {
        res.status(400).json({ pesan: 'Gagal menambah anggota bimbel baru', error: error.message });
    }
});

// PUT - Mengupdate data anggota bimbel
app.put('/anggota-bimbel/:id', async (req, res) => {
    try {
        const anggota = await AnggotaBimbel.findByPk(req.params.id);
        if (anggota) {
            await anggota.update(req.body);
            res.json(anggota);
        } else {
            res.status(404).json({ pesan: 'Anggota bimbel tidak ditemukan' });
        }
    } catch (error) {
        res.status(400).json({ pesan: 'Gagal mengupdate data anggota bimbel', error: error.message });
    }
});

// DELETE - Menghapus anggota bimbel
app.delete('/anggota-bimbel/:id', async (req, res) => {
    try {
        const anggota = await AnggotaBimbel.findByPk(req.params.id);
        if (anggota) {
            await anggota.destroy();
            res.json({ pesan: 'Anggota bimbel berhasil dihapus' });
        } else {
            res.status(404).json({ pesan: 'Anggota bimbel tidak ditemukan' });
        }
    } catch (error) {
        res.status(500).json({ pesan: 'Gagal menghapus anggota bimbel', error: error.message });
    }
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});
