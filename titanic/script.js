// ===== HEADER BACKGROUND ON SCROLL + BACK TO TOP BUTTON =====
const header = document.getElementById("header");
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
  toTop.classList.toggle("show", window.scrollY > 500);
});

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== MOBILE MENU =====
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "Close" : "Menu";
  header.classList.add("scrolled");
});

menu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuToggle.textContent = "Menu";
  });
});

// ===== TYPING EFFECT =====
const words = ["web developer", "HTML enthusiast", "CSS stylist", "lifelong learner"];
const typed = document.getElementById("typed");
let wordIndex = 0;
let letterIndex = words[0].length;
let deleting = true;

function typeLoop() {
  const word = words[wordIndex];

  if (deleting) {
    letterIndex--;
  } else {
    letterIndex++;
  }

  typed.textContent = word.slice(0, letterIndex);

  let delay = deleting ? 60 : 110;

  if (!deleting && letterIndex === word.length) {
    delay = 1600;          // pause on the full word
    deleting = true;
  } else if (deleting && letterIndex === 0) {
    deleting = false;      // move to the next word
    wordIndex = (wordIndex + 1) % words.length;
    delay = 300;
  }

  setTimeout(typeLoop, delay);
}

// wait a moment before the first word starts changing
setTimeout(typeLoop, 1800);

// ===== ANIMATE SKILL BARS WHEN THEY APPEAR =====
const fills = document.querySelectorAll(".fill");

function showBars() {
  fills.forEach(fill => {
    fill.style.width = fill.dataset.width + "%";
  });
}

if ("IntersectionObserver" in window) {
  const barObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      showBars();
      barObserver.disconnect();
    }
  }, { threshold: 0.3 });

  barObserver.observe(document.getElementById("bars"));
} else {
  showBars();
}

// ===== COPY EMAIL BUTTON =====
const copyBtn = document.getElementById("copyBtn");

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("olawaleadeyemi672@gmail.com");
    copyBtn.textContent = "Copied!";
  } catch (error) {
    copyBtn.textContent = "Copy failed, please copy it manually";
  }
  setTimeout(() => (copyBtn.textContent = "Copy email"), 2000);
});

// ===== CONTACT FORM VALIDATION =====
const form = document.getElementById("form");
const formStatus = document.getElementById("formStatus");

function setError(input, message) {
  const field = input.parentElement;
  field.classList.add("invalid");
  field.querySelector("small").textContent = message;
}

function clearError(input) {
  const field = input.parentElement;
  field.classList.remove("invalid");
  field.querySelector("small").textContent = "";
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const fullname = document.getElementById("fullname");
  const mail = document.getElementById("mail");
  const msg = document.getElementById("msg");
  let ok = true;

  [fullname, mail, msg].forEach(clearError);
  formStatus.textContent = "";

  if (fullname.value.trim().length < 2) {
    setError(fullname, "Please enter your name.");
    ok = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.value.trim())) {
    setError(mail, "Please enter a valid email address.");
    ok = false;
  }

  if (msg.value.trim().length < 10) {
    setError(msg, "Your message should be at least 10 characters.");
    ok = false;
  }

  if (ok) {
    formStatus.textContent = "Thanks! Your message is ready. Please email me directly at olawaleadeyemi672@gmail.com while this form is a demo.";
    form.reset();
  }
});

// ===== FOOTER YEAR =====
document.getElementById("year").textContent = new Date().getFullYear();
