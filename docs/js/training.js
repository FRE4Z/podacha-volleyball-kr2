const list = document.querySelector("#exercise-list");
const template = document.querySelector("#exercise-template");
const statusMessage = document.querySelector("#exercise-status");
const category = document.querySelector("#category");

async function loadExercises() {
  try {
    const response = await fetch("data/exercises.json");
    if (!response.ok) throw new Error("Ошибка загрузки упражнений");

    const exercises = await response.json();

    // Для каждого упражнения создаём карточку из HTML-шаблона.
    for (const exercise of exercises) {
      const card = template.content.firstElementChild.cloneNode(true);
      card.dataset.category = exercise.category;
      card.querySelector("h3").textContent = exercise.title;
      card.querySelector(".duration").textContent = exercise.duration;
      card.querySelector(".instructions").textContent = exercise.instructions;
      card.querySelector(".goal").textContent = exercise.goal;
      list.append(card);
    }

    document.querySelector("#exercise-filter").hidden = false;
    statusMessage.hidden = true;
  } catch (error) {
    statusMessage.textContent = "Не удалось загрузить упражнения.";
    console.error(error);
  }
}

category.addEventListener("change", () => {
  for (const card of list.children) {
    card.hidden = category.value !== "all" && card.dataset.category !== category.value;
  }
});

loadExercises();
