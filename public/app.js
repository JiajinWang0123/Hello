const statusEl = document.getElementById("status");
const greetingEl = document.getElementById("greeting");
const form = document.getElementById("hello-form");
const nameInput = document.getElementById("name");

async function checkHealth() {
  try {
    const res = await fetch("/api/health");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    statusEl.textContent = `server ${data.status}`;
    statusEl.classList.add("ok");
  } catch (err) {
    statusEl.textContent = "server unreachable";
    statusEl.classList.add("err");
  }
}

async function greet(name) {
  const url = new URL("/api/hello", window.location.origin);
  if (name) url.searchParams.set("name", name);
  const res = await fetch(url);
  const data = await res.json();
  greetingEl.textContent = data.message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  greet(nameInput.value.trim());
});

checkHealth();
