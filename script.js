// ── 1. DARK / LIGHT MODE ──────────────────────────────────
// 6am–6pm = Light,  6pm–6am = Dark

function applyTheme() {
  var hour = new Date().getHours();
  var isDaytime = (hour >= 6 && hour < 18);

  if (isDaytime) {
    document.documentElement.setAttribute("data-theme", "light");
    document.getElementById("theme-badge").textContent = "☀️ Day Mode";
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    document.getElementById("theme-badge").textContent = "🌙 Night Mode";
  }
}

applyTheme();
setInterval(applyTheme, 60000);


// ── 2. CLOCKS ─────────────────────────────────────────────

function pad(n) {
  return n < 10 ? "0" + n : "" + n;
}

function formatTime(d) {
  return pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
}

function formatDate(d) {
  var days   = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var months = ["January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"];
  return days[d.getDay()] + ", " + months[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
}

function updateClocks() {
  var now       = new Date();
  var utcMs     = now.getTime() + now.getTimezoneOffset() * 60 * 1000;
  var nepalDate = new Date(utcMs + (5 * 60 * 60 * 1000) + (45 * 60 * 1000));

  document.getElementById("clock-nepal").textContent = formatTime(nepalDate);
  document.getElementById("date-nepal").textContent  = formatDate(nepalDate);
  document.getElementById("clock-local").textContent = formatTime(now);
  document.getElementById("date-local").textContent  = formatDate(now);
}

updateClocks();
setInterval(updateClocks, 1000);


// ── 3. CONTACT FORM ───────────────────────────────────────

var form = document.getElementById("contact-form");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  var name     = document.getElementById("sender-name").value.trim();
  var email    = document.getElementById("sender-email").value.trim();
  var subject  = document.getElementById("msg-subject").value.trim();
  var body     = document.getElementById("msg-body").value.trim();
  var statusEl = document.getElementById("form-status");

  if (!name || !email || !subject || !body) {
    statusEl.textContent = "Please fill in all fields before sending.";
    statusEl.className   = "error";
    return;
  }

  var emailBody = "Name: " + name + "\nEmail: " + email + "\n\n" + body;
  var mailto    = "mailto:prajjwalgyawali117@gmail.com"
    + "?subject=" + encodeURIComponent(subject)
    + "&body="    + encodeURIComponent(emailBody);

  window.location.href = mailto;

  statusEl.textContent = "✅ Opening your email app! If nothing opens, email: prajjwalgyawali117@gmail.com";
  statusEl.className   = "success";

  form.reset();
});