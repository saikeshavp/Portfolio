function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll(".nav-links a, .menu-links a");

  links.forEach((link) => {
    const linkPage = link.getAttribute("href").split("/").pop() || "index.html";
    if (linkPage === currentPage) link.setAttribute("aria-current", "page");
  });
});
