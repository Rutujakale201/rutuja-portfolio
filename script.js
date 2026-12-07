/* =========================================================
   PORTFOLIO SCRIPT
   Search for "EDIT" to find the lines you should change.
   ========================================================= */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* ---------- Theme (remembers the visitor's choice) ---------- */
const root = document.documentElement;
const themeBtn = $("#theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeBtn.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
  );
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#050505" : "#F3F5F1");
}

let storedTheme = null;
try { storedTheme = localStorage.getItem("theme"); } catch (e) { /* storage blocked */ }

applyTheme(storedTheme || "dark"); // black is the default look

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
});

/* ---------- Mobile menu ---------- */
const menu = $("#nav-menu");
const menuBtn = $("#nav-toggle");

function setMenu(open) {
  menu.classList.toggle("is-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
$$(".nav__link").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
document.addEventListener("click", (e) => {
  if (!e.target.closest(".nav")) setMenu(false);
});

/* ---------- Highlight the nav link of the section in view ---------- */
const links = $$(".nav__link");
const sections = links
  .map((l) => $(l.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) =>
          l.classList.toggle("is-active", l.getAttribute("href") === "#" + entry.target.id)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
}

/* ---------- Project filter ---------- */
const filterBtns = $$(".filter");
const projects = $$(".project");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.filter;

    filterBtns.forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });

    projects.forEach((p) => {
      p.hidden = value !== "all" && p.dataset.category !== value;
    });
  });
});

/* ---------- Contact form ---------- */
// 1) EMAIL: messages are delivered to your inbox automatically using Web3Forms (free).
//    Get your Access Key: go to https://web3forms.com, enter rutujakale043@gmail.com,
//    open the mail they send you, copy the key and paste it between the quotes below.
const WEB3FORMS_KEY = "PASTE_YOUR_ACCESS_KEY_HERE";

// 2) WHATSAPP: country code + number, digits only (no + or spaces).
const WHATSAPP_NUMBER = "919960645020";

// Used only if the access key above is not filled in yet.
const MY_EMAIL = "rutujakale043@gmail.com";

const form = $("#contact-form");
const statusEl = $("#form-status");
const sendBtn = $("#send-btn");
const waBtn = $("#wa-btn");

function setStatus(text, type) {
  statusEl.textContent = text;
  statusEl.className = "form__status" + (type ? " is-" + type : "");
}

// Reads and checks the form. Returns { name, email, message } or null if something is wrong.
function readForm() {
  const name = $("#name");
  const email = $("#email");
  const message = $("#message");

  [name, email, message].forEach((f) => f.classList.remove("is-invalid"));

  const problems = [];
  if (!name.value.trim()) problems.push(name);
  if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) problems.push(email);
  if (!message.value.trim()) problems.push(message);

  if (problems.length) {
    problems.forEach((f) => f.classList.add("is-invalid"));
    problems[0].focus();
    setStatus("Please fill in your name, a valid email and a message.", "error");
    return null;
  }
  return { name: name.value.trim(), email: email.value.trim(), message: message.value.trim() };
}

// Send by email (automatic, no email app needed)
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = readForm();
  if (!data) return;

  // Key not added yet: fall back to opening the visitor's email app
  if (!WEB3FORMS_KEY || WEB3FORMS_KEY.indexOf("PASTE_") === 0) {
    const subject = encodeURIComponent("Portfolio message from " + data.name);
    const body = encodeURIComponent(data.message + "\n\nFrom: " + data.name + " (" + data.email + ")");
    window.location.href = "mailto:" + MY_EMAIL + "?subject=" + subject + "&body=" + body;
    setStatus("Opening your email app to send the message.", "ok");
    return;
  }

  sendBtn.disabled = true;
  sendBtn.textContent = "Sending...";
  setStatus("", "");

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: "New portfolio message from " + data.name,
        from_name: "Portfolio website",
        name: data.name,
        email: data.email,
        message: data.message,
        botcheck: $("#botcheck").checked ? "spam" : "",
      }),
    });
    const result = await res.json();

    if (res.ok && result.success) {
      setStatus("Thank you! Your message was sent. I will reply soon.", "ok");
      form.reset();
    } else {
      throw new Error(result.message || "Send failed");
    }
  } catch (err) {
    setStatus("Could not send the message. Please email me directly or use WhatsApp.", "error");
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = "Send message";
  }
});

// Send by WhatsApp (opens WhatsApp with the message ready; the visitor taps Send)
waBtn.addEventListener("click", () => {
  const data = readForm();
  if (!data) return;
  const text = "Hi Rutuja, I'm " + data.name + " (" + data.email + ").\n\n" + data.message;
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  setStatus("Opening WhatsApp. Tap Send there to deliver your message.", "ok");
});

/* ---------- Footer year ---------- */
$("#year").textContent = new Date().getFullYear();


/* ---------- Project links ---------- */
// A link that is still href="#" (not filled in yet) should not jump the page to the top.
document.querySelectorAll('.project__links a[href="#"]').forEach((a) => {
  a.addEventListener("click", (e) => e.preventDefault());
  a.setAttribute("title", "Add your link in index.html");
});
