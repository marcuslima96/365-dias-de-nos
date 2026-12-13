const revealItems = document.querySelectorAll(".reveal, .letter-card");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach(item => observer.observe(item));

const toast = document.getElementById("toast");
const music = document.getElementById("anniversaryMusic");
const musicDock = document.getElementById("musicDock");
const musicToggle = document.getElementById("musicToggle");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function updateMusicButton(isPlaying) {
  musicToggle.textContent = isPlaying ? "Ⅱ" : "▶";
  musicToggle.setAttribute("aria-label", isPlaying ? "Pausar música" : "Tocar música");
  musicToggle.title = isPlaying ? "Pausar música" : "Tocar música";
  musicDock.classList.toggle("is-playing", isPlaying);
}

document.getElementById("openLetter").addEventListener("click", async () => {
  // A reprodução começa diretamente no clique, respeitando a política dos navegadores.
  try {
    await music.play();
    updateMusicButton(true);
  } catch (error) {
    updateMusicButton(false);
    showToast("Toque no botão de música para iniciar a trilha. ❤️");
  }
  document.getElementById("carta").scrollIntoView({ behavior: "smooth" });
  if (!music.paused) showToast("Nossa trilha começou. Aproveite sua surpresa. ❤️");
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      updateMusicButton(true);
    } catch (error) {
      showToast("Não foi possível iniciar o áudio neste navegador.");
    }
  } else {
    music.pause();
    updateMusicButton(false);
  }
});

music.addEventListener("play", () => updateMusicButton(true));
music.addEventListener("pause", () => updateMusicButton(false));

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
