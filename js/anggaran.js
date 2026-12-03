
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("budget-form");
  const budgetInput = document.getElementById("budget-amount");
  const daysInput = document.getElementById("budget-days");
  const peopleInput = document.getElementById("budget-people");
  const result = document.getElementById("budget-result");

  if (!form || !result) return;

  const rupiah = value =>
    "Rp" + Math.round(value).toLocaleString("id-ID");

  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
  // Format input menjadi Rupiah
function formatRupiahInput(value) {
  const number = value.replace(/\D/g, "");

  if (!number) return "";

  return "Rp" + Number(number).toLocaleString("id-ID");
}

// Format otomatis saat pengguna mengetik
budgetInput.addEventListener("input", function () {
  this.value = formatRupiahInput(this.value);
});

  // Menghitung estimasi biaya destinasi
  function calculateBudget(destination, days, people) {
    const places = Array.isArray(destination.places)
      ? destination.places
      : [];

    const selectedPlaces = places.slice(0, days * 3);

    const ticketCost = selectedPlaces.reduce((total, place) => {
      return total + (Number(place.ticket) || 0);
    }, 0) * people;

    const mealCost =
      (Number(destination.mealPerDay) || 0) *
      3 * days * people;

    const cafeVisits = selectedPlaces.filter(place => {
      const type = String(place.type || "").toLowerCase();
      return type.includes("cafe") || type.includes("kafe");
    }).length;

    const cafeCost =
      (Number(destination.cafeCost) || 0) *
      cafeVisits * people;

    const transportCost =
      (Number(destination.transportPerDay) || 0) *
      days * people;

    const rooms = Math.ceil(people / 2);

    const stayCost =
      (Number(destination.stayPerNight) || 0) *
      Math.max(0, days - 1) * rooms;

    const total =
      ticketCost +
      mealCost +
      cafeCost +
      transportCost +
      stayCost;

    return {
      ticketCost,
      mealCost,
      cafeCost,
      transportCost,
      stayCost,
      total,
      places: selectedPlaces
    };
  }

  // Membuat kartu rekomendasi
  function renderDestination(item, budget) {
    const destination = item.destination;
    const cost = item.cost;

    const remaining = budget - cost.total;
    const isAffordable = remaining >= 0;

    const imageHTML = destination.image
      ? `<img
          class="budget-image"
          src="${escapeHTML(destination.image)}"
          alt="${escapeHTML(destination.name)}"
          onerror="this.style.display='none'"
        >`
      : "";

    const usage = Math.min(100, cost.total / budget * 100);

    return `
      <article class="budget-card">

        ${imageHTML}

        <div class="budget-card-content">

          <span class="kicker">
            ${escapeHTML(destination.category || "DESTINASI WISATA")}
          </span>

          <h3>${escapeHTML(destination.name)}</h3>

          <p class="fine">
            ${escapeHTML(destination.location || "")}
          </p>

          <div class="budget-status ${isAffordable ? "affordable" : "over-budget"}">
            ${isAffordable ? "Masuk anggaran" : "Melebihi anggaran"}
          </div>

          <div class="budget-price">
            <span>Estimasi total biaya</span>
            <strong>${rupiah(cost.total)}</strong>
          </div>

          <div class="budget-progress">
            <div class="budget-progress-label">
              <span>Penggunaan anggaran</span>
              <strong>${usage.toFixed(1)}%</strong>
            </div>

            <div class="budget-track">
              <div
                class="budget-bar ${isAffordable ? "bar-affordable" : "bar-over"}"
                style="width:${usage}%"
              ></div>
            </div>
          </div>

          <div class="budget-details">
            <div>
              <span>${isAffordable ? "Sisa anggaran" : "Kekurangan dana"}</span>
              <strong>${rupiah(Math.abs(remaining))}</strong>
            </div>

            <div>
              <span>Tempat wisata dihitung</span>
              <strong>${cost.places.length} tempat</strong>
            </div>
          </div>

          <a class="btn primary full" href="destinasi.html">
            Lihat Destinasi
          </a>

        </div>
      </article>
    `;
  }

  // Menjalankan simulasi
  function simulateBudget(event) {
    event.preventDefault();

    if (typeof DESTINATIONS === "undefined" || !DESTINATIONS.length) {
      result.innerHTML = "<p>Data destinasi belum tersedia.</p>";
      return;
    }

    const budget = Number(
  budgetInput.value.replace(/\D/g, "")
);
    const days = Number(daysInput.value);
    const people = Number(peopleInput.value);

    if (!Number.isFinite(budget) || budget <= 0) {
      alert("Masukkan anggaran yang valid.");
      return;
    }

    if (!Number.isInteger(days) || days < 1 || days > 7) {
      alert("Lama liburan harus antara 1 sampai 7 hari.");
      return;
    }

    if (!Number.isInteger(people) || people < 1 || people > 12) {
      alert("Jumlah peserta harus antara 1 sampai 12 orang.");
      return;
    }

    const recommendations = DESTINATIONS.map(destination => ({
      destination,
      cost: calculateBudget(destination, days, people)
    }));

    // Urutkan destinasi berdasarkan biaya termurah
    recommendations.sort((a, b) => a.cost.total - b.cost.total);

    const affordable = recommendations.filter(
      item => item.cost.total <= budget
    );

    const overBudget = recommendations.filter(
      item => item.cost.total > budget
    );

    const cheapest = recommendations[0];

    const affordableHTML = affordable.length
      ? affordable.map(item => renderDestination(item, budget)).join("")
      : `<p class="fine">Belum ada destinasi yang masuk dalam anggaran ini. Coba naikkan budget atau kurangi durasi liburan.</p>`;

    const overBudgetHTML = overBudget.length
      ? overBudget.map(item => renderDestination(item, budget)).join("")
      : `<p class="fine">Hebat! Semua destinasi masuk dalam anggaranmu.</p>`;

    result.innerHTML = `
      <section class="budget-output">

        <div class="section-head">
          <div>
            <span class="kicker">HASIL SIMULASI</span>
            <h2>Rekomendasi Destinasi untukmu</h2>
            <p class="fine">
              Anggaran ${rupiah(budget)} ·
              ${days} hari ·
              ${people} peserta
            </p>
          </div>
        </div>

        <div class="budget-summary">

          <div>
            <span>Total anggaran</span>
            <strong>${rupiah(budget)}</strong>
          </div>

          <div>
            <span>Destinasi sesuai budget</span>
            <strong>${affordable.length} destinasi</strong>
          </div>

          <div>
            <span>Destinasi termurah</span>
            <strong>${escapeHTML(cheapest.destination.name)}</strong>
          </div>

        </div>

        <div class="budget-section">

          <div class="budget-heading">
            <div>
              <span class="kicker">RECOMMENDED</span>
              <h2>Destinasi Masuk Anggaran</h2>
            </div>
            <span class="budget-count">${affordable.length}</span>
          </div>

          <div class="budget-grid">
            ${affordableHTML}
          </div>

        </div>

        <div class="budget-section">

          <div class="budget-heading">
            <div>
              <span class="kicker">ALTERNATIVE</span>
              <h2>Destinasi Melebihi Anggaran</h2>
            </div>
            <span class="budget-count">${overBudget.length}</span>
          </div>

          <div class="budget-grid">
            ${overBudgetHTML}
          </div>

        </div>

        <div class="budget-note">
          <strong>Catatan TripGo</strong>
          <p>
            Estimasi dihitung berdasarkan tiket tempat wisata,
            makan, cafe, transportasi, dan penginapan.
            Harga sebenarnya dapat berubah sesuai kondisi perjalanan.
            Estimasi ini belum mencakup perjalanan dari kota asal
            menuju destinasi.
          </p>
        </div>

      </section>
    `;

    result.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  form.addEventListener("submit", simulateBudget);

  document.querySelectorAll(".year").forEach(element => {
    element.textContent = new Date().getFullYear();
  });
});
