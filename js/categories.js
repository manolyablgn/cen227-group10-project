// Etkinlik verisi data.js'den gelir
const allEvents = window.EVENTS_DATA || [];

// 1500 -> "1.500 ₺"
function formatPrice(value) {
  return value.toLocaleString("tr-TR") + " ₺";
}

// "2026-12-15" -> "15.12.2026"
function formatDate(value) {
  return value.split("-").reverse().join(".");
}

// Tabloya bir satır ekler. textContent kullanıldığı için
// kullanıcının yazdığı metin HTML olarak çalışmaz.
function addRow(tbody, values, numericFrom) {
  const row = document.createElement("tr");
  values.forEach(function (value, index) {
    const cell = document.createElement("td");
    cell.textContent = value;
    if (index >= numericFrom) cell.className = "num";
    row.appendChild(cell);
  });
  tbody.appendChild(row);
}

// Tablo boşsa tek satırlık bilgi mesajı gösterir
function addMessage(tbody, text) {
  const row = document.createElement("tr");
  const cell = document.createElement("td");
  cell.colSpan = 6;
  cell.className = "empty";
  cell.textContent = text;
  row.appendChild(cell);
  tbody.appendChild(row);
}

// 1. tablo: her etkinliğin her bilet kategorisi
function showCategories() {
  const tbody = document.getElementById("category-body");

  allEvents.forEach(function (event) {
    event.biletKategorileri.forEach(function (category) {
      addRow(tbody, [
        event.ad,
        formatDate(event.tarih),
        event.sehir,
        category.ad,
        formatPrice(category.fiyat),
        category.kontenjan
      ], 4);
    });
  });

  if (allEvents.length === 0) addMessage(tbody, "Etkinlik verisi bulunamadı.");
}

// localStorage'daki biletleri okur; veri yoksa veya bozuksa boş liste döner
function readTickets() {
  try {
    const tickets = JSON.parse(localStorage.getItem("biletler"));
    return Array.isArray(tickets) ? tickets : [];
  } catch (error) {
    return [];
  }
}

// 2. tablo: satın alınan biletler ve toplam tutar
function showTickets() {
  const tbody = document.getElementById("ticket-body");
  tbody.textContent = "";
  let total = 0;

  readTickets().forEach(function (ticket) {
    if (!ticket) return;

    const event = allEvents.find(function (e) {
      return e.id === Number(ticket.etkinlikId);
    });
    if (!event) return;

    const category = event.biletKategorileri.find(function (c) {
      return c.ad === ticket.kategori;
    });
    const quantity = Number(ticket.adet);
    if (!category || !(quantity > 0)) return;

    const amount = category.fiyat * quantity;
    total += amount;

    addRow(tbody, [
      ticket.adSoyad,
      event.ad,
      category.ad,
      quantity,
      formatPrice(category.fiyat),
      formatPrice(amount)
    ], 3);
  });

  if (!tbody.hasChildNodes()) addMessage(tbody, "Henüz satın alınan bilet yok.");
  document.getElementById("total-price").textContent = formatPrice(total);
}

showCategories();
showTickets();
