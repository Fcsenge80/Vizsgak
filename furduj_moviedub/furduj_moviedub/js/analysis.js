import { getFilms } from "./api.js";

async function load() {
  const films = await getFilms();

  const yearCount = {};
  films.forEach((f) => {
    yearCount[f.release_date] = (yearCount[f.release_date] || 0) + 1;
  });

  const directors = {};
  films.forEach((f) => {
    if (!directors[f.director]) {
      directors[f.director] = { sum: 0, count: 0 };
    }
    directors[f.director].sum += Number(f.rt_score);
    directors[f.director].count++;
  });

  const labelsYear = Object.keys(yearCount);
  const dataYear = Object.values(yearCount);

  const labelsDir = Object.keys(directors);
  const dataDir = Object.values(directors).map((d) => d.sum / d.count);

  new Chart(document.getElementById("yearChart"), {
    type: "bar",
    data: {
      labels: labelsYear,
      datasets: [
        {
          label: "Filmek száma",
          data: dataYear,
        },
      ],
    },
  });

  new Chart(document.getElementById("directorChart"), {
    type: "bar",
    data: {
      labels: labelsDir,
      datasets: [
        {
          label: "Átlagos értékelés",
          data: dataDir,
        },
      ],
    },
  });

  const longest = films.reduce((a, b) =>
    Number(a.running_time) > Number(b.running_time) ? a : b,
  );

  document.getElementById("longest").innerHTML = `
    <div class="card">
      <h3>Leghosszabb film</h3>
      <p>${longest.title}</p>
      <p>${longest.running_time} perc</p>
    </div>
  `;
}

load();
