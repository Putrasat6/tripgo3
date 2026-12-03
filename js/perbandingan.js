
document.addEventListener("DOMContentLoaded", function () {
  const selectOne = document.getElementById("compare-one");
  const selectTwo = document.getElementById("compare-two");
  const daysInput = document.getElementById("compare-days");
  const peopleInput = document.getElementById("compare-people");
  const compareButton = document.getElementById("compare-button");
  const result = document.getElementById("comparison-result");

  if (!selectOne || !selectTwo || !compareButton || !result) return;

  if (typeof DESTINATIONS === "undefined" || !DESTINATIONS.length) {
    result.innerHTML = "<p>Data destinasi belum tersedia.</p>";
    return;
  }

  const rupiah = value =>
    "Rp" + Math.round(value).toLocaleString("id-ID");

  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

  // Mengisi pilihan destinasi
  function fillDestinations() {
    const options = DESTINATIONS.map(destination =>
      `<option value="${escapeHTML(destination.id)}">
        ${escapeHTML(destination.name)}
      </option>`
    ).join("");

    selectOne.innerHTML = options;
    selectTwo.innerHTML = options;

    if (DESTINATIONS.length > 1) {
      selectTwo.selectedIndex = 1;
    }
  }

  // Menghitung estimasi biaya destinasi
  function calculateCost(destination, days, people) {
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
      places: selectedPlaces,
      rooms
    };
  }

  // Membuat daftar aktivitas
  function renderPlaces(places) {
    if (!places.length) {
      return "<p>Belum ada daftar tempat wisata.</p>";
    }

    return `
      <ul class="comparison-place-list">
        ${places.map(place => `
          <li>
            <strong>${escapeHTML(place.name)}</strong>
            <span>${escapeHTML(place.type || "Wisata")}</span>
          </li>
        `).join("")}
      </ul>
    `;
  }

  // Membuat rincian biaya
  function renderCost(cost) {
    return `
      <div class="comparison-cost-list">
        <div>
          <span>Tiket wisata</span>
          <strong>${rupiah(cost.ticketCost)}</strong>
        </div>

        <div>
          <span>Makan</span>
          <strong>${rupiah(cost.mealCost)}</strong>
        </div>

        <div>
          <span>Cafe</span>
          <strong>${rupiah(cost.cafeCost)}</strong>
        </div>

        <div>
          <span>Transportasi</span>
          <strong>${rupiah(cost.transportCost)}</strong>
        </div>

        <div>
          <span>Penginapan</span>
          <strong>${rupiah(cost.stayCost)}</strong>
        </div>

        <div class="comparison-total">
          <span>Total estimasi</span>
          <strong>${rupiah(cost.total)}</strong>
        </div>
      </div>
    `;
  }

  // Menampilkan satu kartu destinasi
  function renderDestination(destination, cost, winner) {
    const image = destination.image || "";

    const imageHTML = image
      ? `<img class="comparison-image"
              src="${escapeHTML(image)}"
              alt="${escapeHTML(destination.name)}"
              onerror="this.style.display='none'">`
      : "";

    const activities = Array.isArray(destination.activities)
      ? destination.activities.join(", ")
      : destination.activities || "Aktivitas belum tersedia";

    return `
      <article class="comparison-card">

        ${imageHTML}

        <div class="comparison-card-content">

          <span class="kicker">
            ${escapeHTML(destination.category || "DESTINASI WISATA")}
          </span>

          <h2>${escapeHTML(destination.name)}</h2>

          <p class="fine">
            ${escapeHTML(destination.location || "")}
          </p>

          ${winner ? `
            <div class="comparison-winner">
              Estimasi biaya lebih rendah
            </div>
          ` : ""}

          <div class="comparison-info">
            <h3>Informasi Destinasi</h3>

            <p>
              ${escapeHTML(destination.description || "Belum ada deskripsi.")}
            </p>

            <p>
              <strong>Aktivitas:</strong>
              ${escapeHTML(activities)}
            </p>

            <p>
              <strong>Jumlah tempat yang dihitung:</strong>
              ${cost.places.length}
            </p>
          </div>

          <div class="comparison-info">
            <h3>Rincian Estimasi Biaya</h3>
            ${renderCost(cost)}
          </div>

          <div class="comparison-info">
            <h3>Tempat Wisata</h3>
            ${renderPlaces(cost.places)}
          </div>

          <a class="btn primary full" href="destinasi.html">
            Lihat Destinasi
          </a>

        </div>
      </article>
    `;
  }

  // Membuat grafik perbandingan biaya
  function renderComparisonChart(destinationOne, destinationTwo, costOne, costTwo) {
    const maximum = Math.max(costOne.total, costTwo.total, 1);

    const widthOne = (costOne.total / maximum) * 100;
    const widthTwo = (costTwo.total / maximum) * 100;

    const difference = Math.abs(costOne.total - costTwo.total);

    return `
      <div class="comparison-chart">

        <span class="kicker">COST ANALYSIS</span>

        <h3>Grafik Perbandingan Biaya</h3>

        <p class="fine">
          Perbandingan total estimasi biaya kedua destinasi.
        </p>

        <div class="chart-item">

          <div class="chart-label">
            <strong>${escapeHTML(destinationOne.name)}</strong>
            <strong>${rupiah(costOne.total)}</strong>
          </div>

          <div
            class="chart-track"
            role="img"
            aria-label="Estimasi biaya ${escapeHTML(destinationOne.name)} ${rupiah(costOne.total)}"
          >
            <div
              class="chart-bar bar-one"
              style="width: ${widthOne}%"
            ></div>
          </div>

        </div>

        <div class="chart-item">

          <div class="chart-label">
            <strong>${escapeHTML(destinationTwo.name)}</strong>
            <strong>${rupiah(costTwo.total)}</strong>
          </div>

          <div
            class="chart-track"
            role="img"
            aria-label="Estimasi biaya ${escapeHTML(destinationTwo.name)} ${rupiah(costTwo.total)}"
          >
            <div
              class="chart-bar bar-two"
              style="width: ${widthTwo}%"
            ></div>
          </div>

        </div>

        <div class="chart-summary">
          <p>
            Selisih estimasi biaya:
            <strong>${rupiah(difference)}</strong>
          </p>
        </div>

      </div>
    `;
  }

  // Proses perbandingan
  function compareDestinations() {
    const idOne = selectOne.value;
    const idTwo = selectTwo.value;

    const days = Math.min(
      7,
      Math.max(1, Number(daysInput.value) || 1)
    );

    const people = Math.min(
      12,
      Math.max(1, Number(peopleInput.value) || 1)
    );

    daysInput.value = days;
    peopleInput.value = people;

    if (idOne === idTwo) {
      result.innerHTML = `
        <div class="tool-panel">
          <p>
            Silakan pilih dua destinasi yang berbeda
            untuk dibandingkan.
          </p>
        </div>
      `;
      return;
    }

    const destinationOne = DESTINATIONS.find(
      destination => String(destination.id) === String(idOne)
    );

    const destinationTwo = DESTINATIONS.find(
      destination => String(destination.id) === String(idTwo)
    );

    if (!destinationOne || !destinationTwo) {
      result.innerHTML = "<p>Destinasi tidak ditemukan.</p>";
      return;
    }

    const costOne = calculateCost(destinationOne, days, people);
    const costTwo = calculateCost(destinationTwo, days, people);

    let winnerOne = false;
    let winnerTwo = false;
    let recommendation = "";

    if (costOne.total < costTwo.total) {
      winnerOne = true;
      recommendation =
        `${destinationOne.name} memiliki estimasi biaya lebih rendah.`;
    } else if (costTwo.total < costOne.total) {
      winnerTwo = true;
      recommendation =
        `${destinationTwo.name} memiliki estimasi biaya lebih rendah.`;
    } else {
      recommendation =
        "Kedua destinasi memiliki estimasi biaya yang sama.";
    }

    // Menampilkan hasil perbandingan
    result.innerHTML = `
      <section class="comparison-output">

        <div class="section-head">
          <div>
            <span class="kicker">HASIL PERBANDINGAN</span>

            <h2>Mana Destinasi yang Cocok?</h2>

            <p class="fine">
              ${days} hari perjalanan · ${people} peserta
            </p>
          </div>
        </div>

        <!-- KARTU DESTINASI -->
        <div class="comparison-grid">

          ${renderDestination(destinationOne, costOne, winnerOne)}

          ${renderDestination(destinationTwo, costTwo, winnerTwo)}

        </div>

        <!-- GRAFIK PERBANDINGAN -->
        ${renderComparisonChart(
          destinationOne,
          destinationTwo,
          costOne,
          costTwo
        )}

        <!-- REKOMENDASI -->
        <div class="comparison-recommendation">

          <span class="kicker">HASIL ANALISIS TRIPGO</span>

          <h3>${escapeHTML(recommendation)}</h3>

          <p class="fine">
            Perbandingan ini didasarkan pada estimasi tiket,
            makan, cafe, transportasi, dan penginapan.
            Biaya sebenarnya dapat berbeda sesuai pilihan
            dan kondisi perjalanan.
          </p>

        </div>

      </section>
    `;

    result.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  // Inisialisasi
  fillDestinations();

  compareButton.addEventListener("click", compareDestinations);

  // Tahun footer
  document.querySelectorAll(".year").forEach(element => {
    element.textContent = new Date().getFullYear();
  });
});
