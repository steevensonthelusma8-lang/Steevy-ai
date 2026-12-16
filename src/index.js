
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "POST, OPTIONS"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (request.method === "POST") {
      try {
        const body = await request.json();
        const message = body.message;

        if (!message || typeof message !== "string") {
          return Response.json(
            { error: "Veuillez écrire une question." },
            { status: 400, headers: cors }
          );
        }

        const result = await env.AI.run(
          "@cf/google/gemma-4-26b-a4b-it",
          {
            messages: [
              {
                role: "system",
                content: "Tu es STEEVY IA, un assistant intelligent, professionnel et serviable. Tu réponds en français par défaut. Tu peux également communiquer en créole haïtien, en anglais et dans d'autres langues. Donne des réponses claires, utiles et bien structurées."
              },
              {
                role: "user",
                content: message
              }
            ],
            chat_template_kwargs: {
              enable_thinking: false
            }
          }
        );

        const answer =
          result?.choices?.[0]?.message?.content ??
          result?.response ??
          "";

        if (!answer) {
          throw new Error("Le modèle n'a retourné aucune réponse.");
        }

        return Response.json({ answer }, { headers: cors });

      } catch (error) {
        return Response.json(
          { error: "Erreur IA : " + error.message },
          { status: 500, headers: cors }
        );
      }
    }

    const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0d111c">
<title>STEEVY IA</title>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #0d111c;
  color: #f5f5f7;
  font-family: Arial, sans-serif;
}

header {
  padding: 18px;
  border-bottom: 1px solid #292e40;
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo {
  background: #b99a55;
  color: #101522;
  padding: 11px;
  border-radius: 12px;
  font-weight: bold;
}

header h1 {
  font-size: 21px;
  margin: 0;
}

.layout {
  display: flex;
  max-width: 1100px;
  margin: 25px auto;
  padding: 0 15px;
  gap: 20px;
  min-height: 75vh;
}

.sidebar {
  width: 250px;
  flex-shrink: 0;
  background: #141a28;
  border: 1px solid #292e40;
  border-radius: 15px;
  padding: 15px;
}

button {
  cursor: pointer;
  border: 0;
  border-radius: 10px;
  padding: 13px;
  background: #b99a55;
  color: #101522;
  font-weight: bold;
}

button:disabled {
  opacity: .5;
  cursor: not-allowed;
}

.new-chat {
  width: 100%;
  margin-bottom: 18px;
}

.sidebar h3 {
  font-size: 13px;
  color: #aeb4c5;
}

#conversationList {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.conversation-item {
  width: 100%;
  text-align: left;
  background: #20283a;
  color: #f5f5f7;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: normal;
}

.conversation-item.active {
  border: 1px solid #b99a55;
}

.chat-area {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  background: #111827;
  border: 1px solid #292e40;
  border-radius: 15px;
  padding: 20px;
}

.welcome {
  text-align: center;
  padding: 20px 10px;
}

.welcome h2 {
  font-size: 27px;
}

.welcome p {
  color: #aeb4c5;
  line-height: 1.6;
}

#messages {
  flex: 1;
  min-height: 220px;
  text-align: left;
  overflow-y: auto;
  padding: 5px;
}

.message {
  padding: 14px;
  margin: 12px 0;
  background: #20283a;
  border-radius: 12px;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
  line-height: 1.6;
}

.message.user {
  border-left: 3px solid #b99a55;
}

.message.ai {
  border-left: 3px solid #7186b8;
}

.message.error {
  border-left: 3px solid #d66b6b;
}

.chat-form {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

#question {
  flex: 1;
  min-width: 0;
  padding: 15px;
  border-radius: 12px;
  border: 1px solid #343b50;
  background: #171d2c;
  color: white;
  font-size: 16px;
}

footer {
  text-align: center;
  color: #70788c;
  font-size: 12px;
  padding: 20px;
}

@media(max-width:650px) {
  .layout {
    flex-direction: column;
    margin: 12px auto;
  }

  .sidebar {
    width: 100%;
  }

  #conversationList {
    max-height: 130px;
    overflow-y: auto;
  }

  .chat-area {
    min-height: 65vh;
    padding: 12px;
  }

  .chat-form {
    flex-direction: column;
  }

  .chat-form button {
    width: 100%;
  }
}
</style>
</head>

<body>

<header>
  <div class="logo">S</div>
  <h1>STEEVY IA</h1>
</header>

<div class="layout">

  <aside class="sidebar">
    <button class="new-chat" type="button"
      onclick="newConversation()">
      ＋ Nouvelle conversation
    </button>

    <h3>MES CONVERSATIONS</h3>
    <div id="conversationList"></div>
  </aside>

  <main class="chat-area">

    <div class="welcome">
      <h2>Bienvenue sur STEEVY IA</h2>
      <p>Votre assistant intelligent pour apprendre,
      créer, écrire et développer vos idées.</p>
    </div>

    <div id="messages"></div>

    <div class="chat-form">
      <input
        id="question"
        type="text"
        placeholder="Posez votre question..."
        autocomplete="off"
      >

      <button id="send" type="button"
        onclick="sendMessage()">
        Envoyer
      </button>
    </div>

  </main>
</div>

<footer>
  STEEVY IA · Votre intelligence, sans limites.
</footer>

<script>
const STORAGE_KEY = "steevy_conversations";
const ACTIVE_KEY = "steevy_active_conversation";

function getConversations() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveConversations(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function getActiveConversation() {
  const list = getConversations();
  const id = localStorage.getItem(ACTIVE_KEY);
  return list.find(c => c.id === id);
}

function createConversation() {
  const list = getConversations();

  const conversation = {
    id: Date.now().toString() + Math.random().toString(36).slice(2),
    title: "Nouvelle conversation",
    messages: [],
    date: new Date().toISOString()
  };

  list.unshift(conversation);
  saveConversations(list);
  localStorage.setItem(ACTIVE_KEY, conversation.id);

  return conversation;
}

function prepareHistory() {
  let list = getConversations();

  if (list.length === 0) {
    try {
      const old = JSON.parse(
        localStorage.getItem("steevy_history") || "[]"
      );

      if (old.length > 0) {
        list.push({
          id: Date.now().toString(),
          title: "Ancienne conversation",
          messages: old,
          date: new Date().toISOString()
        });

        saveConversations(list);
      }
    } catch {}
  }

  const active = getActiveConversation();

  if (!active) {
    if (list.length === 0) {
      createConversation();
    } else {
      localStorage.setItem(ACTIVE_KEY, list[0].id);
    }
  }
}

function displayMessage(role, content) {
  const area = document.getElementById("messages");
  const div = document.createElement("div");

  div.className = "message";

  if (role === "Vous") div.classList.add("user");
  if (role === "STEEVY IA") div.classList.add("ai");
  if (role === "Erreur") div.classList.add("error");

  div.textContent = role + " : " + content;
  area.appendChild(div);
}


function saveMessage(role, content) {
  const list = getConversations();
  const activeId = localStorage.getItem(ACTIVE_KEY);

  const conversation = list.find(c => c.id === activeId);

  if (!conversation) return;

  if (!Array.isArray(conversation.messages)) {
    conversation.messages = [];
  }

  conversation.messages.push({
    role,
    content,
    date: new Date().toISOString()
  });

  if (
    role === "Vous" &&
    conversation.title === "Nouvelle conversation"
  ) {
    conversation.title = content.slice(0, 35);
  }

  saveConversations(list);
  renderConversationList();
}
{
  const list = getConversations();
  const conversation = getActiveConversation();

  if (!conversation) return;

  conversation.messages.push({
    role,
    content,
    date: new Date().toISOString()
  });

  if (
    role === "Vous" &&
    conversation.title === "Nouvelle conversation"
  ) {
    conversation.title = content.slice(0, 35);
  }

  saveConversations(list);
  renderConversationList();
}

function renderConversationList() {
  const area = document.getElementById("conversationList");
  const list = getConversations();
  const activeId = localStorage.getItem(ACTIVE_KEY);

  area.innerHTML = "";

  list.forEach(conversation => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "conversation-item";

    if (conversation.id === activeId) {
      button.classList.add("active");
    }

    button.textContent = conversation.title;

    button.onclick = () => {
      localStorage.setItem(ACTIVE_KEY, conversation.id);
      loadHistory();
    };

    area.appendChild(button);
  });
}

function loadHistory() {
  prepareHistory();

  const area = document.getElementById("messages");
  area.innerHTML = "";

  const conversation = getActiveConversation();

  if (conversation) {
    conversation.messages.forEach(item => {
      displayMessage(item.role, item.content);
    });
  }

  renderConversationList();
}

function newConversation() {
  createConversation();
  loadHistory();
  document.getElementById("question").focus();
}

async function sendMessage() {
  const input = document.getElementById("question");
  const button = document.getElementById("send");
  const value = input.value.trim();

  if (!value || button.disabled) return;

  displayMessage("Vous", value);
  saveMessage("Vous", value);

  input.value = "";
  button.disabled = true;
  button.textContent = "Réflexion...";

  try {
    const response = await fetch("/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: value
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Erreur du serveur");
    }

    if (!data.answer) {
      throw new Error("Réponse vide du serveur.");
    }

    displayMessage("STEEVY IA", data.answer);
    saveMessage("STEEVY IA", data.answer);

  } catch (error) {
    displayMessage("Erreur", error.message);
  } finally {
    button.disabled = false;
    button.textContent = "Envoyer";
    input.focus();
  }
}

document.getElementById("question").addEventListener(
  "keydown",
  function(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      sendMessage();
    }
  }
);

loadHistory();
</script>

</body>
</html>`;

    return new Response(html, {
      headers: {
        "Content-Type": "text/html;charset=UTF-8",
        "Cache-Control": "no-store"
      }
    });
  }
};
      
