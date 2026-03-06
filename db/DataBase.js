/**
 * @file database.js
 * @description Modul untuk mengelola koneksi basis data SQLite
 * Dokumentasi standar JSDoc diterapkan di seluruh fungsi
 */

const sqlite3 = require("sqlite3").verbose();

// Menginisialisasi database di dalam file lokal (media penyimpan)
const db = new sqlite3.Database("./jineng_guesthouse.db", (err) => {
  if (err) {
    console.error("Gagal terkoneksi ke database:", err.message);
  }
});

/**
 * Membuat tabel reservasi jika belum ada
 */
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS reservations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        guestName TEXT,
        roomType TEXT,
        nights INTEGER,
        totalPrice REAL
    )`);
});

module.exports = db;
