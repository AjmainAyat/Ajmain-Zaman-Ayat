document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuBtn = document.querySelector(".menu-btn");
  const navLinks = document.querySelector(".nav-links");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // 2. Dynamic Typing Animation (Home Page)
  const typingElement = document.querySelector(".typing-text");
  if (typingElement) {
    const roles = [
      "Web Designer",
      "Full-Stack Web Developer",
      "Creative Graphic Designer",
      "UI/UX & Brand Specialist"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      let speed = isDeleting ? 55 : 100;

      if (!isDeleting && charIndex === currentRole.length) {
        speed = 1800;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
      }

      setTimeout(typeEffect, speed);
    }
    typeEffect();
  }

  // 3. Scroll Reveal, Photo Animation & Skill Progress Bar Animation
  const revealElements = document.querySelectorAll(".reveal");
  const progressBars = document.querySelectorAll(".progress-fill");
  const photoFrames = document.querySelectorAll(".photo-frame");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          entry.target.querySelectorAll(".photo-frame").forEach((frame) => {
            frame.classList.add("show-photo");
          });

          entry.target.querySelectorAll(".progress-fill").forEach((bar) => {
            bar.style.width = bar.getAttribute("data-width");
          });
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));

  setTimeout(() => {
    photoFrames.forEach((frame) => {
      const parentReveal = frame.closest(".reveal");
      if (!parentReveal || parentReveal.getBoundingClientRect().top < window.innerHeight * 0.95) {
        if (parentReveal) parentReveal.classList.add("visible");
        frame.classList.add("show-photo");
      }
    });

    progressBars.forEach((bar) => {
      bar.style.width = bar.getAttribute("data-width");
    });
  }, 250);

  // 4. Projects Category Filter (Projects Page)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        if (category === "all" || card.getAttribute("data-category") === category) {
          card.style.display = "block";
          setTimeout(() => (card.style.opacity = "1"), 50);
        } else {
          card.style.opacity = "0";
          setTimeout(() => (card.style.display = "none"), 300);
        }
      });
    });
  });

  // 5. Direct WhatsApp Message Form (Contact Page)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const service = document.getElementById("senderService").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      const whatsappText = `Hello Ajmain Zaman Ayat!%0A*Name:* ${encodeURIComponent(name)}%0A*Service:* ${encodeURIComponent(service)}%0A*Message:* ${encodeURIComponent(message)}`;
      window.open(`https://wa.me/8801410964060?text=${whatsappText}`, "_blank", "noopener,noreferrer");
    });
  }
});