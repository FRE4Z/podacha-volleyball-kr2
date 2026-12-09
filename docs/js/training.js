import { fillFields, loadData } from "./data.js";

const categories = {
  control: "Контроль мяча",
  serve: "Подача",
  team: "Командная игра",
};

const filters = document.querySelector("#exercise-filters");
const status = document.querySelector("#exercise-status");
const list = document.querySelector("#exercise-list");
const template = document.querySelector("#exercise-template");
const buttons = [...filters.querySelectorAll("button")];

try {
  const exercises = await loadData("exercises");
  renderExercises("all");
  filters.hidden = false;

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (button) renderExercises(button.dataset.category);
  });

  function renderExercises(category) {
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.category === category));
    }

    const matches = exercises.filter((exercise) => category === "all" || exercise.category === category);
    const cards = matches.map((exercise) => {
      const card = template.content.cloneNode(true);
      fillFields(card, { ...exercise, category: categories[exercise.category] });
      return card;
    });

    list.replaceChildren(...cards);
    status.textContent = `Показано упражнений — ${matches.length} из ${exercises.length}.`;
  }
} catch (error) {
  status.textContent = "Не удалось загрузить упражнения. Обновите страницу и попробуйте ещё раз.";
  console.error(error);
}
