window.addEventListener("scroll", function () {
  const posicion = window.scrollY;

  const elemento1 = document.getElementById("icon_heart");
  const elemento2 = document.getElementById("icon_fire");

  if (elemento1) {
    elemento1.style.transform = `translateY(${-posicion * 0.1}px)`;
  }

  if (elemento2) {
    elemento2.style.transform = `translateY(${posicion * 0.1}px)`;
  }
});
