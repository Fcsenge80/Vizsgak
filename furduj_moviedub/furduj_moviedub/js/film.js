import { getFilmById, getPeople } from "./api.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

console.log("FILM ID:", id);

if (!id) {
  document.body.innerHTML = "<h2>Hiba: nincs film ID</h2>";
}

const container = document.getElementById("film");

async function load() {
  container.innerHTML = "Betöltés...";

  const film = await getFilmById(id);
  const people = await getPeople();

  const characters = people.filter((p) => p.films.includes(film.url));

  container.innerHTML = `
    <h2>${film.title}</h2>
    <p>${film.description}</p>
    <p>Játékidő: ${film.running_time} perc</p>
    <p>Eredeti cím: ${film.original_title}</p>
    <p>Karakterek száma: ${characters.length}</p>
  `;
}

load();
