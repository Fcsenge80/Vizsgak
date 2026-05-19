import { getPeople } from "./api.js";

let people = [];
let page = 1;
const perPage = 8;

const container = document.getElementById("people");

async function load() {
  people = await getPeople();
  render();
}

function render() {
  const start = (page - 1) * perPage;
  const current = people.slice(start, start + perPage);

  container.innerHTML = current
    .map(
      (p) => `
    <div class="card">
      <h4>${p.name}</h4>
      <p>Nem: ${p.gender}</p>
      <p>Életkor: ${p.age}</p>
      <p>Film(ek): ${p.films}</p>
    </div>
  `,
    )
    .join("");
}

document.getElementById("prev").onclick = () => {
  if (page > 1) page--;
  render();
};

document.getElementById("next").onclick = () => {
  page++;
  render();
};

load();
