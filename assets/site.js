(() => {
  // Mobile nav drawer
  const menuBtn = document.querySelector(".menu-btn");
  const navLinks = document.querySelector(".nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // Copy buttons for code blocks
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const block = btn.closest(".codeblock");
      const code = block ? block.querySelector("pre")?.innerText || "" : "";
      try {
        await navigator.clipboard.writeText(code.trim());
        btn.textContent = "Copied";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = "Copy";
          btn.classList.remove("copied");
        }, 1600);
      } catch {
        btn.textContent = "Select text";
      }
    });
  });

  // Interactive screenshot showcase + lightbox
  const stageImg = document.getElementById("stage-img");
  const stageFrame = document.getElementById("stage-frame");
  const stageCap = document.getElementById("stage-cap");
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");

  document.querySelectorAll(".tab[data-src]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab[data-src]").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      if (stageImg) {
        stageImg.src = tab.dataset.src;
        stageImg.alt = tab.dataset.alt || tab.textContent.trim();
      }
      if (stageCap) stageCap.textContent = tab.dataset.cap || "";
      if (stageFrame) {
        stageFrame.classList.toggle("mobile-shot", tab.dataset.mobile === "1");
      }
    });
  });

  if (lightbox && lbImg) {
    const openLb = (src, alt) => {
      lbImg.src = src;
      lbImg.alt = alt || "";
      lightbox.classList.add("open");
    };
    if (stageFrame && stageImg) {
      stageFrame.addEventListener("click", () => openLb(stageImg.src, stageImg.alt));
    }
    document.querySelectorAll("img[data-zoom]").forEach((img) => {
      img.style.cursor = "zoom-in";
      img.addEventListener("click", () => openLb(img.src, img.alt));
    });
    lightbox.addEventListener("click", () => lightbox.classList.remove("open"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") lightbox.classList.remove("open");
    });
  }
})();
