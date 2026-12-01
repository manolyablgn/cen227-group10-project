// Sayfadaki HTML öğelerini seçiyoruz.
const eventGrid = document.querySelector("#eventGrid");
const searchInput = document.querySelector("#searchInput");
const cityFilter = document.querySelector("#cityFilter");

// Tarih bilgisini Türkçe, okunabilir bir biçime çevirir.
function formatDate(dateText) {
  const date = new Date(`${dateText}T00:00:00`);

  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

// Bir etkinlik için kart HTML'i oluşturur.
function createEventCard(event) {
  const card = document.createElement("article");
  card.className = "event-card";

  card.innerHTML = `
    <img
      src="${event.gorsel}"
      alt="${event.ad}"
      loading="lazy"
    >

    <div class="event-body">
      <span class="event-city">${event.sehir}</span>

      <h2>${event.ad}</h2>

      <div class="event-meta">
        <div>${event.sanatci}</div>
        <div>${formatDate(event.tarih)} · ${event.saat}</div>
        <div>${event.mekan}</div>
      </div>

      <div class="event-footer">
        <span class="event-city">Biletler mevcut</span>
        <a class="btn" href="details.html?id=${event.id}">Detay</a>
      </div>
    </div>
  `;

  return card;
}

// Filtrelenmiş etkinlikleri ekrana çizdirir.
function renderEvents(events, selectedCity = "", searchText = "") {
  eventGrid.replaceChildren();

  if (events.length === 0) {
    const message = selectedCity
      ? `${selectedCity} şehrinde etkinlik bulunamadı.`
      : searchText
        ? `“${searchText}” için etkinlik bulunamadı.`
        : "Aramanızla eşleşen etkinlik bulunamadı.";

    eventGrid.innerHTML = `
      <div class="empty-state">
        ${message}
      </div>
    `;
    return;
  }

  events.forEach((event) => {
    eventGrid.appendChild(createEventCard(event));
  });
}

// Şehir seçme kutusuna etkinliklerde bulunan şehirleri ekler.
function addCityOptions(events) {
  const cities = [...new Set(events.map((event) => event.sehir))];

  const sortedCities = cities.sort((firstCity, secondCity) => {
    return firstCity.localeCompare(secondCity, "tr");
  });

  sortedCities.forEach((city) => {
    const option = document.createElement("option");
    option.value = city;
    option.textContent = city;
    cityFilter.appendChild(option);
  });
}

// Arama ve şehir filtrelerini uygular.
function addFilterListeners(events) {
  function applyFilters() {
    const searchText = searchInput.value.trim().toLocaleLowerCase("tr");
    const selectedCity = cityFilter.value;

    const filteredEvents = events.filter((event) => {
      const searchableText = `
        ${event.ad}
        ${event.sanatci}
        ${event.mekan}
        ${event.sehir}
      `.toLocaleLowerCase("tr");

      const matchesSearch = searchText === "" || searchableText.includes(searchText);
      const matchesCity = selectedCity === "" || event.sehir === selectedCity;

      return matchesSearch && matchesCity;
    });

    renderEvents(filteredEvents, selectedCity, searchText);
  }

  searchInput.addEventListener("input", applyFilters);
  cityFilter.addEventListener("change", applyFilters);
}

// Sayfa açıldığında yerel verileri yükleyip listeyi hazırlar.
function initializePage() {
  const events = window.EVENTS_DATA;

  addCityOptions(events);
  addFilterListeners(events);
  renderEvents(events);
}

initializePage();
