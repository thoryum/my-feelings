let unlockedTabs = [];
let clicks = 0;
let photoMessageTimer;
let selectedMode = "pc";

const photoClickMessages = [
  "toda vez que eu olho nos teus olhos,",
  "eu encontro esse brilho puro que nunca se perdeu,",
  "e entendo que a Deise de hoje ainda guarda essa menina linda."
];

const achievementNames = {
  photos:"Fotos",
  letter:"Carta",
  memories:"Mini Game"
};

function setExperienceMode(mode){

  selectedMode =
    mode === "mobile" ? "mobile" : "pc";

  document.body.classList.toggle("mobile-mode", selectedMode === "mobile");

  document
    .querySelectorAll(".mode-btn")
    .forEach(button=>{

      button.classList.toggle(
        "active",
        button.innerText.toLowerCase() === selectedMode
      );

    });

  try{

    localStorage.setItem("loveSiteMode", selectedMode);

  }catch(error){

    console.log("modo salvo apenas nesta sessao");

  }

}

try{

  setExperienceMode(localStorage.getItem("loveSiteMode") || "pc");

}catch(error){

  setExperienceMode("pc");

}

/* ENTRAR */
function enterSite() {
  const intro =
    document.getElementById("intro");

  const portal =
    document.getElementById("entryPortal");

  const nav =
    document.querySelector("nav");

  const ui =
    document.getElementById("ui-container");

  intro?.classList.add("leave");

  portal?.classList.add("open");

  setTimeout(()=>{

    if(intro){

      intro.style.display = "none";

    }

    document.body.classList.add("system-online");

    if(nav){

      nav.style.opacity = "1";

      nav.style.pointerEvents = "auto";

    }

    if(ui){

      ui.style.opacity = "1";

      ui.style.pointerEvents = "auto";

    }

  }, 950);

  setTimeout(()=>{

    portal?.classList.remove("open");

    portal?.classList.add("closed");

    startTypewriter();

  }, 2400);

  const music = document.getElementById("bgMusic");
  if (music) {
    music.play().catch(() => {
      console.log("autoplay bloqueado pelo navegador");
    });
  }
}

/* TROCAR ABA */
function tab(id) {
  document.querySelectorAll("section").forEach(section => {
    section.classList.remove("active");
  });

  const target = document.getElementById(id);
  if (target) {
    target.classList.add("active");
  }

  if (id === "letter") {
    writeLetter();
  }

  const surpresa =
    document.getElementById("surpresa");

  if (surpresa) {
    surpresa.classList.toggle("show", id === "photos" && clicks === 3);
  }

  if (id === "memories") {
    drawPong();
  }

  if (id === "secret") {
    startSecretScene();
  }
}

/* CONQUISTAS */
function unlock(name) {
  pixelExplosion();

  if (!unlockedTabs.includes(name)) {
    unlockedTabs.push(name);
    document.getElementById('achList').innerText =
      unlockedTabs
        .map(tabName => achievementNames[tabName] || tabName)
        .join(' | ');
  }

  if (unlockedTabs.length === 3) {
    const btn = document.getElementById('secretBtn');
    if (!btn) return;

    btn.style.display = 'block';

    setTimeout(() => {
      btn.classList.add('show');
    }, 100);
  }
}

/* TYPEWRITER */
const text = "Seja bem vinda ao nosso sistema de memórias...";
let i = 0;
let typeTimer;

function type() {
  const el = document.getElementById("type");
  if (!el) return;

  if (i < text.length) {
    el.innerHTML += text[i];
    i++;
    typeTimer = setTimeout(type, 60);
  }
}

function startTypewriter(){

  const el =
    document.getElementById("type");

  clearTimeout(typeTimer);

  if(el){

    el.innerHTML = "";

  }

  i = 0;

  type();

}

/* PARTICULAS */
const c = document.getElementById("bg");
const ctx = c?.getContext("2d");

if (c && ctx) {
  c.width = window.innerWidth;
  c.height = window.innerHeight;

  let particles = [];

  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      r: Math.random() * 2
    });
  }

  function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#b300ff";

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      p.y += 0.3;
      if (p.y > c.height) p.y = 0;
    });

    requestAnimationFrame(draw);
  }

  draw();
}

/* PIXEL EXPLOSION */
function pixelExplosion() {
  const achievement = document.querySelector(".achievements");
  if (!achievement) return;

  const rect = achievement.getBoundingClientRect();

  for (let i = 0; i < 35; i++) {
    const pixel = document.createElement("div");
    pixel.classList.add("pixel");

    pixel.style.left = rect.left + rect.width / 2 + "px";
    pixel.style.top = rect.top + rect.height / 2 + "px";

    const x = (Math.random() - 0.5) * 250 + "px";
    const y = (Math.random() - 0.5) * 250 + "px";

    pixel.style.setProperty("--x", x);
    pixel.style.setProperty("--y", y);

    document.body.appendChild(pixel);

    setTimeout(() => pixel.remove(), 800);
  }
}

/* CARTA */
const letterMessage = `oi bae, venho com essa demonstração um tanto quanto diferente pra te mostrar um pouco do meu jeito, quero te agradecer primeiramente por tudo que você tem me proporcionado, eu fico perplexo que você consegue realmente tocar a minha alma de uma maneira que nada nem niguém jamais conseguiu tocar, eu gosto muito da tua forma de ser uma ótima mulher mesmo depois de tudo que você passou, eu admiro muito a tua força e a tua coragem, e eu quero que saiba que eu to aqui pra ser o teu porto seguro em qualquer situação que seja, eu quero construir um vínculo lindo, puro e perfeito contigo meu amor, eu realmente sinto que você seja a minha outra metade que eu tanto procurei, gosto de pensar em você e no futuro lindo que eu quero ter com você hehe, amor eu tenho muito orgulho da mulher que você é sabia, mas também não posso deixar de reparar na tua beleza que é de outro mundo rs, eu fico hipnotizado quando olho nos teus olhos, e quando escuto o teu sorrisinho lindo e fofo, meu coração só falta pular pra fora, amor eu queria te dizer que eu gosto muito mesmo de você, e que eu quero cuidar de você pro resto da minha vida, obrigado por ser essa pessoa tão especial pra mim amor, beijinhos rs`;

let letterIndex = 0;

function writeLetter() {
  const target = document.getElementById("letterText");
  if (!target) return;

  target.innerHTML = "";
  letterIndex = 0;

  function typing() {
    if (letterIndex < letterMessage.length) {
      target.innerHTML += letterMessage.charAt(letterIndex);
      letterIndex++;
      setTimeout(typing, 45);
    }
  }

  typing();
}

/* CLIQUE FOTOS + SURPRESA */
function clicou(card){

  if(!card.classList.contains("clicked")){

    card.classList.add("clicked");

    clicks++;

  }

  showPhotoMessage(clicks);

  if(clicks === 3){

    const surpresa =
      document.getElementById("surpresa");

    const photos =
      document.getElementById("photos");

    setTimeout(()=>{

      photos.classList.add("final-reveal");

      const message =
        document.getElementById("photoMessage");

      if(message){

        message.classList.remove("show");

      }

    }, 1600);

    setTimeout(()=>{

      if(document.getElementById("photos")?.classList.contains("active")){

        surpresa.classList.add("show");

      }

    }, 2200);

  }

}

function showPhotoMessage(index){

  const message =
    document.getElementById("photoMessage");

  if(!message) return;

  const safeIndex =
    Math.min(index - 1, photoClickMessages.length - 1);

  message.innerText =
    photoClickMessages[safeIndex];

  message.classList.add("show");

  clearTimeout(photoMessageTimer);

  photoMessageTimer =
    setTimeout(()=>{

      message.classList.remove("show");

    }, 2800);

}

/* MINI GAME MEMORIAS */
const pong = {
  running:false,
  finished:false,
  score:0,
  target:5,
  ball:{ x:260, y:160, size:12, vx:3, vy:3 },
  paddle:{ x:210, y:292, w:100, h:12 },
  ai:{ x:210, y:16, w:100, h:10 }
};

function startPong(){

  if(pong.running) return;

  const game =
    document.querySelector(".pong-game");

  if(game){

    game.classList.remove("completed");

  }

  const reward =
    document.getElementById("memoryReward");

  if(reward){

    reward.classList.remove("show");

  }

  pong.running = true;

  pong.finished = false;

  pong.score = 0;

  resetPongBall(1);

  updatePongScore();

  requestAnimationFrame(pongLoop);

}

function resetPongBall(direction){

  const canvas =
    document.getElementById("pongCanvas");

  if(!canvas) return;

  pong.ball.x = canvas.width / 2;

  pong.ball.y = canvas.height / 2;

  pong.ball.vx = 2.7 * (Math.random() > 0.5 ? 1 : -1);

  pong.ball.vy = 3 * direction;

}

function drawPong(){

  const canvas =
    document.getElementById("pongCanvas");

  const ctx =
    canvas?.getContext("2d");

  if(!canvas || !ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(8, 1, 14, 0.88)";

  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(255,255,255,0.12)";

  ctx.setLineDash([10, 12]);

  ctx.beginPath();

  ctx.moveTo(0, canvas.height / 2);

  ctx.lineTo(canvas.width, canvas.height / 2);

  ctx.stroke();

  ctx.setLineDash([]);

  ctx.fillStyle = "#ffd6ff";

  ctx.fillRect(pong.paddle.x, pong.paddle.y, pong.paddle.w, pong.paddle.h);

  ctx.fillStyle = "#c77dff";

  ctx.fillRect(pong.ai.x, pong.ai.y, pong.ai.w, pong.ai.h);

  ctx.beginPath();

  ctx.arc(pong.ball.x, pong.ball.y, pong.ball.size, 0, Math.PI * 2);

  ctx.fillStyle = "#ffffff";

  ctx.shadowColor = "#b300ff";

  ctx.shadowBlur = 16;

  ctx.fill();

  ctx.shadowBlur = 0;

  if(!pong.running && !pong.finished){

    ctx.fillStyle = "rgba(255,255,255,0.68)";

    ctx.font = "18px Arial";

    ctx.textAlign = "center";

    ctx.fillText("clique em Jogar e rebata 5 vezes", canvas.width / 2, canvas.height / 2 + 6);

  }

}

function pongLoop(){

  if(!pong.running) return;

  const canvas =
    document.getElementById("pongCanvas");

  if(!canvas) return;

  pong.ball.x += pong.ball.vx;

  pong.ball.y += pong.ball.vy;

  if(pong.ball.x <= pong.ball.size || pong.ball.x >= canvas.width - pong.ball.size){

    pong.ball.vx *= -1;

  }

  pong.ai.x += (pong.ball.x - (pong.ai.x + pong.ai.w / 2)) * 0.05;

  pong.ai.x = Math.max(0, Math.min(canvas.width - pong.ai.w, pong.ai.x));

  if(hitPaddle(pong.ai)){

    pong.ball.vy = Math.abs(pong.ball.vy);

  }

  if(hitPaddle(pong.paddle)){

    pong.ball.vy = -Math.abs(pong.ball.vy) - 0.15;

    pong.score++;

    updatePongScore();

    if(pong.score >= pong.target){

      finishPong();

      return;

    }

  }

  if(pong.ball.y > canvas.height + 30){

    resetPongBall(-1);

  }

  if(pong.ball.y < -30){

    resetPongBall(1);

  }

  drawPong();

  requestAnimationFrame(pongLoop);

}

function hitPaddle(paddle){

  return (
    pong.ball.x + pong.ball.size >= paddle.x &&
    pong.ball.x - pong.ball.size <= paddle.x + paddle.w &&
    pong.ball.y + pong.ball.size >= paddle.y &&
    pong.ball.y - pong.ball.size <= paddle.y + paddle.h
  );

}

function updatePongScore(){

  const score =
    document.getElementById("pongScore");

  if(score){

    score.innerText = `${pong.score} / ${pong.target}`;

  }

}

function finishPong(){

  pong.running = false;

  pong.finished = true;

  drawPong();

  explodePongGame();

  const reward =
    document.getElementById("memoryReward");

  if(reward){

    setTimeout(()=>{

      document
        .querySelector(".pong-game")
        ?.classList.add("completed");

      reward.classList.add("show");

    }, 900);

  }

}

function explodePongGame(){

  const canvas =
    document.getElementById("pongCanvas");

  if(!canvas) return;

  const rect =
    canvas.getBoundingClientRect();

  for(let i = 0; i < 90; i++){

    const pixel =
      document.createElement("div");

    pixel.classList.add("pong-pixel");

    pixel.style.left =
      rect.left + Math.random() * rect.width + "px";

    pixel.style.top =
      rect.top + Math.random() * rect.height + "px";

    pixel.style.setProperty("--x", (Math.random() - 0.5) * 520 + "px");

    pixel.style.setProperty("--y", (Math.random() - 0.5) * 360 + "px");

    pixel.style.animationDelay =
      Math.random() * 0.22 + "s";

    document.body.appendChild(pixel);

    setTimeout(()=>pixel.remove(), 1300);

  }

}

const pongCanvas =
  document.getElementById("pongCanvas");

if(pongCanvas){

  const movePaddle = event => {

    const rect =
      pongCanvas.getBoundingClientRect();

    const clientX =
      event.touches ? event.touches[0].clientX : event.clientX;

    const scale =
      pongCanvas.width / rect.width;

    pong.paddle.x =
      (clientX - rect.left) * scale - pong.paddle.w / 2;

    pong.paddle.x =
      Math.max(0, Math.min(pongCanvas.width - pong.paddle.w, pong.paddle.x));

    if(!pong.running){

      drawPong();

    }

  };

  pongCanvas.addEventListener("mousemove", movePaddle);

  pongCanvas.addEventListener("touchmove", event => {

    event.preventDefault();

    movePaddle(event);

  }, { passive:false });

  drawPong();

}

/* SISTEMA SECRETO */
let secretSceneTimer;
let portalSpinCount = 0;

function startSecretScene(){

  const secret =
    document.getElementById("secret");

  const letters =
    document.getElementById("secretLetters");

  if(!secret || !letters) return;

  clearTimeout(secretSceneTimer);

  secret.classList.remove("portal-open");

  letters.classList.remove("vacuum");

  letters.innerHTML = "";

  const message =
    ["SISTEMA", "SECRETO", "DESBLOQUEADO"];

  message.forEach((word, index)=>{

    const span =
      document.createElement("span");

    span.innerText =
      word;

    span.style.setProperty("--delay", `${index * 0.28}s`);

    span.style.setProperty("--pull-x", `${(Math.random() - 0.5) * 260}px`);

    span.style.setProperty("--pull-y", `${(Math.random() - 0.5) * 190}px`);

    letters.appendChild(span);

  });

  secretSceneTimer =
    setTimeout(()=>{

      letters.classList.add("vacuum");

      setTimeout(()=>{

        secret.classList.add("portal-open");

      }, 900);

    }, 2300);

}

function spinPortalPhoto(){

  const image =
    document.getElementById("portalImage");

  if(!image) return;

  portalSpinCount++;

  image.style.setProperty("--portal-spin", `${portalSpinCount * 360}deg`);

  image.classList.remove("spin");

  void image.offsetWidth;

  image.classList.add("spin");

}

function resetSite(){

  unlockedTabs = [];

  clicks = 0;

  document.getElementById("achList")
    .innerText = "Nada ainda :c";

  document
    .querySelectorAll(".foto-card")
    .forEach(card=>{

      card.classList.remove("clicked");

    });

  const photoMessage =
    document.getElementById("photoMessage");

  if(photoMessage){

    photoMessage.classList.remove("show");

    photoMessage.innerText = "";

  }

  document
    .getElementById("surpresa")
    .classList.remove("show");

  document
    .getElementById("photos")
    .classList.remove("final-reveal");

  const secretBtn =
    document.getElementById("secretBtn");

  secretBtn.classList.remove("show");

  secretBtn.style.display = "none";

}
