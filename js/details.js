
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
document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("event-detail-container");

  // URL adresinden ?id=... bilgisini oku
  const params = new URLSearchParams(window.location.search);
  const eventId = Number(params.get("id"));

  // Arkadaşının oluşturduğu events listesi varsa onu kullan, yoksa örnek veriyi kullan
  const eventList = (typeof events !== "undefined" && events.length > 0) ? events : sampleEvents;

  // ID eşleşen etkinliği bul, URL'de ID yoksa ilk etkinliği göster
  const event = eventId ? eventList.find(item => item.id === eventId) : eventList[0];

  // Etkinlik bulunamazsa uyarı göster
  if (!event) {
    container.innerHTML = "<p>Event not found. <a href='index.html'>Go back to events</a></p>";
    return;
  }

  // Seçilen etkinliğin bilgilerini HTML içine yerleştir
  container.innerHTML = `
    <div class="detail-layout">
      <div class="poster-box">
        <span class="category-tag">${event.category}</span>
        <img src="${event.image}" alt="${event.title}" />
      </div>

      <div class="info-box">
        <div>
          <h1>${event.title}</h1>
          <p class="description">${event.description}</p>
        </div>

        <div class="meta-list">
          <div class="meta-item">
            <small>Date</small>
            <strong>${event.date}</strong>
          </div>
          <div class="meta-item">
            <small>Time</small>
            <strong>${event.time}</strong>
          </div>
          <div class="meta-item full-width">
            <small>Venue</small>
            <strong>${event.venue}</strong>
          </div>
        </div>

        <div class="action-bar">
          <div>
            <span class="price-label">Starting Price</span>
            <span class="price-value">${event.price}</span>
          </div>
          <a href="booking.html?id=${event.id}" class="btn">Book Ticket →</a>
        </div>
      </div>
    </div>
  `;
});