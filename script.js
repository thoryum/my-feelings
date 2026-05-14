let unlockedTabs = [];
let clicks = 0;

/* ENTRAR */
function enterSite() {
  document.getElementById('intro').style.display = 'none';
document
  .getElementById("ui-container")
  .style.opacity = "1";
document.querySelector("nav").style.opacity = "1";

document.querySelector("nav").style.pointerEvents = "auto";
document
  .getElementById("ui-container")
  .style.pointerEvents = "auto";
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
}

/* CONQUISTAS */
function unlock(name) {
  pixelExplosion();

  if (!unlockedTabs.includes(name)) {
    unlockedTabs.push(name);
    document.getElementById('achList').innerText =
      unlockedTabs.join(' | ');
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

function type() {
  const el = document.getElementById("type");
  if (!el) return;

  if (i < text.length) {
    el.innerHTML += text[i];
    i++;
    setTimeout(type, 60);
  }
}
type();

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
function clicou(img){

  if(!img.classList.contains("clicked")){

    img.classList.add("clicked");

    clicks++;

  }

  if(clicks === 3){

    const surpresa =
      document.getElementById("surpresa");

    setTimeout(()=>{

      surpresa.classList.add("show");

    }, 1000);

  }

}
function resetSite(){

  unlockedTabs = [];

  clicks = 0;

  document.getElementById("achList")
    .innerText = "Nada ainda :c";

  document
    .querySelectorAll(".foto")
    .forEach(foto=>{

      foto.classList.remove("clicked");

    });

  document
    .getElementById("surpresa")
    .classList.remove("show");

  const secretBtn =
    document.getElementById("secretBtn");

  secretBtn.classList.remove("show");

  secretBtn.style.display = "none";

}