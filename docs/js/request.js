const form = document.querySelector("#training-request");
const button = form.querySelector("button");
const statusMessage = document.querySelector("#form-status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const fields = new URLSearchParams(new FormData(form));
  button.disabled = true;
  statusMessage.hidden = false;
  statusMessage.textContent = "Отправляем заявку…";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: fields,
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error("Сервер отклонил запрос");

    const result = await response.json();
    const topic = result.form.session_focus[0];
    const participants = result.form.participants[0];
    const level = result.form.skill_level[0] === "beginner" ? "начинающий" : "продолжающий";

    statusMessage.textContent = `Сервер получил заявку. Тема — «${topic}», участников — ${participants}, уровень — ${level}.`;
  } catch (error) {
    statusMessage.textContent = "Не удалось отправить заявку. Попробуйте ещё раз.";
    console.error(error);
  } finally {
    button.disabled = false;
  }
});
