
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
                content: "Tu es STEEVY IA, un assistant intelligent, professionnel et serviable. Tu réponds en français par défaut."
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
          throw new Error("Le modèle n'a retourné aucun texte.");
        }

        return Response.json(
          { answer },
          { headers: cors }
        );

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
<title>STEEVY IA</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#0d111c;color:#f5f5f7;font-family:Arial,sans-serif}
header{padding:22px;border-bottom:1px solid #292e40;display:flex;align-items:center;gap:12px}
.logo{background:#b99a55;color:#101522;padding:10px;border-radius:12px;font-weight:bold}
h1{font-size:21px;margin:0}
main{max-width:750px;margin:55px auto;padding:20px;text-align:center}
h2{font-size:32px}
p{color:#aeb4c5;line-height:1.6}
.chat{margin-top:35px;display:flex;gap:10px}
input{flex:1;min-width:0;padding:16px;border-radius:12px;border:1px solid #343b50;background:#171d2c;color:white;font-size:16px}
button{padding:15px 20px;border:0;border-radius:12px;background:#b99a55;color:#111827;font-weight:bold}
button:disabled{opacity:.5}
#messages{margin-top:25px;text-align:left}
.message{padding:14px;margin:12px 0;background:#171d2c;border-radius:12px;overflow-wrap:anywhere;white-space:pre-wrap}
footer{margin-top:65px;color:#70788c;font-size:12px}
@media(max-width:480px){.chat{flex-direction:column}button{width:100%}}
</style>
</head>
<body>
<header><div class="logo">S</div><h1>STEEVY IA</h1></header>
<main>
<h2>Bienvenue sur STEEVY IA</h2>
<p>Votre assistant intelligent pour apprendre, créer, écrire et développer vos idées.</p>
<button onclick="newConversation()">＋ Nouvelle conversation</button></div>
<div class="chat">
<input id="question" placeholder="Posez votre question...">
<button id="send" onclick="sendMessage()">Envoyer</button>
</div>
<footer>STEEVY IA · Votre intelligence, sans limites.</footer>
</main>
<script>
async function sendMessage(){
 const input=document.getElementById('question');
 const button=document.getElementById('send');
 const value=input.value.trim();
 if(!value)return;

 const messages=document.getElementById('messages');

 function add(text){
  const item=document.createElement('div');
  item.className='message';
  item.textContent=text;
  messages.appendChild(item);
 }

 add('Vous : '+value);
 input.value='';
 button.disabled=true;
 button.textContent='Réflexion...';

 try{
  const response=await fetch('/',{
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({message:value})
  });

  const data=await response.json();

  if(!response.ok){
   throw new Error(data.error || 'Erreur du serveur');
  }

  add('STEEVY IA : '+data.answer);

 }catch(error){
  add('STEEVY IA : '+error.message);
 }

 button.disabled=false;
 button.textContent='Envoyer';
}

document.getElementById('question').addEventListener('keydown',function(e){
 if(e.key==='Enter')
function saveHistory(role, content) {
  const history = JSON.parse(
    localStorage.getItem('steevy_history') || '[]'
  );

  history.push({
    role,
    content,
    date: new Date().toISOString()
  });

  localStorage.setItem(
    'steevy_history',
    JSON.stringify(history)
  );
}

function loadHistory() {
  const history = JSON.parse(
    localStorage.getItem('steevy_history') || '[]'
  );

  const messages = document.getElementById('messages');

  history.forEach(item => {
    const div = document.createElement('div');
    div.className = 'message';
    div.textContent = item.role + ' : ' + item.content;
    messages.appendChild(div);
  });
}

async function sendMessage() {
  const input = document.getElementById('question');
  const button = document.getElementById('send');
  const value = input.value.trim();

  if (!value) return;

  const messages = document.getElementById('messages');

  function add(text) {
    const div = document.createElement('div');
    div.className = 'message';
    div.textContent = text;
    messages.appendChild(div);
  }

  add('Vous : ' + value);
  saveHistory('Vous', value);

  input.value = '';
  button.disabled = true;
  button.textContent = 'Réflexion...';

  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: value })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Erreur du serveur');
    }

    add('STEEVY IA : ' + data.answer);
    saveHistory('STEEVY IA', data.answer);

  } catch (error) {
    add('Erreur : ' + error.message);
  }

  button.disabled = false;
  button.textContent = 'Envoyer';
}

loadHistory();

document.getElementById('question').addEventListener(
  'keydown',
  function(e) {
    if (e.key === 'Enter') sendMessage();
  }
);

</script>
</body>
</html>`;

    return new Response(html, {
      headers: {
        "Content-Type": "text/html;charset=UTF-8"
      }
    });
  }
};
  
