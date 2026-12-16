const BASE_URL = "https://dummyjson.com";

export async function getProjects() {
const res = await fetch(`${BASE_URL}/products?limit=4`);
  if (!res.ok) throw new Error("Failed to fetch projects");
  const data = await res.json();
  return data.products;
}

export async function getLandmarks() {
  const res = await fetch(`${BASE_URL}/products?limit=9&skip=10`);
  if (!res.ok) throw new Error("Failed to fetch landmarks");
  const data = await res.json();

  return data.products.map((p) => ({
    id: p.id,
    name: p.title,
    dev: p.brand || p.category,
    area: "New Cairo",
    img: p.thumbnail,
    logo: "",
    link: `/projects/${p.id}`,
  }));
}

