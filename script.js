function toggleSearch() {
  const input = document.getElementById("searchInput");
  input.classList.toggle("d-none");

  if (!input.classList.contains("d-none")) {
    input.focus();
  }
}
