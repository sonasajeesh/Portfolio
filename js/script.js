/* SONA SAJEESH — PORTFOLIO INTERACTIONS
   Vanilla JavaScript only. Each feature is kept in a small section. */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");

  // Mobile navigation: open/close the menu and close it after a link is chosen.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Theme switch. The preference is saved in this browser.
  const savedTheme = localStorage.getItem("sona-theme");
  if (savedTheme === "light") document.body.classList.add("light-theme");
  themeToggle.textContent = document.body.classList.contains("light-theme") ? "☾" : "☼";

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    themeToggle.textContent = isLight ? "☾" : "☼";
    localStorage.setItem("sona-theme", isLight ? "light" : "dark");
  });

  // Typewriter effect in the hero heading.
  const typedText = document.getElementById("typedText");
  const words = ["ideas", "websites", "solutions", "new skills"];
  let wordIndex = 0;
  let letterIndex = 0;
  let deleting = false;

  function typeWords() {
    const currentWord = words[wordIndex];
    typedText.textContent = currentWord.substring(0, letterIndex);

    if (!deleting && letterIndex < currentWord.length) {
      letterIndex++;
      setTimeout(typeWords, 105);
    } else if (deleting && letterIndex > 0) {
      letterIndex--;
      setTimeout(typeWords, 55);
    } else {
      deleting = !deleting;
      if (!deleting) wordIndex = (wordIndex + 1) % words.length;
      setTimeout(typeWords, deleting ? 1050 : 250);
    }
  }
  typeWords();

  // Reveal sections as they enter the screen.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Highlight the navigation link for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));

  // Show the back-to-top button after the visitor scrolls.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 450);
  });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Certificate preview. Add an image/PDF URL to data-certificate in the HTML.
  const modal = document.getElementById("certificateModal");
  const modalPreview = document.getElementById("modalPreview");
  const modalTitle = document.getElementById("modalTitle");

  document.querySelectorAll(".cert-button").forEach((button) => {
    button.addEventListener("click", () => {
      const certificateUrl = button.dataset.certificate.trim();
      const title = button.closest(".cert-card").querySelector("h3").textContent;
      modalTitle.textContent = title;

      if (!certificateUrl) {
        modalPreview.textContent = "No certificate has been added yet. Add your real certificate image or PDF URL to this button's data-certificate attribute in index.html.";
      } else if (/\.(pdf)(\?.*)?$/i.test(certificateUrl)) {
        modalPreview.innerHTML = "";
        const frame = document.createElement("iframe");
        frame.src = certificateUrl;
        frame.title = `${title} PDF preview`;
        modalPreview.appendChild(frame);
      } else {
        modalPreview.innerHTML = "";
        const image = document.createElement("img");
        image.src = certificateUrl;
        image.alt = `${title} certificate`;
        modalPreview.appendChild(image);
      }
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
  modal.querySelectorAll("[data-close-modal]").forEach((element) => {
    element.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  // Contact form: validate fields locally. No message is sent to a server.
  const contactForm = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const subject = contactForm.elements.subject.value.trim();
    const message = contactForm.elements.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    feedback.className = "form-feedback";
    if (!name || !email || !subject || !message) {
      feedback.textContent = "Please complete all four fields before continuing.";
      feedback.classList.add("error");
      return;
    }
    if (!emailPattern.test(email)) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.classList.add("error");
      contactForm.elements.email.focus();
      return;
    }

    feedback.textContent = "Looks good! This demo does not send messages. Add a backend or form service if you want to receive submissions.";
    feedback.classList.add("success");
    contactForm.reset();
  });

  // Current year in the footer.
  document.getElementById("year").textContent = new Date().getFullYear();

  // Placeholder links are intentionally disabled until real profile/repository URLs are added.
  document.querySelectorAll(".placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        alert("Replace this placeholder with your real profile, repository, or demo URL in index.html.");
      }
    });
  });
});
