// Mobile menu, and the viewer that shows a whole email design.
// Without JavaScript each design card still opens its full image in a new tab.

function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  const close = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  };
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

function setupViewer() {
  const viewer = document.getElementById("viewer");
  if (!viewer || typeof viewer.showModal !== "function") return;
  const links = [...document.querySelectorAll(".email-open")];
  const title = viewer.querySelector(".viewer-title");
  const img = viewer.querySelector(".viewer-img");
  const scroller = viewer.querySelector(".viewer-scroll");
  let current = 0;

  function show(i) {
    current = (i + links.length) % links.length;
    const card = links[current].closest(".email");
    const brand = card.querySelector(".email-brand").firstChild.textContent.trim();
    const name = card.querySelector("h3").textContent;
    title.innerHTML = "";
    title.append(brand + " ");
    const span = document.createElement("span");
    span.textContent = name;
    title.append(span);
    img.src = links[current].getAttribute("href");
    img.alt = `${brand} email: ${name}`;
    scroller.scrollTop = 0;
  }

  links.forEach((link, i) => link.addEventListener("click", (e) => {
    e.preventDefault();
    show(i);
    viewer.showModal();
  }));
  viewer.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => show(current + Number(b.dataset.step))));
  viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(current + 1);
    if (e.key === "ArrowLeft") show(current - 1);
  });
  viewer.addEventListener("close", () => links[current].focus());
}

// Longer emails scroll for longer on hover, so every card moves at about the same speed
function setupScrollTimes() {
  document.querySelectorAll(".email-frame img").forEach((img) => {
    const set = () => {
      if (!img.naturalWidth) return;
      const hidden = img.naturalHeight / img.naturalWidth - 1.25;
      const seconds = Math.min(9, Math.max(2, hidden * 1.6));
      img.style.setProperty("--scroll", seconds.toFixed(1) + "s");
    };
    if (img.complete) set(); else img.addEventListener("load", set, { once: true });
  });
}

setupNav();
setupViewer();
setupScrollTimes();
