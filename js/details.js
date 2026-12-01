// 1. Henüz data.js yazılmadıysa sayfanın boş kalmaması için örnek etkinlik
const sampleEvents = [
  {
    id: 1,
    title: "Arctic Monkeys — Live in Concert",
    category: "Concert",
    date: "May 18, 2026",
    time: "21:00",
    venue: "Volkswagen Arena, Istanbul",
    price: "1200 TL",
    image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=800&q=80",
    description: "Join us for an unforgettable live concert night with full stage production and acoustic sets."
  }
];

// 2. Sayfa yüklendiğinde çalışacak ana fonksiyon
document.addEventListener("DOMContentLoaded", () => {
  const detailCard = document.querySelector("#eventDetailCard");
  const eventId = Number(new URLSearchParams(window.location.search).get("id"));
  const fallbackImage = "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80";

  const data = window.EVENTS_DATA || (typeof events !== "undefined" ? events : []);

  if (!eventId) {
    showError("Etkinlik seçilmedi", "Etkinlikler sayfasından bir etkinlik seçin.");
    return;
  }

  const event = data.find((item) => Number(item.id) === eventId);

  if (!event) {
    showError("Etkinlik bulunamadı", "Geçersiz etkinlik bağlantısı. Lütfen etkinlikler sayfasından tekrar seçim yapın.");
    return;
  }

  const title = event.ad || event.title || event.name || "Etkinlik";
  const artist = event.sanatci || event.artist || event.sanatciAdi || "Sanatçı bilgisi yok";
  const city = event.sehir || event.city || "Şehir bilgisi yok";
  const date = event.tarih || event.date || "";
  const time = event.saat || event.time || "";
  const venue = event.mekan || event.venue || "";
  const description = event.aciklama || event.description || "Bu etkinlik için ayrıntılı açıklama bulunmuyor.";
  const image = event.gorsel || event.image || fallbackImage;
  const categories = event.biletKategorileri || event.ticketCategories || event.categories || [];
  const prices = categories.map((item) => Number(item.fiyat ?? item.price)).filter((price) => !Number.isNaN(price));
  const lowestPrice = prices.length ? Math.min(...prices) : (event.fiyat ?? event.price ?? 0);

  const formattedDate = date
    ? new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(String(date).includes("T") ? date : `${date}T00:00:00`))
    : "Tarih bilgisi yok";

  detailCard.innerHTML = `
    <img class="detail-image" src="${image}" alt="${title}" onerror="this.onerror=null;this.src='${fallbackImage}'">
    <div class="detail-content">
      <div>
        <span class="detail-city">${city}</span>
        <h1 class="detail-title">${title}</h1>
        <p class="detail-artist">${artist}</p>
        <p class="detail-description">${description}</p>
        <div class="info-grid">
          <div class="info-box">
            <span class="info-label">Tarih</span>
            <strong class="info-value">${formattedDate}</strong>
          </div>
          <div class="info-box">
            <span class="info-label">Saat</span>
            <strong class="info-value">${time || "Saat bilgisi yok"}</strong>
          </div>
          <div class="info-box full">
            <span class="info-label">Mekan</span>
            <strong class="info-value">${venue || "Mekan bilgisi yok"}</strong>
          </div>
        </div>
      </div>
      <div class="detail-footer">
        <div>
          <span class="price-label">Başlangıç fiyatı</span>
          <span class="price-value">${Number(lowestPrice).toLocaleString("tr-TR")} TL</span>
        </div>
        <a class="detail-buy-btn" href="booking.html?id=${eventId}">Bilet Al →</a>
      </div>
    </div>
  `;

  function showError(titleText, message) {
    detailCard.classList.add("detail-error-card");
    detailCard.innerHTML = `
      <div class="detail-error">
        <h1>${titleText}</h1>
        <p>${message}</p>
        <a class="back-link" href="index.html">← Etkinliklere Dön</a>
      </div>
    `;
  }
});