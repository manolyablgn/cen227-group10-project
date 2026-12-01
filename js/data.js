// Ortak etkinlik verisi.
const events = [
  {
    id: 1,
    ad: "Istanbul Jazz Festivali",
    sanatci: "Sezen Aksu",
    tarih: "2026-12-15",
    saat: "20:30",
    mekan: "Zorlu PSM",
    sehir: "İstanbul",
    aciklama: "Istanbul gecesine unutulmaz bir repertuvarla eşlik eden özel bir konser.",
    gorsel: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=80",
    biletKategorileri: [
      { ad: "Standart", fiyat: 850, kontenjan: 120 },
      { ad: "VIP", fiyat: 1450, kontenjan: 30 }
    ]
  },
  {
    id: 2,
    ad: "Rock'n Night",
    sanatci: "Duman",
    tarih: "2026-12-18",
    saat: "21:00",
    mekan: "Jolly Joker",
    sehir: "Ankara",
    aciklama: "En sevilen rock parçalarıyla coşkulu bir gece.",
    gorsel: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80",
    biletKategorileri: [
      { ad: "Standart", fiyat: 700, kontenjan: 150 },
      { ad: "Öğrenci", fiyat: 450, kontenjan: 50 }
    ]
  },
  {
    id: 3,
    ad: "Akustik Akşamlar",
    sanatci: "Mabel Matiz",
    tarih: "2026-12-20",
    saat: "20:00",
    mekan: "Maximum Uniq Hall",
    sehir: "İstanbul",
    aciklama: "Akustik düzenlemelerle samimi ve yakın bir sahne deneyimi.",
    gorsel: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=900&q=80",
    biletKategorileri: [
      { ad: "Standart", fiyat: 650, kontenjan: 180 },
      { ad: "VIP", fiyat: 1200, kontenjan: 25 }
    ]
  },
  {
    id: 4,
    ad: "Türkü Rüzgarı",
    sanatci: "Sertab Erener",
    tarih: "2026-12-27",
    saat: "19:30",
    mekan: "Kültürpark",
    sehir: "İzmir",
    aciklama: "Güçlü vokal ve enerjik sahne performansından oluşan yılbaşı programı.",
    gorsel: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80",
    biletKategorileri: [
      { ad: "Standart", fiyat: 600, kontenjan: 200 },
      { ad: "VIP", fiyat: 1100, kontenjan: 40 }
    ]
  },
  {
    id: 5,
    ad: "Elektronik Gece",
    sanatci: "DJ Mahmut Orhan",
    tarih: "2027-01-03",
    saat: "23:00",
    mekan: "Dünyanın Tavanı",
    sehir: "Antalya",
    aciklama: "Sahilde ritim tutan, yenilikçi elektronik müzik gecesi.",
    gorsel: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80",
    biletKategorileri: [
      { ad: "Standart", fiyat: 900, kontenjan: 300 },
      { ad: "VIP", fiyat: 1700, kontenjan: 60 }
    ]
  },
  {
    id: 6,
    ad: "Yeni Yıl Senfonisi",
    sanatci: "Bursa Bölge Orkestrası",
    tarih: "2027-01-09",
    saat: "20:00",
    mekan: "Merinos AKKM",
    sehir: "Bursa",
    aciklama: "Klasik eserlerin büyülü atmosferinde lüks bir müzik akşamı.",
    gorsel: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=900&q=80",
    biletKategorileri: [
      { ad: "Standart", fiyat: 500, kontenjan: 220 },
      { ad: "Öğrenci", fiyat: 300, kontenjan: 80 }
    ]
  },
  {
    id: 7,
    ad: "Alternatif Pazar",
    sanatci: "Yüzyüzeyken Konuşuruz",
    tarih: "2027-01-16",
    saat: "21:30",
    mekan: "Milyon Performance",
    sehir: "İstanbul",
    aciklama: "Alternatif müziğin sevilen gruplarıyla dolu bir Pazar gecesi.",
    gorsel: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80",
    biletKategorileri: [
      { ad: "Standart", fiyat: 750, kontenjan: 160 },
      { ad: "VIP", fiyat: 1300, kontenjan: 35 }
    ]
  },
  {
    id: 8,
    ad: "Pop Gecesi",
    sanatci: "Edis",
    tarih: "2027-01-23",
    saat: "22:00",
    mekan: "Turkcell Sahnesi",
    sehir: "Eskişehir",
    aciklama: "Dansı ve ışıklarıyla unutulmayacak bir pop sahne performansı.",
    gorsel: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=900&q=80",
    biletKategorileri: [
      { ad: "Standart", fiyat: 680, kontenjan: 190 },
      { ad: "Öğrenci", fiyat: 420, kontenjan: 70 }
    ]
  }
];

window.EVENTS_DATA = events;
