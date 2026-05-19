const BASE_URL = "https://ghibliapi.vercel.app";

async function fetchData(url) {
  try {
    const res = await fetch(BASE_URL + url);
    if (!res.ok) throw new Error("API hiba");
    return await res.json();
  } catch (err) {
    console.error("Hiba:", err);
    return [];
  }
}

export async function getFilms() {
  return fetchData("/films");
}

export async function getPeople() {
  return fetchData("/people");
}

export async function getFilmById(id) {
  return fetchData(`/films/${id}`);
}
