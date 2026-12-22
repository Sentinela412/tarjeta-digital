const shareButton = document.querySelector("#share-button");
const toast = document.querySelector("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

async function sharePage() {
  const shareData = {
    title: "07_sentxnelx — mis otros espacios",
    text: "Música, videojuegos y comunidad. Encuéntrame en mis otras plataformas.",
    url: window.location.href,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== "AbortError") {
        showToast("No se pudo compartir. Prueba copiando el enlace.");
      }
    }
    return;
  }

  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast("Enlace copiado. ¡Compártelo con quien quieras!");
  } catch {
    showToast("Tu navegador no permite compartir desde esta página.");
  }
}

shareButton.addEventListener("click", sharePage);

document.querySelectorAll(".social-card[data-copy]").forEach((socialCard) => {
  socialCard.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(socialCard.dataset.copy);
      showToast(`Usuario copiado: ${socialCard.dataset.copy}`);
    } catch {
      showToast("No se pudo copiar. Mantén pulsado el usuario para seleccionarlo.");
    }
  });
});

const socialCards = Array.from(document.querySelectorAll(".social-card"));
const filterButtons = document.querySelectorAll(".filter-button");
const resultsCount = document.querySelector("#results-count");

filterButtons.forEach((filterButton) => {
  filterButton.addEventListener("click", () => {
    const category = filterButton.dataset.filter;
    filterButtons.forEach((button) => {
      const isActive = button === filterButton;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    let visibleCount = 0;
    socialCards.forEach((socialCard) => {
      const isVisible = category === "all" || socialCard.dataset.category === category;
      socialCard.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    resultsCount.textContent = `${visibleCount} ${visibleCount === 1 ? "plataforma" : "plataformas"}`;
  });
});

const canTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches
  && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canTilt) {
  socialCards.forEach((socialCard) => {
    socialCard.addEventListener("pointermove", (event) => {
      const bounds = socialCard.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      const rotateY = (x - 0.5) * 5;
      const rotateX = (0.5 - y) * 5;
      socialCard.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    });

    socialCard.addEventListener("pointerleave", () => {
      socialCard.style.removeProperty("transform");
    });
  });
}
