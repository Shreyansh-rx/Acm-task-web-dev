const menuToggle = document.createElement("div");
menuToggle.className = "menu-toggle";
menuToggle.innerHTML = "☰";
document.querySelector("nav").prepend(menuToggle);

menuToggle.addEventListener("click", () => {
  document.querySelector("nav").classList.toggle("active");
});

document.querySelectorAll("a[href^='#'], .scroll").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href")) || document.querySelector(".below-img");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

const backToTop = document.createElement("button");
backToTop.id = "backToTop";
backToTop.textContent = "↑";
document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const reveals = document.querySelectorAll(".box1, .box2, .box3");
const images = document.querySelectorAll(".img-1, .img-2, .img-3");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  reveals.forEach((box, i) => {
    if (!box.classList.contains("reveal")) {
      box.classList.add("reveal");
    }
    const boxTop = box.getBoundingClientRect().top;

    if (boxTop < windowHeight * 0.85) {
      box.classList.add("active");
      if (images[i]) {
        images[i].classList.add("active");
      }
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

document.querySelectorAll(".social-icons img").forEach(icon => {
  icon.addEventListener("mouseenter", () => {
    icon.style.transform = "scale(1.2)";
    icon.style.transition = "transform 0.3s ease";
  });
  icon.addEventListener("mouseleave", () => {
    icon.style.transform = "scale(1)";
  });
});
