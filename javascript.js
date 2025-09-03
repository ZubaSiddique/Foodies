 function showSection() {
  const section = document.getElementById("menu");
  section.style.display = "block"; // show the section
  section.scrollIntoView({ behavior: "auto" }); // scroll directly
}
