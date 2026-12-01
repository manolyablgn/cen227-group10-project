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
  return row;
}

// Tablo boşsa tek satırlık bilgi mesajı gösterir
function addMessage(tbody, text, colspan) {
  const row = document.createElement("tr");
  const cell = document.createElement("td");
  cell.colSpan = colspan;
  cell.className = "empty";
  cell.textContent = text;
  row.appendChild(cell);
  tbody.appendChild(row);
}

// 1. tablo: her etkinliğin her bilet kategorisi
const categoryRows = [];
allEvents.forEach(function (event) {
  event.biletKategorileri.forEach(function (category) {
    categoryRows.push({
      ad: event.ad,
      tarih: event.tarih,
      sehir: event.sehir,
      kategori: category.ad,
      fiyat: category.fiyat,
      kontenjan: category.kontenjan
    });
  });
});

let sortKey = null;
let sortDirection = 1; // 1: küçükten büyüğe, -1: büyükten küçüğe

// Seçili sütuna göre sıralar. Metinler Türkçe harf sırasına, sayılar değerine göre
// karşılaştırılır. Tarih "2026-12-15" biçiminde olduğu için metin olarak da doğru sıralanır.
function sortedRows() {
  const rows = categoryRows.slice();
  if (!sortKey) return rows;
  rows.sort(function (a, b) {
    const x = a[sortKey];
    const y = b[sortKey];
    const result = typeof x === "number" ? x - y : String(x).localeCompare(String(y), "tr");
    return result * sortDirection;
  });
  return rows;
}

function showCategories() {
  const tbody = document.getElementById("category-body");
  tbody.textContent = "";

  sortedRows().forEach(function (row) {
    addRow(tbody, [
      row.ad,
      formatDate(row.tarih),
      row.sehir,
      row.kategori,
      formatPrice(row.fiyat),
      row.kontenjan
    ], 4);
  });

  if (categoryRows.length === 0) addMessage(tbody, "Etkinlik verisi bulunamadı.", 6);
}

// Başlığa tıklayınca sıralamayı değiştirir; aynı başlığa tekrar tıklayınca yön tersine döner
function setupSorting() {
  const buttons = document.querySelectorAll(".sort-btn");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const key = button.dataset.key;
      sortDirection = sortKey === key ? -sortDirection : 1;
      sortKey = key;

      buttons.forEach(function (other) {
        other.parentElement.removeAttribute("aria-sort");
      });
      button.parentElement.setAttribute("aria-sort", sortDirection === 1 ? "ascending" : "descending");

      showCategories();
    });
  });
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

// Biletleri localStorage'a geri yazar; depolama kapalıysa false döner
function saveTickets(tickets) {
  try {
    localStorage.setItem("biletler", JSON.stringify(tickets));
    return true;
  } catch (error) {
    return false;
  }
}

// Tek bir bileti iptal eder. index, localStorage'daki listedeki sırasıdır.
function cancelTicket(index) {
  if (!confirm("Bu bileti iptal etmek istediğine emin misin?")) return;

  const tickets = readTickets();
  tickets.splice(index, 1);
  if (!saveTickets(tickets)) alert("Bilet iptal edilemedi. Tarayıcı depolama ayarlarını kontrol et.");
  showTickets();
}

// Tüm biletleri siler (örneğin test biletlerini temizlemek için)
function cancelAllTickets() {
  if (!confirm("Tüm biletler iptal edilsin mi?")) return;

  try {
    localStorage.removeItem("biletler");
  } catch (error) {
    alert("Biletler silinemedi. Tarayıcı depolama ayarlarını kontrol et.");
  }
  showTickets();
}

// 2. tablo: satın alınan biletler ve toplam tutar
function showTickets() {
  const tbody = document.getElementById("ticket-body");
  tbody.textContent = "";
  let total = 0;

  readTickets().forEach(function (ticket, index) {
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

    const row = addRow(tbody, [
      ticket.adSoyad,
      event.ad,
      category.ad,
      quantity,
      formatPrice(category.fiyat),
      formatPrice(amount)
    ], 3);

    // Her satırın sonuna İptal butonu
    const cell = document.createElement("td");
    cell.className = "num";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cancel-btn";
    button.textContent = "İptal Et";
    button.addEventListener("click", function () {
      cancelTicket(index);
    });
    cell.appendChild(button);
    row.appendChild(cell);
  });

  const hasTickets = tbody.hasChildNodes();
  if (!hasTickets) addMessage(tbody, "Henüz satın alınan bilet yok.", 7);
  document.getElementById("clear-tickets").hidden = !hasTickets;
  document.getElementById("total-price").textContent = formatPrice(total);
}

document.getElementById("clear-tickets").addEventListener("click", cancelAllTickets);

setupSorting();
showCategories();
showTickets();
