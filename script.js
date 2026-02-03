document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(
    ".bed, .desk, .tv, .window, .light, .manga_left, .manga_right",
  );

  console.log("✅ éléments trouvés :", elements.length);

  elements.forEach((el) => {
    el.addEventListener("click", () => {
      console.log("🎯 clic sur :", el.className);
      el.classList.add("is-colored");
    });
  });
});

window.addEventListener("load", () => {
  const background = document.querySelector(".background");

  setTimeout(() => {
    background.classList.add("is-colored");
  }, 2000);
});

document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(
    ".desk, .tv, .window, .light, .manga_left, .manga_right",
  );

  const popup = document.getElementById("popup-container");
  const popupImg = document.getElementById("popup-img");

  elements.forEach((el) => {
    el.addEventListener("click", () => {
      // 1. Colorier l'élément
      el.classList.add("is-colored");

      // 2. Afficher l'image correspondante
      // On récupère le nom de la classe (ex: "tv")
      const name = el.classList[0];
      popupImg.src = `assets/popup/${name}-popup.png`;

      // 3. Ouvrir la popup
      popup.classList.add("active");
    });
  });

  // Fermer au clic n'importe où sur l'écran (fond ou image)
  popup.addEventListener("click", () => {
    popup.classList.remove("active");
  });
});

// Ton code pour le background
window.addEventListener("load", () => {
  const background = document.querySelector(".background");
  setTimeout(() => {
    background.classList.add("is-colored");
  }, 2000);
});

// Dans ton DOMContentLoaded, remplace la partie du lit par celle-ci :

const bed = document.querySelector(".bed");
const sleepOverlay = document.getElementById("sleep-overlay");

if (bed) {
  bed.addEventListener("click", () => {
    // 1. Colorier le lit
    bed.classList.add("is-colored");

    // 2. Lancer l'animation de sommeil
    sleepOverlay.classList.add("active");

    // 3. Après 2.5 secondes (pour laisser le temps aux Z), on "réveille" l'utilisateur
    setTimeout(() => {
      sleepOverlay.classList.remove("active");
    }, 2500);
  });
}
