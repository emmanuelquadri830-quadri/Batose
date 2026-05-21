const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function initReveal() {
  const revealItems = document.querySelectorAll("[data-reveal]");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function initQuantity() {
  const output = document.querySelector("#quantity");
  const buttons = document.querySelectorAll("[data-qty]");
  let quantity = 1;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.getAttribute("data-qty");
      quantity = direction === "plus" ? quantity + 1 : quantity - 1;
      quantity = clamp(quantity, 1, 9);
      output.value = quantity;
      output.textContent = quantity;
    });
  });
}

function initProductParallax() {
  if (reduceMotion) return;

  const root = document.querySelector("[data-parallax-root]");
  if (!root) return;

  const layers = root.querySelectorAll("[data-depth]");
  let raf = 0;
  let pointerX = 0.5;
  let pointerY = 0.5;

  function update() {
    raf = 0;

    layers.forEach((layer) => {
      const depth = Number(layer.getAttribute("data-depth")) || 1;
      const moveX = (pointerX - 0.5) * 24 * depth;
      const moveY = (pointerY - 0.5) * 18 * depth;

      if (layer.classList.contains("wellnessIcon")) {
        layer.style.transform = `rotateX(${58 - moveY * 0.08}deg) rotateZ(${-28 + moveX * 0.05}deg) translate3d(${moveX}px, ${moveY}px, 0)`;
      } else {
        layer.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
      }
    });
  }

  root.addEventListener(
    "pointermove",
    (event) => {
      const rect = root.getBoundingClientRect();
      pointerX = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      pointerY = clamp((event.clientY - rect.top) / rect.height, 0, 1);

      if (!raf) raf = requestAnimationFrame(update);
    },
    { passive: true }
  );

  root.addEventListener("pointerleave", () => {
    pointerX = 0.5;
    pointerY = 0.5;
    if (!raf) raf = requestAnimationFrame(update);
  });
}

function initCinematicImageMotion() {
  if (reduceMotion) return;

  const items = Array.from(document.querySelectorAll("[data-cinematic-image]"));
  if (!items.length) return;

  let raf = 0;

  function update() {
    raf = 0;
    const viewportHeight = window.innerHeight || 1;

    items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const midpoint = rect.top + rect.height / 2;
      const progress = clamp((midpoint - viewportHeight / 2) / viewportHeight, -1, 1);
      item.style.setProperty("--scroll-y", `${progress * -18}px`);
      item.style.setProperty("--scroll-scale", `${1 + (1 - Math.abs(progress)) * 0.012}`);
    });
  }

  function requestUpdate() {
    if (!raf) raf = requestAnimationFrame(update);
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  update();
}

function initProductGallery() {
  const mainImg = document.getElementById("pgMainImage");
  const thumbs = Array.from(document.querySelectorAll(".pgThumb"));
  if (!mainImg || !thumbs.length) return;

  let currentIndex = thumbs.findIndex((t) => t.classList.contains("is-active"));
  if (currentIndex < 0) currentIndex = 0;

  let slideshowTimer = null;
  let transitioning = false;

  function setActive(index) {
    thumbs.forEach((t, i) => {
      t.classList.toggle("is-active", i === index);
      t.setAttribute("aria-pressed", i === index ? "true" : "false");
    });
  }

  function switchTo(index) {
    if (transitioning || index === currentIndex) return;
    transitioning = true;
    currentIndex = index;

    mainImg.style.opacity = "0";
    mainImg.style.transform = "scale(0.975)";

    setTimeout(() => {
      mainImg.src = thumbs[index].getAttribute("data-img");
      setActive(index);

      requestAnimationFrame(() => {
        mainImg.style.opacity = "1";
        mainImg.style.transform = "scale(1)";
        setTimeout(() => { transitioning = false; }, 520);
      });
    }, 420);
  }

  function advance() {
    switchTo((currentIndex + 1) % thumbs.length);
  }

  function resetTimer() {
    clearInterval(slideshowTimer);
    if (!reduceMotion) {
      slideshowTimer = setInterval(advance, 20000);
    }
  }

  thumbs.forEach((thumb, i) => {
    thumb.addEventListener("click", () => {
      if (i === currentIndex || transitioning) return;
      switchTo(i);
      resetTimer();
    });
  });

  resetTimer();
}

function initEditorialSR() {
  const items = document.querySelectorAll("[data-editorial-sr]");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("sr-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute("data-sr-delay") || "0";
          entry.target.style.transitionDelay = delay + "ms";
          entry.target.classList.add("sr-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

initReveal();
initQuantity();
initProductParallax();
initCinematicImageMotion();
initProductGallery();
initEditorialSR();
