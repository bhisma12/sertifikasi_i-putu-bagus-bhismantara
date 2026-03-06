/**
 * @file Room.js
 * @description Berisi class model dengan penerapan OOP secara komprehensif
 */

/**
 * Simulasi Interface di JavaScript.
 * Jika method ini tidak di-override oleh class turunan, program akan error.
 */
class IRoomAction {
  getDetails() {
    throw new Error(
      "Method getDetails() harus diimplementasikan (Interface Rule)"
    );
  }
}

/**
 * Class dasar (Base Class)
 * Menerapkan Inheritance dari IRoomAction
 */
class Room extends IRoomAction {
  // Hak akses tipe data private dengan sintaks '#' (Encapsulation)
  #roomType;
  #pricePerNight;

  /**
   * Constructor dengan simulasi Overloading berdasarkan jumlah parameter
   * @param {string} roomType - Tipe kamar
   * @param {number} pricePerNight - Harga per malam
   * @param {number} [capacity] - Kapasitas (opsional untuk overloading)
   */
  constructor(roomType, pricePerNight, capacity) {
    super();
    this.#roomType = roomType;
    this.#pricePerNight = pricePerNight;

    // Simulasi Overloading: Perilaku berbeda jika capacity diisi atau tidak
    if (capacity !== undefined) {
      this.capacity = capacity;
    } else {
      this.capacity = 2; // Default
    }
  }

  // Properties (Getter & Setter)
  get roomType() {
    return this.#roomType;
  }
  set roomType(value) {
    this.#roomType = value;
  }

  get pricePerNight() {
    return this.#pricePerNight;
  }

  /**
   * Method untuk menghitung total harga yang nanti akan mengalami Polymorphism
   * @param {number} nights - Jumlah malam
   * @returns {number}
   */
  calculateTotal(nights) {
    return this.#pricePerNight * nights;
  }

  // Implementasi Method dari "Interface" IRoomAction
  getDetails() {
    return `Tipe: ${this.#roomType} | Kapasitas: ${this.capacity} Orang`;
  }
}

/**
 * Class VIPRoom menerapkan Inheritance dari Room
 */
class VIPRoom extends Room {
  #extraService;

  constructor(roomType, pricePerNight, capacity, extraService) {
    super(roomType, pricePerNight, capacity);
    this.#extraService = extraService;
  }

  /**
   * Polymorphism: Mengubah behavior calculateTotal dari parent class
   * Menambahkan pajak layanan VIP sebesar 15%
   */
  calculateTotal(nights) {
    const baseTotal = super.calculateTotal(nights);
    return baseTotal + baseTotal * 0.15;
  }

  // Polymorphism: Meng-override method interface
  getDetails() {
    return `${super.getDetails()} | Ekstra Layanan: ${this.#extraService}`;
  }
}

module.exports = { Room, VIPRoom };
