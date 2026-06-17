const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const showGrid = document.getElementById("show-grid");
const sortSelect = document.getElementById("sort-select");
const themeToggle = document.getElementById("theme-toggle");

const API_URL = "https://api.tvmaze.com/search/shows?q=";
let showsArray = [];

// ===== SHOW SKELETON LOADERS =====
function showSkeletons() {
  showGrid.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const skeleton = document.createElement("div");
    skeleton.classList.add("skeleton-card");
    skeleton.innerHTML = `
      <div class="skeleton-img"></div>
      <div class="skeleton-title"></div>
      <div class="skeleton-text"></div>
      <div class="skeleton-year"></div>
    `;
    showGrid.appendChild(skeleton);
  }
}

// ===== FETCH SHOWS FROM API =====
async function fetchShows(searchTerm) {
  showSkeletons();
  const response = await fetch(`${API_URL}${searchTerm}`);
  const data = await response.json();

  if (data.length > 0) {
    showsArray = data;
    displayShows(showsArray);
  } else {
    showGrid.innerHTML = "<p>No results found. Try another search!</p>";
  }
}

// ===== DISPLAY SHOWS =====
function displayShows(results) {
  showGrid.innerHTML = "";

  results.forEach(function (result) {
    const show = result.show;
    const card = document.createElement("div");
    card.classList.add("show-card");

    const artwork = show.image
      ? show.image.original
      : "https://via.placeholder.com/400x400?text=No+Image";

    const genres = show.genres.length > 0 ? show.genres.join(", ") : "Unknown";
    const premiered = show.premiered ? show.premiered.substring(0, 4) : "Unknown";

    card.innerHTML = `
      <img src="${artwork}" alt="${show.name}" />
      <div class="show-card-info">
        <h3>${show.name}</h3>
        <p>Genre: ${genres}</p>
        <p>Network: ${show.network ? show.network.name : "Unknown"}</p>
        <p class="year">${premiered}</p>
      </div>
    `;

    showGrid.appendChild(card);
  });
}

// ===== SORT SHOWS =====
sortSelect.addEventListener("change", function () {
  const sortValue = sortSelect.value;
  let sortedShows = [...showsArray];

  if (sortValue === "az") {
    sortedShows.sort((a, b) => a.show.name.localeCompare(b.show.name));
  } else if (sortValue === "za") {
    sortedShows.sort((a, b) => b.show.name.localeCompare(a.show.name));
  } else if (sortValue === "newest") {
    sortedShows.sort((a, b) => new Date(b.show.premiered) - new Date(a.show.premiered));
  } else if (sortValue === "oldest") {
    sortedShows.sort((a, b) => new Date(a.show.premiered) - new Date(b.show.premiered));
  }

  displayShows(sortedShows);
});

// ===== SEARCH BUTTON CLICK =====
searchBtn.addEventListener("click", function () {
  const searchTerm = searchInput.value.trim();
  if (searchTerm) {
    fetchShows(searchTerm);
  }
});

// ===== SEARCH ON ENTER KEY =====
searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
      fetchShows(searchTerm);
    }
  }
});

// ===== DARK MODE TOGGLE =====
themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }
});
