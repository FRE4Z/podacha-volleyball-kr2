const form = document.querySelector("#training-request");
const submit = form.querySelector('button[type="submit"]');
const topic = form.elements.session_focus;
const status = document.querySelector("#form-status");
const receipt = document.querySelector("#receipt");
const skillLabels = { beginner: "Начинающий", intermediate: "Продолжающий" };

topic.addEventListener("input", () => topic.setCustomValidity(""));

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submit.disabled) return;

  topic.value = topic.value.trim();
  if (!topic.value) {
    topic.setCustomValidity("Введите тему тренировки.");
    topic.reportValidity();
    return;
  }

  const fields = new URLSearchParams(new FormData(form));
  submit.disabled = true;
  receipt.hidden = true;
  status.dataset.state = "pending";
  status.textContent = "Отправляем заявку…";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: fields,
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const payload = await response.json();
    const received = Object.fromEntries([...fields.keys()].map((key) => [key, payload.form?.[key]?.[0]]));
    for (const [key, value] of fields) {
      if (received[key] !== value) throw new Error("The server did not confirm the submitted values.");
    }

    received.skill_level = skillLabels[received.skill_level];
    for (const cell of receipt.querySelectorAll("[data-receipt]")) {
      cell.textContent = received[cell.dataset.receipt];
    }

    receipt.hidden = false;
    status.dataset.state = "success";
    status.textContent = "Сервер подтвердил получение заявки.";
  } catch (error) {
    status.dataset.state = "error";
    status.textContent = "Сервер не подтвердил получение. Проверьте соединение и попробуйте ещё раз.";
    console.error(error);
  } finally {
    submit.disabled = false;
  }
});
