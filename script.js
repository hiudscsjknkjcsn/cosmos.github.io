const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}
document.querySelectorAll(".quiz").forEach((quiz) => {
  quiz.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      const result = quiz.parentElement.querySelector(".quiz-result");
      const correct = button.textContent.trim() === quiz.dataset.answer;
      result.textContent = correct ? "Верно! Отличная работа." : "Пока неверно. Попробуй ещё раз.";
      result.style.color = correct ? "#77e2e5" : "#ffb5b5";
    });
  });
});
const feedbackForm = document.querySelector("#feedback-form");
if (feedbackForm) {
  feedbackForm.addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector(".form-message").textContent =
      "Спасибо! Твой отзыв учтён в демонстрации сайта.";
    feedbackForm.reset();
  });
}
const qr = document.querySelector("#qr-code");
if (qr && location.protocol.startsWith("http")) {
  qr.src = "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" +
    encodeURIComponent(location.href.replace("feedback.html", "index.html"));
  document.querySelector("#qr-caption").textContent = "Отсканируй код камерой телефона.";
}
