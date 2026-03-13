const express = require('express');
const app = express();
const path = require('path'); 
require('dotenv').config();

const barangController = require('./controllers/barangController');

app.set('view engine', 'ejs');

app.set('views', path.join(__dirname, 'views')); 

app.get('/', (req, res) => {
    res.redirect('/barang');
});

// Middleware agar Express bisa membaca data dari form (URL-encoded) dan JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Route yang sudah ada
app.get('/barang', barangController.getBarang);

//  Route untuk fitur Tambah Barang
app.get('/barang/create', barangController.createBarang); 
app.post('/barang', barangController.storeBarang);        
app.get('/barang', barangController.getBarang);

// Tambahkan Route untuk Edit & Delete 
app.get('/barang/edit/:id', barangController.editBarang);
app.post('/barang/edit/:id', barangController.updateBarang);
app.post('/barang/delete/:id', barangController.deleteBarang);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});