document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const nav = document.querySelector(".main-nav");
  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      nav.classList.toggle("open");
      document.body.classList.toggle("menu-open");
      hamburger.setAttribute("aria-expanded", nav.classList.contains("open"));
    });
  }
  document.querySelectorAll(".nav-dropdown > button").forEach(button => {
    button.addEventListener("click", () => button.parentElement.classList.toggle("open"));
  });

  const slides = [...document.querySelectorAll(".hero-slide")];
  const dots = [...document.querySelectorAll(".hero-dot")];
  if (slides.length) {
    let index = 0;
    setInterval(() => {
      slides[index].classList.remove("active");
      dots[index]?.classList.remove("active");
      index = (index + 1) % slides.length;
      slides[index].classList.add("active");
      dots[index]?.classList.add("active");
    }, 5000);
    dots.forEach((dot, i) => dot.addEventListener("click", () => {
      slides[index].classList.remove("active");
      dots[index]?.classList.remove("active");
      index = i;
      slides[index].classList.add("active");
      dot.classList.add("active");
    }));
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add("visible"); });
  }, {threshold:.12});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
});
