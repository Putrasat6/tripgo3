
// ==========================================
// TRIPGO - MAIN JAVASCRIPT
// VERSION: UPDATED
// ==========================================

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];


// ==========================================
// FUNGSI RANDOM / ACAK TEMPAT WISATA
// ==========================================

function shuffleArray(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}


// ==========================================
// TOAST DAN MODAL
// ==========================================

function toast(message) {
  const el = $("#toast");
  if (!el) return;

  el.textContent = message;
  el.classList.add("show");

  clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(() => {
    el.classList.remove("show");
  }, 2800);
}

function openModal(title, html) {
  const content = $("#modal-content");
  const modal = $("#modal");

  if (!content || !modal) return;

  content.innerHTML = `
    <span class="kicker">TRIPGO</span>
    <h2 id="modal-title">${title}</h2>
    ${html}
  `;

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  const modal = $("#modal");
  if (!modal) return;

  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

// ==========================================
// WISHLIST
// ==========================================

function getWishlist() {
  try {
    return JSON.parse(
      localStorage.getItem("tripgo_wishlist") || "[]"
    );
  } catch {
    return [];
  }
}

function saveWishlist(items) {
  localStorage.setItem(
    "tripgo_wishlist",
    JSON.stringify(items)
  );
}

function toggleWishlist(id) {
  let items = getWishlist();

  if (items.includes(id)) {
    items = items.filter(x => x !== id);
    toast("Destinasi dihapus dari Wishlist");
  } else {
    items.push(id);
    toast("Destinasi ditambahkan ke Wishlist");
  }

  saveWishlist(items);

  renderDestinations(
    "#destination-list",
    filteredDestinations()
  );

  renderDestinations(
    "#home-destinations",
    DESTINATIONS.slice(0, 3)
  );

  renderWishlist();
}

// ==========================================
// KARTU DESTINASI
// ==========================================

function destinationCard(d) {
  const saved = getWishlist().includes(d.id);

  return `
    <article class="destination-card">

      <div class="card-image">
        <img
          src="${d.image}"
          alt="${d.name}"
          loading="lazy"
        >

        <span>${d.category}</span>

        <button
          class="wishlist-btn ${saved ? "saved" : ""}"
          data-wishlist="${d.id}"
          aria-label="Wishlist"
        >
          ${saved ? "♥" : "♡"}
        </button>
      </div>

      <div class="card-body">

        <small>⌖ ${d.location}</small>

        <h3>${d.name}</h3>

        <p>${d.description}</p>

        <div class="card-bottom">

          <strong>
            Mulai ${formatRupiah(d.price)}
          </strong>

          <button
            class="text-button"
            data-detail="${d.id}"
          >
            Lihat Detail ↗
          </button>

        </div>
      </div>
    </article>
  `;
}

function renderDestinations(target, items) {
  const el = $(target);
  if (!el) return;

  el.innerHTML = items.length
    ? items.map(destinationCard).join("")
    : `
      <div class="empty">
        Destinasi tidak ditemukan.
        Coba kata kunci lain.
      </div>
    `;
}

// ==========================================
// PENCARIAN DAN FILTER DESTINASI
// ==========================================

let activeFilter = "Semua";

function filteredDestinations() {
  const search = (
    $("#search-destination")?.value || ""
  ).toLowerCase();

  return DESTINATIONS.filter(d => {
    const matchSearch =
      d.name.toLowerCase().includes(search) ||
      d.location.toLowerCase().includes(search);

    const matchFilter =
      activeFilter === "Semua" ||
      d.category === activeFilter;

    return matchSearch && matchFilter;
  });
}

function setupSearch() {
  const search = $("#search-destination");

  if (search) {
    search.addEventListener("input", () => {
      renderDestinations(
        "#destination-list",
        filteredDestinations()
      );
    });
  }

  $$(".filter").forEach(button => {
    button.addEventListener("click", () => {
      $$(".filter").forEach(x =>
        x.classList.remove("active")
      );

      button.classList.add("active");
      activeFilter = button.dataset.filter;

      renderDestinations(
        "#destination-list",
        filteredDestinations()
      );
    });
  });

  renderDestinations(
    "#destination-list",
    filteredDestinations()
  );
}

// ==========================================
// DETAIL DESTINASI
// ==========================================

function detailModal(id) {
  const d = DESTINATIONS.find(
    x => x.id === Number(id)
  );

  if (!d) return;

  openModal(
    "Jelajahi " + d.name,
    `
      <img
        class="modal-photo"
        src="${d.image}"
        alt="${d.name}"
      >

      <p>${d.description}</p>

      <div class="modal-meta">
        <span>⌖ ${d.location}</span>
        <span>◷ ${d.duration}</span>
      </div>

      <h3>Tempat yang bisa dikunjungi</h3>

      <ul>
        ${(d.places || []).map(x => `
          <li>
            <strong>${x.name}</strong>
            — ${x.type}
            · tiket estimasi
            ${formatRupiah(x.ticket || 0)}
          </li>
        `).join("")}
      </ul>

      <h3>Patokan biaya harian</h3>

      <ul>
        <li>
          Makan:
          ${formatRupiah(d.mealPerDay || 90000)}
          / orang / hari
        </li>

        <li>
          Transportasi:
          ${formatRupiah(d.transportPerDay || 70000)}
          / orang / hari
        </li>

        <li>
          Penginapan:
          ${formatRupiah(d.stayPerNight || 250000)}
          / kamar / malam
        </li>
      </ul>

      <div class="modal-price">
        Paket awal ${formatRupiah(d.price)} / orang
      </div>

      <p class="fine">
        Harga merupakan estimasi simulasi.
      </p>

      <a
        class="btn primary full"
        href="itinerary.html"
      >
        Buat Rencana Perjalanan
      </a>
    `
  );
}

// ==========================================
// DAFTAR PAKET WISATA
// ==========================================

function renderPackages() {
  const el = $("#package-list");
  if (!el) return;

  el.innerHTML = PACKAGES.map(p => `
    <article class="package-card">

      <span class="package-label">
        ${p.id === "favorit"
          ? "PALING POPULER"
          : "PAKET PERJALANAN"}
      </span>

      <h2>${p.name}</h2>

      <p>${p.description}</p>

      <strong class="package-price">
        ${formatRupiah(p.price)}
        <small>/ orang</small>
      </strong>

      <hr>

      <h4>Fasilitas</h4>

      <ul>
        ${p.features.map(f => `
          <li>✓ ${f}</li>
        `).join("")}
      </ul>

      <a
        class="btn primary full"
        href="pemesanan.html?paket=${p.id}"
      >
        Pilih Paket
      </a>

    </article>
  `).join("");
}

// ==========================================
// SIMULASI PEMESANAN
// ==========================================

function setupBooking() {
  const form = $("#booking-form");
  if (!form) return;

  const dest = $("#booking-destination");
  const pack = $("#booking-package");
  const people = $("#booking-people");
  const days = $("#booking-days");
  const date = $("#booking-date");
  const estimate = $("#estimate-total");

  if (!dest || !pack || !people || !days) return;

  const params = new URLSearchParams(
    window.location.search
  );

  let estimateSource = null;

  dest.innerHTML = DESTINATIONS.map(d => `
    <option value="${d.id}">${d.name}</option>
  `).join("");

  pack.innerHTML = PACKAGES.map(p => `
    <option value="${p.id}">${p.name}</option>
  `).join("");

  if (date) {
    date.min = new Date().toISOString().split("T")[0];
  }

  try {
    estimateSource = JSON.parse(
      localStorage.getItem("tripgo_last_itinerary") || "null"
    );
  } catch {
    estimateSource = null;
  }

  if (params.get("destinasi")) {
    dest.value = params.get("destinasi");
  }

  if (
    estimateSource &&
    Number(estimateSource.destinationId) === Number(dest.value)
  ) {
    days.value = Number(
      params.get("hari") ||
      estimateSource.days ||
      days.value
    );

    people.value = Number(
      params.get("peserta") ||
      estimateSource.people ||
      people.value
    );
  }

  if (params.get("paket")) {
    pack.value = params.get("paket");
  }

  if (!$("#package-info")) {
    pack.insertAdjacentHTML("afterend", `
      <div id="package-info" style="
        margin-top:15px;
        padding:18px;
        background:#f0f8fb;
        border:1px solid #d8e9ef;
        border-radius:12px;
      "></div>
    `);
  }

  if (!$("#estimate-breakdown")) {
    estimate?.insertAdjacentHTML("afterend", `
      <div id="estimate-breakdown" style="
        margin-top:15px;
        padding:18px;
        background:#f8fafb;
        border-radius:12px;
        line-height:1.9;
      "></div>
    `);
  }

  // ========================================
  // MENGHITUNG ESTIMASI BIAYA
  // ========================================

  function update() {
    const destination = DESTINATIONS.find(
      x => x.id === Number(dest.value)
    );

    const selectedPackage = PACKAGES.find(
      x => x.id === pack.value
    );

    if (!destination || !selectedPackage) return;

    const n = Math.max(
      1,
      Math.min(20, Number(people.value) || 1)
    );

    const dayCount = Math.max(
      1,
      Math.min(30, Number(days.value) || 1)
    );

    const rooms = Math.ceil(n / 2);

    let rates;

    if (
      estimateSource &&
      Number(estimateSource.destinationId) === Number(dest.value)
    ) {
      rates = estimateSource;
    } else {
      const places = destination.places || [];

      rates = {
        ticketPerPersonPerDay:
          places.reduce(
            (sum, place) =>
              sum + (Number(place.ticket) || 0),
            0
          ),

        cafeVisitsPerDay: 0,

        mealPerDay: Number(destination.mealPerDay) || 90000,
        mealTimesPerDay: 3,
        cafeCost: Number(destination.cafeCost) || 45000,
        transportPerDay: Number(destination.transportPerDay) || 70000,
        stayPerNight: Number(destination.stayPerNight) || 250000
      };
    }

    const ticketTotal =
      (Number(rates.ticketPerPersonPerDay) || 0) *
      dayCount * n;

    const mealTotal =
      (Number(rates.mealPerDay) || 90000) *
      (Number(rates.mealTimesPerDay) || 3) *
      dayCount * n;

    const cafeTotal =
      (Number(rates.cafeVisitsPerDay) || 0) *
      dayCount *
      (Number(rates.cafeCost) || 0) *
      n;

    const transportTotal =
      (Number(rates.transportPerDay) || 70000) *
      dayCount * n;

    const stayTotal =
      (Number(rates.stayPerNight) || 250000) *
      Math.max(0, dayCount - 1) *
      rooms;

    const packageTotal =
      (Number(selectedPackage.price) || 0) * n;

    const currentEstimate =
      ticketTotal +
      mealTotal +
      cafeTotal +
      transportTotal +
      stayTotal +
      packageTotal;

    $("#package-info").innerHTML = `
      <h3 style="margin-top:0">
        ${selectedPackage.name}
      </h3>

      <p>${selectedPackage.description}</p>

      <strong>
        Biaya paket:
        ${formatRupiah(selectedPackage.price)}
        / orang
      </strong>

      <h4>Fasilitas yang didapat:</h4>

      <ul style="padding-left:20px">
        ${selectedPackage.features.map(feature => `
          <li>${feature}</li>
        `).join("")}
      </ul>
    `;

    if (estimate) {
      estimate.textContent = formatRupiah(currentEstimate);
    }

    $("#estimate-breakdown").innerHTML = `
      <h3>Rincian Estimasi Biaya</h3>

      <p>
        Destinasi:
        <strong>${destination.name}</strong>
      </p>

      <p>
        Paket:
        <strong>${selectedPackage.name}</strong>
      </p>

      <p>
        Durasi:
        <strong>${dayCount} hari</strong>
      </p>

      <p>
        Jumlah peserta:
        <strong>${n} orang</strong>
      </p>

      <hr>

      <div class="cost-line">
        <span>Tiket masuk wisata</span>
        <strong>${formatRupiah(ticketTotal)}</strong>
      </div>

      <div class="cost-line">
        <span>Makan</span>
        <strong>${formatRupiah(mealTotal)}</strong>
      </div>

      <div class="cost-line">
        <span>Cafe / kuliner</span>
        <strong>${formatRupiah(cafeTotal)}</strong>
      </div>

      <div class="cost-line">
        <span>Transportasi lokal</span>
        <strong>${formatRupiah(transportTotal)}</strong>
      </div>

      <div class="cost-line">
        <span>Penginapan</span>
        <strong>${formatRupiah(stayTotal)}</strong>
      </div>

      <div class="cost-line">
        <span>${selectedPackage.name}</span>
        <strong>${formatRupiah(packageTotal)}</strong>
      </div>

      <hr>

      <div class="cost-line total">
        <span>Total Biaya</span>
        <strong>${formatRupiah(currentEstimate)}</strong>
      </div>

      <p class="fine">
        Harga merupakan estimasi simulasi TripGo.
        Belum termasuk transportasi dari kota asal,
        oleh-oleh, dan pengeluaran pribadi.
      </p>
    `;

    window.tripgoBookingEstimate = {
      destination: destination.name,
      package: selectedPackage.name,
      days: dayCount,
      people: n,
      total: currentEstimate
    };
  }

  [dest, pack, people, days].forEach(element => {
    element.addEventListener("input", () => {
      if (
        element === dest &&
        estimateSource &&
        Number(estimateSource.destinationId) !== Number(dest.value)
      ) {
        estimateSource = null;
      }

      update();
    });

    element.addEventListener("change", () => {
      if (
        element === dest &&
        estimateSource &&
        Number(estimateSource.destinationId) !== Number(dest.value)
      ) {
        estimateSource = null;
      }

      update();
    });
  });

  update();

  // ========================================
  // PROSES SIMULASI PEMESANAN
  // ========================================

  form.addEventListener("submit", e => {
    e.preventDefault();

    const destination = DESTINATIONS.find(
      x => x.id === Number(dest.value)
    );

    const selectedPackage = PACKAGES.find(
      x => x.id === pack.value
    );

    if (!destination || !selectedPackage) return;

    const result = window.tripgoBookingEstimate;
    if (!result) return;

    const order = {
      code: "TG" + Date.now().toString().slice(-6),
      name: $("#booking-name")?.value.trim() || "",
      email: $("#booking-email")?.value.trim() || "",
      destination: destination.name,
      package: selectedPackage.name,
      date: date?.value || "",
      days: result.days,
      people: result.people,
      total: result.total
    };

    let orders = [];

    try {
      orders = JSON.parse(
        localStorage.getItem("tripgo_orders") || "[]"
      );
    } catch {
      orders = [];
    }

    orders.push(order);

    localStorage.setItem(
      "tripgo_orders",
      JSON.stringify(orders)
    );

    openModal(
      "Simulasi Pemesanan Berhasil",
      `
        <div class="success-mark">✓</div>

        <p>
          Terima kasih,
          <strong>${order.name}</strong>!
        </p>

        <div class="receipt">

          <p>Destinasi: <strong>${order.destination}</strong></p>
          <p>Paket: <strong>${order.package}</strong></p>
          <p>Tanggal: <strong>${order.date}</strong></p>
          <p>Durasi: <strong>${order.days} hari</strong></p>
          <p>Peserta: <strong>${order.people} orang</strong></p>

          <p class="receipt-total">
            Total perkiraan:
            <strong>${formatRupiah(order.total)}</strong>
          </p>

        </div>

        <p class="fine">
          Ini hanya simulasi, bukan reservasi sungguhan.
        </p>

        <button class="btn primary full" data-close-modal>
          Tutup
        </button>
      `
    );
  });
}

// ==========================================
// HALAMAN WISHLIST
// ==========================================

function renderWishlist() {
  const el = $("#wishlist-list");
  if (!el) return;

  const ids = getWishlist();

  const items = DESTINATIONS.filter(d =>
    ids.includes(d.id)
  );

  el.innerHTML = items.length
    ? items.map(destinationCard).join("")
    : `
      <div class="empty">
        Wishlist kamu masih kosong.
        Buka halaman Destinasi lalu tekan ♡
        untuk menyimpan tempat favorit.
      </div>
    `;
}

// ==========================================
// TRIP PLANNER / SMART ITINERARY
// ==========================================

function setupItinerary() {
  const form = $("#itinerary-form");
  if (!form) return;

  const select = $("#itinerary-destination");
  const output = $("#itinerary-result");

  if (!select || !output) return;

  select.innerHTML = DESTINATIONS.map(d => `
    <option value="${d.id}">
      ${d.name} — ${d.location}
    </option>
  `).join("");

  if (form.dataset.itineraryReady === "true") return;
  form.dataset.itineraryReady = "true";

  form.addEventListener("submit", e => {
    e.preventDefault();

    const d = DESTINATIONS.find(
      x => x.id === Number(select.value)
    );

    if (!d) return;

    const days = Math.max(
      1,
      Math.min(7, Number($("#itinerary-days")?.value) || 1)
    );

    const people = Math.max(
      1,
      Math.min(12, Number($("#itinerary-people")?.value) || 1)
    );

    const rooms = Math.ceil(people / 2);

    // ======================================
    // PILIHAN MINAT WISATA
    // ======================================

    const chosen = [
      ...form.querySelectorAll(
        'input[name="interest"]:checked'
      )
    ].map(x => x.value);

    const aliases = {
  "Pantai": ["pantai", "alam"],
  "Alam": ["alam"],
  "Candi": ["candi"],
  "Cafe": ["cafe", "kafe"],
  "Budaya/Sejarah": ["budaya", "sejarah", "candi"],
  "Museum": ["museum"],
  "Kuliner": ["kuliner", "cafe", "kafe"],
  "Kota/Belanja": ["kota/belanja", "belanja", "pasar", "market"]
};
    // ======================================
    // GAYA PERJALANAN
    // ======================================

    const pace = $("#itinerary-pace")?.value || "seimbang";

    const placesPerDay = {
      santai: 2,
      seimbang: 3,
      padat: 4
    };

    const dailyLimit = placesPerDay[pace] || 3;

    const paceLabel = {
      santai: "Santai",
      seimbang: "Seimbang",
      padat: "Padat"
    };

    // ======================================
    // MEMILIH TEMPAT BERDASARKAN MINAT
    // ======================================

    const allPlaces = d.places || [];

    const normalize = value =>
      String(value || "").trim().toLowerCase();

    let options;

    if (chosen.length > 0) {

      // HANYA tempat yang sesuai pilihan pengguna
      options = allPlaces.filter(place => {
        const type = normalize(place.type);

        return chosen.some(category =>
          (aliases[category] || [normalize(category)])
            .includes(type)
        );
      });

    } else {

      // Jika tidak memilih minat, tampilkan semua rekomendasi
      options = [...allPlaces];

    }

    // Jika tidak ada tempat sesuai pilihan
    if (!options.length) {
      output.innerHTML = `
        <div class="empty">
          <h3>Tempat belum tersedia</h3>

          <p>
            Belum ada tempat dengan kategori
            ${chosen.join(", ")}
            di destinasi ini.
          </p>

          <p>
            Silakan pilih minat lainnya
            atau coba destinasi berbeda.
          </p>
        </div>
      `;

      output.classList.add("show");
      return;
    }

    
// ======================================
// MEMILIH TEMPAT WISATA SECARA RANDOM
// ======================================

const totalSlots = days * dailyLimit;

// Acak seluruh tempat yang sesuai kategori
const randomizedPlaces = shuffleArray(options);

// Ambil tempat sesuai jumlah hari dan gaya perjalanan
const selectedPlaces = randomizedPlaces.slice(0, totalSlots);

// Bagi tempat wisata secara merata ke setiap hari
const dailyPlans = Array.from(
  { length: days },
  () => []
);

selectedPlaces.forEach((place, index) => {
  dailyPlans[index % days].push(place);
});

    // ======================================
    // MEMBUAT JADWAL PERJALANAN
    // ======================================

    const timeSlots = {
      2: ["Pagi", "Sore"],
      3: ["Pagi", "Siang", "Sore"],
      4: [
        "Pagi",
        "Menjelang Siang",
        "Siang",
        "Sore"
      ]
    };

    const slots = timeSlots[dailyLimit] || timeSlots[3];

    let ticketTotal = 0;
    let cafeVisits = 0;

    const schedule = Array.from(
      { length: days },
      (_, dayIndex) => {

        const dailyPlaces = dailyPlans[dayIndex];(
          dayIndex * dailyLimit,
          (dayIndex + 1) * dailyLimit
        );

        const activities = dailyPlaces.length
          ? dailyPlaces.map((place, index) => {

              const ticket = Number(place.ticket) || 0;

              ticketTotal += ticket;

              const type = normalize(place.type);

              if (
                type === "cafe" ||
                type === "kafe" ||
                type === "kuliner"
              ) {
                cafeVisits++;
              }

              return `
                <li>

                  <strong>${slots[index]}:</strong>

                  ${place.name}

                  <span class="plan-type">
                    ${place.type || "Wisata"}
                  </span>

                  <p>
                    ${place.note ||
                      "Menikmati tempat pilihan."}
                  </p>

                  <small>
                    Tiket estimasi:
                    ${formatRupiah(ticket)} / orang
                  </small>

                </li>
              `;
            }).join("")
          : `
              <li>
                <strong>Waktu bebas / istirahat</strong>

                <p>
                  Gunakan waktu untuk beristirahat
                  atau menikmati suasana sekitar.
                </p>
              </li>
            `;

        return `
          <article class="itinerary-day">

            <h3>Hari ${dayIndex + 1}</h3>

            <ul>
              ${activities}
            </ul>

          </article>
        `;
      }
    ).join("");

    // ======================================
    // PERHITUNGAN BIAYA
    // ======================================

    const mealPerDay =
      Number(d.mealPerDay) || 90000;

    const cafeCost =
      Number(d.cafeCost) || 45000;

    const transportPerDay =
      Number(d.transportPerDay) || 70000;

    const stayPerNight =
      Number(d.stayPerNight) || 250000;

    // Jika hanya memilih Cafe/Kuliner,
    // estimasi makan menjadi 1 kali sehari.
    const onlyCafeOrKuliner =
      chosen.length > 0 &&
      chosen.every(category =>
        category === "Cafe" ||
        category === "Kuliner"
      );

    const mealTimesPerDay =
      onlyCafeOrKuliner ? 1 : 3;

    const mealTotal =
      mealPerDay *
      mealTimesPerDay *
      days *
      people;

    const cafeTotal =
      cafeCost *
      cafeVisits *
      people;

    const transportTotal =
      transportPerDay *
      days *
      people;

    const stayTotal =
      stayPerNight *
      Math.max(0, days - 1) *
      rooms;

    const ticketGrand =
      ticketTotal * people;

    const grand =
      ticketGrand +
      mealTotal +
      cafeTotal +
      transportTotal +
      stayTotal;

    const interestText = chosen.length
      ? chosen.join(", ")
      : "Rekomendasi campuran TripGo";

    // ======================================
    // MENYIMPAN DATA ITINERARY
    // ======================================

    const itineraryData = {
      destinationId: d.id,
      destinationName: d.name,
      days,
      people,

      selectedInterests: chosen,

      selectedPlaces: selectedPlaces.map(place => ({
        name: place.name,
        type: place.type,
        ticket: Number(place.ticket) || 0
      })),

      ticketPerPersonPerDay:
        ticketTotal / days,

      cafeVisitsPerDay:
        cafeVisits / days,

      mealPerDay,
      mealTimesPerDay,
      cafeCost,
      transportPerDay,
      stayPerNight,

      total: grand
    };

    localStorage.setItem(
      "tripgo_last_itinerary",
      JSON.stringify(itineraryData)
    );

    // ======================================
    // MENAMPILKAN HASIL
    // ======================================

    output.innerHTML = `

      <div class="plan-heading">

        <span class="kicker">
          SMART ITINERARY TRIPGO
        </span>

        <h2>
          Rencana Perjalanan ${d.name}
        </h2>

        <p>
          ${days} hari · ${people} orang
        </p>

        <p>
          Gaya perjalanan:
          <strong>${paceLabel[pace]}</strong>
        </p>

        <p>
          Minat wisata:
          <strong>${interestText}</strong>
        </p>

        <p class="fine">
          Jadwal hanya menampilkan tempat
          berdasarkan kategori yang kamu pilih.
        </p>

      </div>

      <div class="itinerary-schedule">
        ${schedule}
      </div>

      <section class="cost-panel">

        <h3>Rincian Estimasi Biaya</h3>

        <p class="fine">
          Perkiraan biaya untuk ${people} orang
          selama ${days} hari.
        </p>

        <div class="cost-line">
          <span>Tiket masuk wisata</span>
          <strong>${formatRupiah(ticketGrand)}</strong>
        </div>

        <div class="cost-line">
          <span>Makan (${mealTimesPerDay} kali sehari)</span>
          <strong>${formatRupiah(mealTotal)}</strong>
        </div>

        <div class="cost-line">
          <span>Cafe / kuliner</span>
          <strong>${formatRupiah(cafeTotal)}</strong>
        </div>

        <div class="cost-line">
          <span>Transportasi lokal</span>
          <strong>${formatRupiah(transportTotal)}</strong>
        </div>

        <div class="cost-line">
          <span>Penginapan</span>
          <strong>${formatRupiah(stayTotal)}</strong>
        </div>

        <div class="cost-line total">
          <span>Total Perkiraan</span>
          <strong>${formatRupiah(grand)}</strong>
        </div>

        <p class="fine">
          Rata-rata biaya:
          <strong>
            ${formatRupiah(Math.ceil(grand / people))}
            / orang
          </strong>
        </p>

        <p class="fine">
          Estimasi belum termasuk perjalanan dari
          kota asal, oleh-oleh, dan pengeluaran pribadi.
          Harga merupakan estimasi simulasi.
        </p>

        <a
          class="btn primary full"
          href="pemesanan.html?destinasi=${d.id}&hari=${days}&peserta=${people}"
        >
          Lanjut ke Simulasi Pemesanan
        </a>

        <button
          type="button"
          class="btn secondary full"
          id="print-itinerary"
          style="margin-top:10px"
        >
          Cetak Rencana Perjalanan
        </button>

      </section>
    `;

    output.classList.add("show");

    $("#print-itinerary")?.addEventListener(
      "click",
      () => window.print()
    );

    output.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });
}

// ==========================================
// EVENT LISTENER GLOBAL
// ==========================================

document.addEventListener("click", e => {

  const wishlistButton =
    e.target.closest("[data-wishlist]");

  if (wishlistButton) {
    toggleWishlist(
      Number(wishlistButton.dataset.wishlist)
    );
    return;
  }

  const detailButton =
    e.target.closest("[data-detail]");

  if (detailButton) {
    detailModal(detailButton.dataset.detail);
    return;
  }

  if (e.target.closest("[data-close-modal]")) {
    closeModal();
  }

});

// ==========================================
// INISIALISASI WEBSITE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  $$(".year").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Menu mobile
  const toggle = $(".menu-toggle");

  toggle?.addEventListener("click", () => {
    $(".nav-links")?.classList.toggle("open");
  });

  // Modal
  $("#modal-close")?.addEventListener(
    "click",
    closeModal
  );

  $("#modal")?.addEventListener("click", e => {
    if (e.target.id === "modal") {
      closeModal();
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeModal();
    }
  });

  // Destinasi
  renderDestinations(
    "#home-destinations",
    DESTINATIONS.slice(0, 3)
  );

  // Aktifkan fitur
  setupSearch();
  renderPackages();
  setupBooking();
  renderWishlist();
  setupItinerary();

  // Form kontak
  $("#contact-form")?.addEventListener(
    "submit",
    e => {
      e.preventDefault();

      openModal(
        "Pesan diterima",
        `
          <div class="success-mark">✓</div>

          <p>
            Terima kasih,
            ${$("#contact-name").value}!
            Pesan demo kamu berhasil diproses.
          </p>

          <p class="fine">
            Website ini tidak menggunakan backend,
            sehingga pesan tidak dikirim ke server.
          </p>

          <button
            class="btn primary full"
            data-close-modal
          >
            Tutup
          </button>
        `
      );

      e.target.reset();
    }
  );

});
