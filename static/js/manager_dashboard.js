function removeChip(element) {
  element.parentElement.style.display = "none";
}

// Optional: Add tab switching logic (if needed)
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  });
});
