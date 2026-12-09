import { fillFields, loadData } from "./data.js";

const status = document.querySelector("#profile-status");
const programCard = document.querySelector("#program-card");
const studentCard = document.querySelector("#student-card");
const staffCards = document.querySelector("#staff-cards");
const template = document.querySelector("#person-template");

function createLink(label, href) {
  const link = document.createElement("a");
  link.className = "text-link";
  link.href = href;
  link.textContent = label;
  return link;
}

function renderPerson(person) {
  const card = template.content.cloneNode(true);
  fillFields(card, person);

  const image = card.querySelector("img");
  const photoNote = card.querySelector(".profile-photo span");
  if (person.image) {
    image.alt = person.imageAlt ?? person.name;
    image.addEventListener("error", () => {
      image.hidden = true;
      photoNote.hidden = false;
      photoNote.textContent = "Фото не загрузилось";
    });
    photoNote.hidden = true;
    image.hidden = false;
    image.src = person.image;
  }

  const links = [[person.email, `mailto:${person.email}`]];
  if (person.url) links.push(["Профиль на сайте ВШЭ", person.url]);
  for (const { label, href } of person.works ?? []) links.push([label, href]);

  const items = links.map(([label, href]) => {
    const item = document.createElement("li");
    item.append(createLink(label, href));
    return item;
  });
  if (person.emailSource) {
    const note = createLink(person.emailNote, person.emailSource);
    note.classList.add("email-source");
    items[0].append(" ", note);
  }
  card.querySelector(".profile-links").append(...items);
  return card;
}

try {
  const { program, student, staff } = await loadData("profile");
  const title = document.createElement("h3");
  title.textContent = program.name;
  const description = document.createElement("p");
  description.textContent = program.description;
  const source = document.createElement("p");
  source.append(createLink("Сайт образовательной программы", program.url));
  programCard.replaceChildren(title, description, source);
  studentCard.replaceChildren(renderPerson(student));
  staffCards.replaceChildren(...staff.map(renderPerson));
  status.hidden = true;
} catch (error) {
  status.textContent = "Не удалось загрузить данные. Обновите страницу и попробуйте ещё раз.";
  console.error(error);
}
