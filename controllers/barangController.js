const { Barang } = require('../models');

const getBarang = async (req, res) => {
    try {
        const barang = await Barang.findAll();
        res.render('barang/index', { barang: barang });
    } catch (error) {
        res.status(500).send("Terjadi kesalahan pada server");
    }
};

// 1. Fungsi untuk menampilkan halaman form tambah barang
const createBarang = (req, res) => {
    res.render('barang/create');
};

// 2. Fungsi untuk menangani proses simpan data dari form
const storeBarang = async (req, res) => {
    try {
        await Barang.create({
            kode: req.body.kode,
            nama: req.body.nama,
            kategori: req.body.kategori,
            jumlah: req.body.jumlah
        });
        res.redirect('/barang'); 
    } catch (error) {
        res.status(500).send("Gagal menyimpan data barang");
    }
};

// 3. Fungsi untuk memaparkan borang Edit
const editBarang = async (req, res) => {
    try {
        const id = req.params.id;
        const barang = await Barang.findByPk(id); 
        
        if (!barang) {
            return res.status(404).send("Data barang tidak ditemui");
        }
        res.render('barang/edit', { barang: barang });
    } catch (error) {
        res.status(500).send("Terjadi ralat pada pelayan");
    }
};

const updateBarang = async (req, res) => {
    try {
        const id = req.params.id;
        await Barang.update({
            kode: req.body.kode,
            nama: req.body.nama,
            kategori: req.body.kategori,
            jumlah: req.body.jumlah
        }, {
            where: { id: id }
        });
        res.redirect('/barang'); 
    } catch (error) {
        res.status(500).send("Gagal mengemas kini data barang");
    }
};

const deleteBarang = async (req, res) => {
    try {
        const id = req.params.id;
        await Barang.destroy({
            where: { id: id }
        });
        res.redirect('/barang');
    } catch (error) {
        res.status(500).send("Gagal memadam data barang");
    }
};

module.exports = { 
    getBarang, 
    createBarang, 
    storeBarang, 
    editBarang, 
    updateBarang, 
    deleteBarang 
};