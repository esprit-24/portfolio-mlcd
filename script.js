const currentYear = document.querySelector("#currentYear");
const backToTop = document.querySelector("#backToTop");
const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.querySelector("#navbarContent");
const profilePhoto = document.querySelector("#profilePhoto");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (profilePhoto) {
  profilePhoto.addEventListener("error", () => {
    profilePhoto.parentElement.classList.add("has-error");
  });
}

if (backToTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTop.classList.add("is-visible");
    } else {
      backToTop.classList.remove("is-visible");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navbarCollapse && navbarCollapse.classList.contains("show")) {
      const collapse = bootstrap.Collapse.getInstance(navbarCollapse);

      if (collapse) {
        collapse.hide();
      }
    }
  });
});

if (window.bootstrap) {
  const scrollSpy = new bootstrap.ScrollSpy(document.body, {
    target: "#mainNav",
    offset: 90
  });

  scrollSpy.refresh();
}

// Accroche animée de l'en-tête (effet machine à écrire)
const typedElement = document.querySelector(".typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typedElement && !reduceMotion) {
  const phrases = typedElement.dataset.phrases.split("|");
  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let deleting = true;

  const tick = () => {
    const phrase = phrases[phraseIndex];

    if (deleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }

    typedElement.textContent = phrase.slice(0, charIndex);

    let delay = deleting ? 45 : 85;

    if (!deleting && charIndex === phrase.length) {
      deleting = true;
      delay = 1800;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 350;
    }

    setTimeout(tick, delay);
  };

  setTimeout(tick, 2200);
}

// Barre de navigation : plus opaque après un léger défilement
const mainNav = document.querySelector("#mainNav");

if (mainNav) {
  const updateNav = () => {
    mainNav.classList.toggle("is-scrolled", window.scrollY > 20);
  };

  updateNav();
  window.addEventListener("scroll", updateNav, { passive: true });
}

// Apparition progressive des éléments au défilement
const revealTargets = document.querySelectorAll(
  ".section-header, .content-card, .skill-card, .project-card, .journey-title, .journey-item, .cv-card, .contact-card"
);

if (revealTargets.length && "IntersectionObserver" in window && !reduceMotion) {
  revealTargets.forEach((element) => {
    const siblings = Array.from(element.parentElement.parentElement.children);
    const position = Math.max(0, siblings.indexOf(element.parentElement));
    element.style.setProperty("--reveal-delay", `${Math.min(position, 5) * 0.08}s`);
    element.classList.add("reveal");
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach((element) => revealObserver.observe(element));
}

// Effet 3D au survol : la carte se rapproche et s'incline selon le curseur
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (canHover && !reduceMotion) {
  const maxTilt = 8;

  document.querySelectorAll(".project-card, .skill-card").forEach((card) => {
    card.classList.add("tilt-card");

    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 2 * maxTilt;
      const rotateX = (0.5 - y) * 2 * maxTilt;

      card.classList.add("is-tilting");
      card.style.transition = "transform 0.1s ease-out, box-shadow 0.25s ease";
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("is-tilting");
      card.style.transition = "transform 0.45s ease, box-shadow 0.25s ease";
      card.style.transform = "";
    });
  });
}
