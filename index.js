/**
 * @file index.js
 * @description File utama untuk menjalankan aplikasi CLI Reservasi
 */

const readline = require("readline-sync");
const fs = require("fs");
const db = require("./db/database");
const { Room, VIPRoom } = require("./models/Room");

/**
 * Fungsi/Prosedur untuk menyimpan data ke Database
 */
function saveToDatabase(guestName, roomType, nights, totalPrice) {
  const query = `INSERT INTO reservations (guestName, roomType, nights, totalPrice) VALUES (?, ?, ?, ?)`;
  db.run(query, [guestName, roomType, nights, totalPrice], function (err) {
    if (err) console.error("Gagal menyimpan ke database", err);
  });
}

/**
 * Fungsi untuk menyimpan struk (receipt) ke file TXT di media penyimpanan lokal
 */
function saveReceiptToFile(data) {
  const content = `\n--- STRUK RESERVASI JINENG GUEST HOUSE ---\n${data}\n------------------------------------------\n`;
  // Membaca/Menyimpan ke media penyimpan (File I/O)
  fs.appendFileSync("receipts.txt", content, "utf8");
  console.log("Struk berhasil disimpan ke media penyimpan (receipts.txt)");
}

/**
 * Fungsi utama (Main Routine)
 */
function main() {
  let isRunning = true;

  // Menerapkan tipe data Array untuk menampung riwayat sesi ini
  const sessionHistory = [];

  // Pengulangan Do While dan antarmuka I/O pengguna
  do {
    console.log("\n=== SISTEM RESERVASI JINENG GUEST HOUSE ===");
    console.log("1. Pesan Kamar Standard");
    console.log("2. Pesan Kamar VIP");
    console.log("3. Lihat Riwayat Sesi Ini (Array)");
    console.log("4. Keluar");

    let choice = readline.question("Pilih menu (1-4): ");

    // Struktur kontrol percabangan (if..else if..else)
    if (choice === "1" || choice === "2") {
      let guestName = readline.question("Masukkan Nama Tamu: ");
      let nights = parseInt(readline.question("Jumlah Malam: "));

      let room, totalPrice;

      if (choice === "1") {
        // Instansiasi Standard Room
        room = new Room("Standard Room", 300000);
      } else {
        // Instansiasi VIP Room
        room = new VIPRoom(
          "VIP Suite",
          800000,
          4,
          "Akses Kolam Renang Privat & Sarapan"
        );
      }

      // Memanggil method yang sudah di-override (Polymorphism)
      totalPrice = room.calculateTotal(nights);

      let receiptData = `Tamu: ${guestName}\n${room.getDetails()}\nMalam: ${nights}\nTotal Biaya: Rp${totalPrice}`;
      console.log(`\n${receiptData}`);

      // Simpan ke Array, Database, dan File System
      sessionHistory.push({ guestName, type: room.roomType, totalPrice });
      saveToDatabase(guestName, room.roomType, nights, totalPrice);
      saveReceiptToFile(receiptData);
    } else if (choice === "3") {
      console.log("\n--- Riwayat Sesi Saat Ini ---");
      if (sessionHistory.length === 0) {
        console.log("Belum ada transaksi di sesi ini.");
      } else {
        // Menerapkan pengulangan For pada Array
        for (let i = 0; i < sessionHistory.length; i++) {
          console.log(
            `${i + 1}. ${sessionHistory[i].guestName} - ${
              sessionHistory[i].type
            } - Rp${sessionHistory[i].totalPrice}`
          );
        }
      }
    } else if (choice === "4") {
      console.log("Terima kasih telah menggunakan sistem Jineng Guest House.");
      isRunning = false;
    } else {
      console.log("Input tidak valid. Silakan coba lagi.");
    }
  } while (isRunning);
}

// Menjalankan program utama
main();
