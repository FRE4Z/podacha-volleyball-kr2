const statusMessage = document.querySelector("#profile-status");

function showPerson(cardId, person) {
  const card = document.getElementById(cardId);
  card.querySelector(".person-name").textContent = person.name;
  card.querySelector(".person-role").textContent = person.role;

  const photo = card.querySelector("img");
  photo.src = person.image;
  photo.alt = person.imageAlt || person.name;

  const emailLink = card.querySelector(".email");
  emailLink.href = "mailto:" + person.email;
  emailLink.textContent = person.email;

  const profileLink = card.querySelector(".profile-link");
  if (profileLink) {
    profileLink.href = person.url;
  }
}

async function loadProfile() {
  try {
    const response = await fetch("data/profile.json");
    if (!response.ok) throw new Error("Ошибка загрузки сведений");

    const data = await response.json();
    document.querySelector("#program-name").textContent = data.program.name;
    document.querySelector("#program-description").textContent = data.program.description;
    document.querySelector("#program-link").href = data.program.url;

    const [director, manager] = data.staff;
    showPerson("student-card", data.student);
    showPerson("director-card", director);
    showPerson("manager-card", manager);
    document.querySelector("#email-source").href = director.emailSource;

    const works = document.querySelector("#works");
    for (const work of data.student.works) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = work.href;
      link.textContent = work.label;
      item.append(link);
      works.append(item);
    }

    for (const section of document.querySelectorAll("main section")) {
      section.hidden = false;
    }
    statusMessage.hidden = true;
  } catch (error) {
    statusMessage.textContent = "Не удалось загрузить сведения о проекте.";
    console.error(error);
  }
}

loadProfile();
