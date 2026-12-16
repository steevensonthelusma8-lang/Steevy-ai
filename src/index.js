
export default {
  async fetch(request) {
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
main{max-width:750px;margin:70px auto;padding:20px;text-align:center}
h2{font-size:32px}
p{color:#aeb4c5;line-height:1.6}
.chat{margin-top:45px;display:flex;gap:10px}
input{flex:1;min-width:0;padding:16px;border-radius:12px;border:1px solid #343b50;background:#171d2c;color:white;font-size:16px}
button{padding:15px 20px;border:0;border-radius:12px;background:#b99a55;color:#111827;font-weight:bold}
#messages{margin-top:25px;text-align:left}
.message{padding:14px;margin:12px 0;background:#171d2c;border-radius:12px;overflow-wrap:anywhere}
footer{margin-top:65px;color:#70788c;font-size:12px}
</style>
</head>
<body>
<header>
<div class="logo">S</div>
<h1>STEEVY IA</h1>
</header>
<main>
<h2>Bienvenue sur STEEVY IA</h2>
<p>Votre assistant intelligent pour apprendre, créer, écrire et développer vos idées.</p>
<div id="messages"></div>
<div class="chat">
<input id="question" placeholder="Posez votre question...">
<button onclick="sendMessage()">Envoyer</button>
</div>
<footer>STEEVY IA · Votre intelligence, sans limites.</footer>
</main>
<script>
function sendMessage(){
 const input=document.getElementById('question');
 const value=input.value.trim();
 if(!value)return;
 const messages=document.getElementById('messages');
 const item=document.createElement('div');
 item.className='message';
 item.textContent='Vous : '+value;
 messages.appendChild(item);
 const reply=document.createElement('div');
 reply.className='message';
 reply.textContent="STEEVY IA : Le moteur d'intelligence artificielle sera bientôt connecté.";
 messages.appendChild(reply);
 input.value='';
}
</script>
</body>
</html>`;
    return new Response(html, {
      headers: { "Content-Type": "text/html;charset=UTF-8" }
    });
  }
};
