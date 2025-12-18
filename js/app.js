document.querySelectorAll(".details-btn").forEach(button => {
  button.addEventListener("click", () => {
    const details = button.nextElementSibling;
    details.classList.toggle("active");

    button.textContent = details.classList.contains("active")
      ? "Hide details"
      : "Show details";
  });
});
