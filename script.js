const STORAGE_KEY = "promptLibrary";

const form = document.getElementById("prompt-form");
const titleInput = document.getElementById("prompt-title");
const contentInput = document.getElementById("prompt-content");
const promptsList = document.getElementById("prompts-list");

function getPrompts() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function savePrompts(prompts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prompts));
}

function createPreview(text, maxWords = 12) {
  const words = text.trim().split(/\s+/);
  if (words.length <= maxWords) {
    return text.trim();
  }
  return words.slice(0, maxWords).join(" ") + "…";
}

function renderPrompts() {
  const prompts = getPrompts();
  promptsList.innerHTML = "";

  if (prompts.length === 0) {
    promptsList.innerHTML =
      '<div class="empty-state">No prompts saved yet. Add one above.</div>';
    return;
  }

  // Show newest first
  const sorted = [...prompts].reverse();

  sorted.forEach((prompt) => {
    const card = document.createElement("div");
    card.className = "prompt-card";
    card.dataset.id = prompt.id;

    card.innerHTML = `
      <div class="prompt-card-content">
        <div class="prompt-card-title">${escapeHtml(prompt.title)}</div>
        <div class="prompt-card-preview">${escapeHtml(createPreview(prompt.content))}</div>
      </div>
      <button type="button" class="btn btn-danger" data-id="${prompt.id}">Delete</button>
    `;

    promptsList.appendChild(card);
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function handleSave(e) {
  e.preventDefault();

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title || !content) return;

  const prompts = getPrompts();
  const newPrompt = {
    id: Date.now().toString(),
    title,
    content,
    createdAt: new Date().toISOString(),
  };

  prompts.push(newPrompt);
  savePrompts(prompts);

  titleInput.value = "";
  contentInput.value = "";
  titleInput.focus();

  renderPrompts();
}

function handleDelete(e) {
  if (!e.target.matches(".btn-danger")) return;

  const id = e.target.dataset.id;
  const prompts = getPrompts().filter((p) => p.id !== id);
  savePrompts(prompts);
  renderPrompts();
}

form.addEventListener("submit", handleSave);
promptsList.addEventListener("click", handleDelete);

renderPrompts();
