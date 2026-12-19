const messages = document.querySelector("#messages");
const form = document.querySelector("#chat-form");
const promptInput = document.querySelector("#prompt");
const statusLine = document.querySelector("#status");
const history = [];

function addMessage(who, text) {
  const article = document.createElement("article");
  article.className = `message ${who}`;
  const label = document.createElement("b");
  label.textContent = who === "bot" ? "ORBIS" : "VOCÊ";
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  article.append(label, paragraph);
  messages.append(article);
  messages.scrollTop = messages.scrollHeight;
}
async function sendMessage(message) {
  addMessage("user", message);
  promptInput.value = "";
  statusLine.textContent = "Pensando...";
  try {
    const response = await fetch("/api/chat", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Falha na solicitação.");
    addMessage("bot", data.text);
    history.push({ user: message, assistant: data.text });
    if (history.length > 8) history.shift();
    statusLine.textContent = "Motor local conectado";
  } catch (error) {
    addMessage("bot", `Não consegui responder: ${error.message}`);
    statusLine.textContent = "Verifique a conexão local";
  }
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const message = promptInput.value.trim();
  if (message) sendMessage(message);
});
document.querySelectorAll("[data-prompt]").forEach(button =>
  button.addEventListener("click", () => { promptInput.value = button.dataset.prompt; promptInput.focus(); })
);
document.querySelector("#clear").addEventListener("click", () => {
  history.length = 0;
  messages.replaceChildren();
  addMessage("bot", "Conversa reiniciada. Como posso ajudar?");
});
const enabled = document.querySelector("#memory-enabled");
const note = document.querySelector("#memory-note");
const memoryStatus = document.querySelector("#memory-status");
const KEY = "orbis.alpha6.user-memory";
enabled.addEventListener("change", () => {
  if (!enabled.checked) {
    localStorage.removeItem(KEY);
    note.value = "";
    memoryStatus.textContent = "Memória desativada e nota local apagada.";
  } else memoryStatus.textContent = "Memória ativada. Escreva e salve uma nota.";
});
document.querySelector("#save-memory").addEventListener("click", () => {
  if (!enabled.checked) { memoryStatus.textContent = "Ative a memória antes de salvar."; return; }
  localStorage.setItem(KEY, note.value.slice(0, 500));
  memoryStatus.textContent = "Nota salva neste navegador.";
});
document.querySelector("#delete-memory").addEventListener("click", () => {
  localStorage.removeItem(KEY);
  note.value = "";
  enabled.checked = false;
  memoryStatus.textContent = "Memória local apagada e desativada.";
});
