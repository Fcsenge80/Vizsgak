const container = document.getElementById("films");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");

let films = [];

async function loadFilms() {
  try {
    container.innerHTML = "<p>Betöltés...</p>";

    const res = await fetch("https://ghibliapi.vercel.app/films");
    films = await res.json();

    renderFilms();
  } catch (err) {
    console.error(err);
    container.innerHTML = "<p>Hiba történt</p>";
  }
}

function renderFilms() {
  let filtered = films;

  const value = searchInput.value.toLowerCase();

  if (value) {
    filtered = filtered.filter((f) => f.title.toLowerCase().includes(value));
  }

  if (sortSelect.value === "year") {
    filtered.sort((a, b) => a.release_date - b.release_date);
  }

  if (sortSelect.value === "rating") {
    filtered.sort((a, b) => b.rt_score - a.rt_score);
  }

  container.innerHTML = filtered
    .map(
      (f) => `
    <div class="card">
      <h3>${f.title}</h3>
      <p>Év: ${f.release_date}</p>
      <p>Rendező: ${f.director}</p>
      <p>Értékelés: ${f.rt_score}</p>

      <a href="film.html?id=${f.id}">Részletek</a>
    </div>
  `,
    )
    .join("");
}

searchInput.addEventListener("input", renderFilms);
sortSelect.addEventListener("change", renderFilms);

loadFilms();
