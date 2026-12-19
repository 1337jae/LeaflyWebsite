document.addEventListener("DOMContentLoaded", () => {
  const snow = document.querySelector(".snowfall");
  if (snow && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let i = 0; i < 24; i++) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.textContent = i % 4 === 0 ? "✻" : "❄";
      flake.style.left = `${(i * 37 + 11) % 100}%`;
      flake.style.animationDuration = `${12 + (i % 8) * 2}s`;
      flake.style.animationDelay = `${-(i % 13) * 1.7}s`;
      flake.style.fontSize = `${9 + (i % 4) * 3}px`;
      flake.style.opacity = `${0.22 + (i % 5) * 0.09}`;
      snow.appendChild(flake);
    }
  }
  const config = window.LEAFLY_CONFIG || {};
  document.querySelectorAll("[data-support]").forEach(link => {
    link.href = config.supportUrl || "#";
    if (config.supportUrl && config.supportUrl !== "#") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
  document.querySelectorAll("[data-invite]").forEach(link => {
    link.href = config.inviteUrl || "#";
    if (config.inviteUrl && config.inviteUrl !== "#") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
  document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear());

  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  const search = document.getElementById("command-search");
  const grid = document.getElementById("command-grid");
  const filters = document.getElementById("filters");
  if (search && grid && filters) {
    let active = "all";
    const cards = [...grid.querySelectorAll(".command-card")];
    const update = () => {
      const term = search.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach(card => {
        const matchesCategory = active === "all" || card.dataset.category === active;
        const matchesTerm = card.textContent.toLowerCase().includes(term) || card.dataset.name.includes(term);
        card.hidden = !(matchesCategory && matchesTerm);
        if (!card.hidden) visible++;
      });
      document.getElementById("empty-state").hidden = visible !== 0;
    };
    filters.addEventListener("click", event => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      active = button.dataset.filter;
      filters.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
      update();
    });
    search.addEventListener("input", update);
  }
});