const STORAGE_KEY = "literatureReviewEntries";

function getEntries() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function addEntry() {
  const entry = {
    id: Date.now(),
    title: document.getElementById("title").value.trim(),
    author: document.getElementById("author").value.trim(),
    keywords: document.getElementById("keywords").value.trim(),
    status: document.getElementById("status").value,
    notes: document.getElementById("notes").value.trim()
  };

  if (!entry.title || !entry.author) {
    alert("Please add at least a title and author.");
    return;
  }

  const entries = getEntries();
  entries.unshift(entry);
  saveEntries(entries);
  clearForm();
  renderEntries();
}

function clearForm() {
  ["title", "author", "keywords", "notes"].forEach(id => document.getElementById(id).value = "");
}

function deleteEntry(id) {
  const entries = getEntries().filter(entry => entry.id !== id);
  saveEntries(entries);
  renderEntries();
}

function renderEntries() {
  const query = document.getElementById("search")?.value.toLowerCase() || "";
  const container = document.getElementById("entries");
  const entries = getEntries().filter(entry => {
    return Object.values(entry).join(" ").toLowerCase().includes(query);
  });

  if (!entries.length) {
    container.innerHTML = "<p>No sources found.</p>";
    return;
  }

  container.innerHTML = entries.map(entry => `
    <article class="entry">
      <h2>${escapeHTML(entry.title)}</h2>
      <p class="meta">${escapeHTML(entry.author)}</p>
      <p><span class="status">${escapeHTML(entry.status)}</span></p>
      <p><strong>Keywords:</strong> ${escapeHTML(entry.keywords || "None")}</p>
      <p>${escapeHTML(entry.notes || "No notes added.")}</p>
      <button onclick="deleteEntry(${entry.id})">Delete</button>
    </article>
  `).join("");
}

function exportJSON() {
  const data = JSON.stringify(getEntries(), null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "literature-review-entries.json";
  link.click();
}

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

renderEntries();
