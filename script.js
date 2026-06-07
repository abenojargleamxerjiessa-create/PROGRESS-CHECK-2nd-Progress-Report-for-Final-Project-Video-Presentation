// Smooth scroll
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Simple typing effect
const text = "BSIT Student | UI/UX Designer";
let index = 0;
const typing = document.querySelector(".typing");

function type() {
  if (index < text.length) {
    typing.textContent += text[index];
    index++;
    setTimeout(type, 80);
  }
}

type();