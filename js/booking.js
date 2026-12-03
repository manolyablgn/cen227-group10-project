const CONFIG = {
  getEvents: () => (typeof events !== "undefined" ? events : SAMPLE_EVENTS),
  fields: { id: "id", name: "ad", date: "tarih", venue: "mekan", categories: "biletKategorileri" },
  categoryFields: { name: "ad", price: "fiyat" },
  storageKey: "biletler",
  listPage: "index.html",
  tablePage: "categories.html"
};

// TODO: gerçek data.js gelince sil
const SAMPLE_EVENTS = [
  {
    id: 1,
    ad: "Yaz Müzik Festivali",
    tarih: "20 Haziran 2027",
    mekan: "İstanbul Kongre Merkezi",
    kategoriler: [
      { ad: "Standart", fiyat: 500 },
      { ad: "VIP", fiyat: 1200 },
      { ad: "Öğrenci", fiyat: 300 }
    ]
  },
  {
    id: 2,
    ad: "Akustik Müzik Gecesi",
    tarih: "5 Temmuz 2027",
    mekan: "Ankara Arena",
    kategoriler: [
      { ad: "Standart", fiyat: 400 },
      { ad: "VIP", fiyat: 900 },
      { ad: "Öğrenci", fiyat: 250 }
    ]
  },
  {
    id: 3,
    ad: "Caz Şöleni",
    tarih: "18 Ağustos 2027",
    mekan: "İzmir Açıkhava",
    kategoriler: [
      { ad: "Standart", fiyat: 450 },
      { ad: "VIP", fiyat: 1000 },
      { ad: "Öğrenci", fiyat: 280 }
    ]
  }
];

const form = document.getElementById("booking-form");
const bookingContent = document.getElementById("booking-content");
const notFoundMessage = document.getElementById("event-not-found");
const successMessage = document.getElementById("booking-success");
const categorySelect = document.getElementById("ticket-category");
const quantityInput = document.getElementById("ticket-quantity");
const totalElement = document.getElementById("total-price");

let selectedEvent = null;

function getEventId() {
  return new URLSearchParams(window.location.search).get(CONFIG.fields.id);
}

function findEvent(eventId) {
  const events = CONFIG.getEvents();

  return events.find((event) =>
    String(event[CONFIG.fields.id]) === String(eventId)
  ) || null;
}

function showEventSummary(event) {
  document.getElementById("event-name").textContent =
    event[CONFIG.fields.name];

  const rawDate = event[CONFIG.fields.date] ?? "";
  const dateText = String(rawDate);
  const dateValue = dateText.includes("T")
    ? dateText
    : `${dateText}T00:00:00`;
  const parsedDate = dateText ? new Date(dateValue) : null;

  const formattedDate =
    parsedDate && !Number.isNaN(parsedDate.getTime())
      ? new Intl.DateTimeFormat("tr-TR", {
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(parsedDate)
      : rawDate;

  document.getElementById("event-date").textContent = formattedDate;
  document.getElementById("event-venue").textContent =
    event[CONFIG.fields.venue];
}

function populateCategories(event) {
  const categories = event[CONFIG.fields.categories] || [];

  categorySelect.innerHTML = '<option value="">Kategori seçin</option>';

  categories.forEach((category, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent =
      `${category[CONFIG.categoryFields.name]} - ` +
      `${category[CONFIG.categoryFields.price]} TL`;
    categorySelect.appendChild(option);
  });
}

function initializePage() {
  const eventId = getEventId();

  if (!eventId) {
    showNotFound();
    return;
  }

  selectedEvent = findEvent(eventId);

  if (!selectedEvent) {
    showNotFound();
    return;
  }

  showEventSummary(selectedEvent);
  populateCategories(selectedEvent);
  bookingContent.hidden = false;
}

function showNotFound() {
  bookingContent.hidden = true;
  notFoundMessage.hidden = false;

  const returnLink = notFoundMessage.querySelector("a");
  returnLink.href = CONFIG.listPage;
}

function getSelectedCategory() {
  const index = Number(categorySelect.value);
  const categories = selectedEvent[CONFIG.fields.categories] || [];

  if (!categorySelect.value || !categories[index]) {
    return null;
  }

  return categories[index];
}

function calculateTotal() {
  const category = getSelectedCategory();
  const quantity = Number(quantityInput.value);

  if (!category || !Number.isInteger(quantity) || quantity < 1) {
    totalElement.textContent = "0 TL";
    return;
  }

  const price = Number(category[CONFIG.categoryFields.price]);
  totalElement.textContent = `${price * quantity} TL`;
}

function setFieldError(field, message) {
  const errorElement = document.getElementById(`${field.id}-error`);

  if (errorElement) {
    errorElement.textContent = message;
  }

  field.classList.toggle("is-invalid", Boolean(message));
  field.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateName() {
  const field = document.getElementById("full-name");
  const value = field.value.trim();

  if (value.length < 3) {
    setFieldError(field, "Ad soyad en az 3 karakter olmalıdır.");
    return false;
  }

  if (/[0-9]/.test(value)) {
    setFieldError(field, "Ad soyad rakam içeremez.");
    return false;
  }

  setFieldError(field, "");
  return true;
}

function validateEmail() {
  const field = document.getElementById("email");
  const value = field.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(value)) {
    setFieldError(field, "Geçerli bir e-posta adresi girin.");
    return false;
  }

  setFieldError(field, "");
  return true;
}

function normalizePhone(value) {
  let phone = value.replace(/[\s()-]/g, "");

  if (phone.startsWith("+90")) {
    phone = `0${phone.slice(3)}`;
  } else if (phone.startsWith("90")) {
    phone = `0${phone.slice(2)}`;
  }

  return phone;
}

function validatePhone() {
  const field = document.getElementById("phone");
  const value = normalizePhone(field.value.trim());

  if (!/^05\d{9}$/.test(value)) {
    setFieldError(field, "Telefon 05XXXXXXXXX biçiminde 11 rakam olmalıdır.");
    return false;
  }

  setFieldError(field, "");
  return true;
}

function validateCategory() {
  if (!getSelectedCategory()) {
    setFieldError(categorySelect, "Bir bilet kategorisi seçin.");
    return false;
  }

  setFieldError(categorySelect, "");
  return true;
}

function validateQuantity() {
  const quantity = Number(quantityInput.value);

  if (
    quantityInput.value === "" ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 10
  ) {
    setFieldError(quantityInput, "Adet 1 ile 10 arasında olmalıdır.");
    return false;
  }

  setFieldError(quantityInput, "");
  return true;
}

function validateTerms() {
  const field = document.getElementById("accept-terms");

  if (!field.checked) {
    setFieldError(field, "Satış şartlarını kabul etmelisiniz.");
    return false;
  }

  setFieldError(field, "");
  return true;
}

function validateForm() {
  const validations = [
    validateName(),
    validateEmail(),
    validatePhone(),
    validateCategory(),
    validateQuantity(),
    validateTerms()
  ];

  return validations.every(Boolean);
}

function createTicket() {
  const category = getSelectedCategory();
  const quantity = Number(quantityInput.value);
  const unitPrice = Number(category[CONFIG.categoryFields.price]);

  return {
    id: Date.now(),
    etkinlikId: selectedEvent[CONFIG.fields.id],
    etkinlikAd: selectedEvent[CONFIG.fields.name],
    adSoyad: document.getElementById("full-name").value.trim(),
    email: document.getElementById("email").value.trim(),
    telefon: normalizePhone(document.getElementById("phone").value.trim()),
    kategori: category[CONFIG.categoryFields.name],
    adet: quantity,
    birimFiyat: unitPrice,
    toplam: unitPrice * quantity,
    tarih: new Date().toISOString()
  };
}

function saveTicket(ticket) {
  try {
    const storedTickets = localStorage.getItem(CONFIG.storageKey);
    const tickets = storedTickets ? JSON.parse(storedTickets) : [];

    if (!Array.isArray(tickets)) {
      throw new Error("Bilet verisi geçerli bir dizi değil.");
    }

    tickets.push(ticket);
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(tickets));
    return true;
  } catch (error) {
    successMessage.textContent =
      "Bilet kaydedilemedi. Yerel depolama ayarlarınızı kontrol edin.";
    successMessage.hidden = false;
    successMessage.classList.remove("booking-success");
    return false;
  }
}

function resetForm() {
  form.reset();
  quantityInput.value = "1";
  calculateTotal();

  form.querySelectorAll(".field-error").forEach((error) => {
    error.textContent = "";
  });

  form.querySelectorAll(".is-invalid").forEach((field) => {
    field.classList.remove("is-invalid");
    field.setAttribute("aria-invalid", "false");
  });
}

function showSuccess() {
  successMessage.classList.add("booking-success");
  successMessage.innerHTML =
    'Biletiniz başarıyla kaydedildi. ' +
    `<a href="${CONFIG.tablePage}">Bilet kategorileri sayfasına git</a>`;
  successMessage.hidden = false;
  successMessage.scrollIntoView({ behavior: "smooth", block: "center" });
}


function handleSubmit(event) {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  const ticket = createTicket();

  if (!saveTicket(ticket)) {
    return;
  }

  resetForm();
  showSuccess();
}

function clearErrorOnInput(field, validationFunction) {
  field.addEventListener("input", validationFunction);
  field.addEventListener("change", validationFunction);
}

document.getElementById("full-name").addEventListener("input", () => {
  if (document.getElementById("full-name").value.trim()) {
    validateName();
  }
});

document.getElementById("email").addEventListener("input", () => {
  if (document.getElementById("email").value.trim()) {
    validateEmail();
  }
});

document.getElementById("phone").addEventListener("input", () => {
  if (document.getElementById("phone").value.trim()) {
    validatePhone();
  }
});

clearErrorOnInput(categorySelect, validateCategory);
clearErrorOnInput(quantityInput, validateQuantity);

document.getElementById("accept-terms").addEventListener("change", validateTerms);

categorySelect.addEventListener("change", calculateTotal);
quantityInput.addEventListener("input", calculateTotal);
form.addEventListener("submit", handleSubmit);

initializePage();
calculateTotal();