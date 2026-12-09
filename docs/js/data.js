export async function loadData(file) {
  const url = new URL(`../data/${file}.json`, import.meta.url);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} while loading ${file}`);
  }
  return response.json();
}

export function fillFields(fragment, values) {
  for (const field of fragment.querySelectorAll("[data-field]")) {
    field.textContent = values[field.dataset.field] ?? "";
  }
}
