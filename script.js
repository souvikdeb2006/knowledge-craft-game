/* THE MYSTERY BOX — Created & Designed by Souvik Debnath */
(() => {
"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const LS = k => { try { return JSON.parse(localStorage.getItem("mb_" + k)); } catch (e) { return null; } };
const SV = (k, v) => { try { localStorage.setItem("mb_" + k, JSON.stringify(v)); } catch (e) {} };

/* ---------- Question bank: [difficulty 0-3, question, correct, [wrong...], explanation] ---------- */
const CATS = [
{id:"gk",n:"General Knowledge",e:"🧠",q:[
[0,"How many continents are there on Earth?","7",["5","6","8"],"Africa, Antarctica, Asia, Australia, Europe, North America and South America."],
[0,"Which animal is the largest on land?","African elephant",["Rhinoceros","Giraffe","Hippopotamus"],"African elephants are the heaviest land animals."],
[0,"True or false: A leap year has 366 days.","True",["False"],"The extra day is February 29."],
[1,"How many colours are in a rainbow?","7",["5","6","9"],"Red, orange, yellow, green, blue, indigo and violet."],
[1,"What is the national flower of Bangladesh?","Water lily (Shapla)",["Rose","Lotus","Marigold"],"The Shapla grows in ponds and rivers across Bangladesh."],
[1,"What is the hardest natural substance?","Diamond",["Gold","Quartz","Steel"],"Diamond scores 10 on the Mohs hardness scale."],
[2,"How many players does one football team have on the pitch?","11",["10","9","12"],"Eleven, including the goalkeeper."],
[2,"Which language has the most native speakers?","Mandarin Chinese",["English","Spanish","Hindi"],"Over 900 million people speak Mandarin as a first language."],
[3,"How many strings does a standard violin have?","4",["5","6","3"],"Tuned to G, D, A and E."],
[3,"True or false: Honey can last for thousands of years without spoiling.","True",["False"],"Low water and high acidity stop microbes from growing."]]},
{id:"sci",n:"Science & Space",e:"🚀",q:[
[0,"Which planet is closest to the Sun?","Mercury",["Venus","Mars","Earth"],"Mercury orbits closest, at about 58 million km."],
[0,"Which gas do plants absorb for photosynthesis?","Carbon dioxide",["Oxygen","Nitrogen","Helium"],"Plants turn CO2 and water into sugar and oxygen."],
[0,"True or false: The Sun is a star.","True",["False"],"It is the star at the centre of our solar system."],
[1,"What is the chemical formula of water?","H2O",["HO2","H2O2","OH"],"Two hydrogen atoms and one oxygen atom."],
[1,"Which planet is famous for its bright rings?","Saturn",["Mars","Mercury","Earth"],"Saturn's rings are made of ice and rock."],
[1,"How many bones does an adult human have?","206",["306","106","150"],"Babies are born with around 300 that fuse over time."],
[2,"What force keeps planets orbiting the Sun?","Gravity",["Magnetism","Friction","Sound"],"The Sun's gravity pulls on every planet."],
[2,"About how long does sunlight take to reach Earth?","8 minutes",["8 seconds","8 hours","1 minute"],"Light travels at about 300,000 km per second."],
[3,"Which gas is most abundant in Earth's atmosphere?","Nitrogen",["Oxygen","Carbon dioxide","Argon"],"Nitrogen makes up about 78 percent."],
[3,"A light-year measures what?","Distance",["Time","Speed","Brightness"],"It is how far light travels in one year."]]},
{id:"tech",n:"Technology & AI",e:"🤖",q:[
[0,"What does CPU stand for?","Central Processing Unit",["Computer Personal Unit","Central Program Utility","Core Power Unit"],"The CPU runs a computer's instructions."],
[0,"True or false: AI stands for Artificial Intelligence.","True",["False"],"AI means machines doing tasks that normally need human thinking."],
[1,"Which language makes web pages interactive?","JavaScript",["HTML","CSS","SQL"],"JavaScript runs inside the browser."],
[1,"What does HTML describe?","The structure of a web page",["Database queries","Server hardware","Image editing"],"HTML marks up headings, paragraphs, links and more."],
[1,"What does Wi-Fi let devices do?","Connect wirelessly to a network",["Charge faster","Store more data","Print photos only"],"It sends data over radio waves."],
[2,"What does RAM provide?","Fast temporary working memory",["Permanent storage","Internet access","Cooling"],"RAM is cleared when the device powers off."],
[2,"What is machine learning?","Algorithms that learn patterns from data",["Robots made of metal","Typing code by hand only","A type of battery"],"Models improve by studying examples."],
[2,"Which digits does binary use?","0 and 1",["1 and 2","0 to 9","A and B"],"Computers store everything as bits."],
[3,"What does URL stand for?","Uniform Resource Locator",["Universal Reference Link","Unified Route Loader","User Resource Line"],"It is the address of a web resource."],
[3,"True or false: HTTPS encrypts data between your browser and a website.","True",["False"],"The S stands for secure."]]},
{id:"math",n:"Mathematics & Logic",e:"🧮",q:[
[0,"What is 12 × 8?","96",["88","98","108"],"12 × 8 = 96."],
[0,"What comes next: 2, 4, 6, 8, ?","10",["9","12","11"],"Add 2 each time."],
[1,"What is 15% of 200?","30",["15","25","35"],"10% is 20 and 5% is 10, so 30."],
[1,"What is the square root of 144?","12",["14","11","16"],"12 × 12 = 144."],
[1,"True or false: 0 is an even number.","True",["False"],"Zero divides evenly by 2."],
[2,"What comes next: 1, 1, 2, 3, 5, 8, ?","13",["11","12","14"],"Fibonacci: add the previous two numbers."],
[2,"The angles of a triangle add up to?","180°",["90°","360°","270°"],"Always 180 degrees on a flat surface."],
[2,"Solve: 3x + 5 = 20","x = 5",["x = 4","x = 6","x = 15"],"3x = 15, so x = 5."],
[3,"How many prime numbers are between 1 and 20?","8",["7","9","10"],"2, 3, 5, 7, 11, 13, 17 and 19."],
[3,"What comes next: 3, 9, 27, 81, ?","243",["162","216","324"],"Multiply by 3 each time."]]},
{id:"eng",n:"English Vocabulary",e:"📖",q:[
[0,"Which word means the same as 'happy'?","Joyful",["Gloomy","Angry","Sleepy"],"Joyful means full of happiness."],
[0,"What is the opposite of 'ancient'?","Modern",["Old","Historic","Antique"],"Ancient means very old; modern means new."],
[1,"What does 'benevolent' mean?","Kind and well-meaning",["Angry","Lazy","Secretive"],"From Latin 'bene', meaning well."],
[1,"Which spelling is correct?","Necessary",["Neccessary","Necesary","Neccesary"],"One C, two S's."],
[1,"What does 'ephemeral' mean?","Lasting a very short time",["Eternal","Enormous","Hidden"],"Like a soap bubble or a sunset."],
[2,"What does 'meticulous' mean?","Very careful about details",["Careless","Loud","Fast"],"A meticulous person checks everything."],
[2,"What is the antonym of 'scarce'?","Abundant",["Rare","Limited","Tiny"],"Scarce means hard to find; abundant means plentiful."],
[2,"True or false: 'Their' and 'there' mean the same thing.","False",["True"],"'Their' shows ownership; 'there' points to a place."],
[3,"What does 'ubiquitous' mean?","Found everywhere",["Extremely rare","Very noisy","Easily broken"],"Smartphones are ubiquitous today."],
[3,"What does 'serendipity' mean?","A happy accident",["A sad event","A careful plan","A long journey"],"Finding something wonderful by chance."]]},
{id:"geo",n:"Geography & World",e:"🌍",q:[
[0,"What is the capital of Bangladesh?","Dhaka",["Chattogram","Sylhet","Khulna"],"Dhaka is also the largest city."],
[0,"Which is the largest ocean?","Pacific",["Atlantic","Indian","Arctic"],"It covers about a third of Earth's surface."],
[1,"Which river flows through Cairo?","Nile",["Amazon","Danube","Ganges"],"The Nile runs north through Egypt to the Mediterranean."],
[1,"What is the capital of Japan?","Tokyo",["Kyoto","Osaka","Seoul"],"Tokyo has been the capital since 1868."],
[1,"Which is the largest hot desert?","Sahara",["Gobi","Kalahari","Thar"],"The Sahara spans much of North Africa."],
[2,"Mount Everest lies on the border of Nepal and which region?","China (Tibet)",["India","Bhutan","Pakistan"],"The summit sits on the Nepal–China border."],
[2,"What is the capital of Australia?","Canberra",["Sydney","Melbourne","Perth"],"Canberra was purpose-built as the capital."],
[2,"True or false: Brazil's official language is Portuguese.","True",["False"],"Brazil was colonised by Portugal."],
[3,"Which strait separates Spain from Morocco?","Strait of Gibraltar",["Bosphorus","Malacca Strait","Strait of Hormuz"],"It links the Atlantic and the Mediterranean."],
[3,"Which is the smallest country by area?","Vatican City",["Monaco","San Marino","Malta"],"About 0.44 square kilometres."]]},
{id:"hist",n:"History & Civilization",e:"🏛",q:[
[0,"Who was the first human to walk on the Moon?","Neil Armstrong",["Buzz Aldrin","Yuri Gagarin","Michael Collins"],"Apollo 11, 1969."],
[0,"True or false: The pyramids of Giza are in Egypt.","True",["False"],"They were built over 4,000 years ago."],
[1,"In which year did Bangladesh gain independence?","1971",["1947","1952","1975"],"Victory came on 16 December 1971."],
[1,"Which civilization built Machu Picchu?","Inca",["Maya","Aztec","Roman"],"Built in the Andes in the 15th century."],
[1,"Who painted the Mona Lisa?","Leonardo da Vinci",["Michelangelo","Raphael","Van Gogh"],"Painted in the early 1500s."],
[2,"The Language Movement that inspired International Mother Language Day happened in which year?","1952",["1948","1956","1971"],"Remembered every 21 February."],
[2,"The Great Wall was built mainly to defend which land?","China",["Japan","India","Persia"],"Built and rebuilt by many dynasties."],
[2,"The ancient Olympic Games began in which country?","Greece",["Rome","Egypt","Persia"],"They were held at Olympia."],
[3,"World War II ended in which year?","1945",["1939","1943","1950"],"Europe in May, Asia in September 1945."],
[3,"The Renaissance began in which country?","Italy",["France","England","Spain"],"It started in Florence in the 14th century."]]},
{id:"riddle",n:"Riddles & Brain Teasers",e:"🧩",q:[
[0,"What has hands but cannot clap?","A clock",["A tree","A glove","A statue"],"Clocks have hour and minute hands."],
[0,"What gets wetter the more it dries?","A towel",["Rain","A sponge","Ice"],"Drying something makes the towel wetter."],
[1,"I have keys but no locks and space but no room. What am I?","A keyboard",["A piano","A house","A map"],"Keys, a space bar, but nowhere to enter."],
[1,"What can you catch but not throw?","A cold",["A ball","A fish","A beam"],"You catch a cold."],
[1,"The more you take, the more you leave behind. What are they?","Footsteps",["Memories","Money","Breath"],"Each step you take leaves another print."],
[2,"What has one eye but cannot see?","A needle",["A storm","A potato","A camera"],"The eye of a needle holds the thread."],
[2,"What comes once in a minute, twice in a moment, but never in a thousand years?","The letter M",["Time","A second","Zero"],"Count the M's in each word."],
[2,"I speak without a mouth and hear without ears. What am I?","An echo",["A ghost","A phone","The wind"],"Sound bounces back to you."],
[3,"What goes up but never comes down?","Your age",["A balloon","Smoke","A rocket"],"Age only increases."],
[3,"Forward I am heavy, backward I am not. What am I?","The word 'ton'",["A stone","A boat","A scale"],"Spell 'ton' backward: 'not'."]]},
{id:"visual",n:"Visual Puzzle",e:"🔷",q:[
[0,"Which shape comes next?\n▲ ● ▲ ● ▲ ?","●",["▲","■","★"],"The pattern alternates."],
[0,"Which colour comes next?\n🔴 🔵 🔴 🔵 🔴 ?","🔵",["🔴","🟢","🟡"],"Red and blue alternate."],
[1,"Which shape comes next?\n■ ■ ● ■ ■ ● ■ ■ ?","●",["■","▲","★"],"A circle after every two squares."],
[1,"Which shape has exactly 3 sides?","▲",["■","●","⬠"],"A triangle has three sides."],
[1,"How many sides does a hexagon have?","6",["5","7","8"],"Hex means six."],
[2,"How many ▲ come next?\n▲  ▲▲  ▲▲▲  ▲▲▲▲  ?","5",["6","4","8"],"One more each time."],
[2,"Which moon phase comes next?\n🌑 🌒 🌓 🌔 ?","🌕",["🌑","🌖","🌘"],"The Moon grows to full."],
[2,"How many faces does a cube have?","6",["4","8","12"],"Top, bottom and four sides."],
[3,"Which letter comes next?\nA B D G ?","K",["J","L","H"],"Jumps of +1, +2, +3, +4."],
[3,"Which symbol comes next?\n◐ ◑ ◒ ◓ ?","◐",["◑","●","○"],"The half-circle cycles every four."]]},
{id:"myst",n:"Mystery Challenge",e:"🔮",q:[
[0,"What is the smallest prime number?","2",["0","1","3"],"2 is the only even prime."],
[0,"True or false: A spider is an insect.","False",["True"],"Spiders are arachnids with eight legs."],
[1,"Which organ pumps blood around the body?","Heart",["Liver","Lungs","Kidney"],"The heart beats about 100,000 times a day."],
[1,"Which metal is liquid at room temperature?","Mercury",["Iron","Lead","Copper"],"Mercury melts at about -39 °C."],
[1,"How many days are in a non-leap year?","365",["364","360","366"],"February has 28 days."],
[2,"Which instrument has 88 keys?","Piano",["Organ","Accordion","Harp"],"52 white keys and 36 black keys."],
[2,"Which is the largest planet in our solar system?","Jupiter",["Saturn","Neptune","Earth"],"Over 1,300 Earths could fit inside it."],
[2,"True or false: The cheetah is the fastest land animal.","True",["False"],"Up to about 100 km/h in short sprints."],
[3,"Who wrote 'Gitanjali'?","Rabindranath Tagore",["Kazi Nazrul Islam","Bankim Chandra","Jibanananda Das"],"Tagore won the 1913 Nobel Prize in Literature."],
[3,"What is the capital of Canada?","Ottawa",["Toronto","Vancouver","Montreal"],"Ottawa sits on the Ontario–Quebec border."]]}
];
const ALL = CATS.flatMap(c => c.q.map(r => ({c: c.id, d: r[0], q: r[1], a: r[2], w: r[3], x: r[4] || ""})));
const DIFF = ["Easy", "Medium", "Hard", "Expert"], SECS = [30, 25, 20, 15], MULT = [1, 1.5, 2, 3];
const REWARDS = [
 ["🏆","Golden Trophy","You earned the Golden Trophy. Champions are built one question at a time."],
 ["💎","Starlight Diamond","Your curiosity shines brighter than any diamond."],
 ["🚀","Comet Rocket","Aim for the stars. You just proved you can reach them."],
 ["🦉","Wise Owl","Wisdom is knowing there is always more to learn."],
 ["🌌","Galaxy Orb","A tiny galaxy, handed to you for solving the mystery."],
 ["👑","Crown of Logic","Long may your reasoning reign."],
 ["🔮","Crystal of Secrets","The box whispers: you are smarter than you think."],
 ["🎁","Surprise Gift","The best gifts are the ones you work for. Well played!"],
 ["🐉","Dragon Egg","Handle with care. Something legendary might hatch."],
 ["🌟","Wishing Star","Make a wish. You have earned it."],
 ["🧭","Explorer's Compass","Curiosity always points the way forward."],
 ["💌","Secret Letter","Created with love by Souvik: keep learning, keep smiling."]];
const BADGES = {
 first:["🔓","First Lock","Break your first lock"],perfect:["💯","Flawless","Score 5/5 in a level"],
 s5:["🔥","On Fire","Reach a 5-answer streak"],s10:["⚡","Unstoppable","Reach a 10-answer streak"],
 opener:["🎁","Box Opener","Open the Mystery Box"],expert:["🧠","Expert Mind","Open the box on Expert"],
 daily:["☀","Daily Detective","Beat the daily mystery"],coll:["🗂","Collector","Collect 5 different treasures"]};
const SKINS = {royal:["Royal Purple",0],neon:["Neon Ice",1],gold:["Solar Gold",2],crimson:["Crimson Night",4],aurora:["Aurora",6]};

/* ---------- State ---------- */
const P = Object.assign({best:0,boxes:0,levels:0,maxStreak:0,badges:[],items:[],skin:"royal",daily:"",
  set:{music:false,sfx:true,untimed:false,motion:true,big:false,hc:false}}, LS("p") || {});
P.set = Object.assign({music:false,sfx:true,untimed:false,motion:true,big:false,hc:false}, P.set);
const save = () => SV("p", P);
let S = {};

/* ---------- Utilities ---------- */
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const shuf = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => new Date().toISOString().slice(0, 10);
let tt;
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2600); };
const esc = s => String(s).replace(/[&<>]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));

/* ---------- Audio (synthesised, no files needed) ---------- */
let AC, mg, musicTimer, pad = false;
const ac = () => { if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); mg = AC.createGain(); mg.gain.value = 0; mg.connect(AC.destination); } if (AC.state === "suspended") AC.resume(); return AC; };
function tone(f, d = .25, type = "sine", v = .12, delay = 0, dest) {
  const a = ac(), o = a.createOscillator(), g = a.createGain(), t = a.currentTime + delay;
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g); g.connect(dest || a.destination); o.start(t); o.stop(t + d + .05);
}
function sfx(k) {
  if (!P.set.sfx) return;
  const m = {ok:[[523,.15],[659,.15,.1],[784,.3,.2]], no:[[220,.25,0,"sawtooth"],[165,.35,.15,"sawtooth"]], click:[[440,.08]],
    lock:[[330,.15],[392,.15,.12],[523,.4,.25]], win:[[523,.2],[659,.2,.15],[784,.2,.3],[1047,.6,.45]], tick:[[880,.05]]}[k] || [];
  m.forEach(([f, d, dl, ty]) => tone(f, d, ty || "triangle", .13, dl || 0));
}
function setMusic(on) {
  P.set.music = on; save(); $("#mute").textContent = on ? "🔊" : "🔇";
  if (on) {
    ac(); mg.gain.setTargetAtTime(.5, AC.currentTime, .6);
    if (!pad) { pad = true; [110, 165, 220, 277].forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(), l = AC.createOscillator(), lg = AC.createGain();
      o.type = i % 2 ? "sine" : "triangle"; o.frequency.value = f; g.gain.value = .05; l.frequency.value = .06 + i * .04; lg.gain.value = .03;
      l.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(mg); o.start(); l.start(); }); }
    const sc = [440, 494, 554, 659, 740, 880]; clearInterval(musicTimer);
    musicTimer = setInterval(() => { if (Math.random() < .7) tone(sc[Math.floor(Math.random() * sc.length)], 1.6, "sine", .05, 0, mg); }, 900);
  } else if (AC) { mg.gain.setTargetAtTime(0, AC.currentTime, .2); clearInterval(musicTimer); }
}

/* ---------- Particles ---------- */
const cv = $("#fx"), cx = cv.getContext("2d"); let PT = [];
function size() { cv.width = innerWidth; cv.height = innerHeight; }
addEventListener("resize", size); size();
const mobile = innerWidth < 700;
for (let i = 0; i < (mobile ? 35 : 70); i++) PT.push({x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 2 + .5, v: Math.random() * .4 + .1, c: Math.random() < .5 ? "#fbbf24" : "#38bdf8", life: 1e9, bg: true});
function burst(x, y, n = 60) { if (!P.set.motion) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = Math.random() * 7 + 2; PT.push({x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 3, r: Math.random() * 4 + 2, c: ["#fbbf24", "#38bdf8", "#c084fc", "#34d399", "#f472b6"][i % 5], life: 90}); } }
function loop() {
  cx.clearRect(0, 0, cv.width, cv.height);
  PT = PT.filter(p => p.life > 0);
  PT.forEach(p => {
    if (p.bg) { p.y -= p.v; if (p.y < -5) { p.y = cv.height + 5; p.x = Math.random() * cv.width; } cx.globalAlpha = .6; }
    else { p.x += p.vx; p.y += p.vy; p.vy += .18; p.life--; cx.globalAlpha = Math.min(1, p.life / 30); }
    cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.28); cx.fill();
  });
  requestAnimationFrame(loop);
}
loop();

/* ---------- 3D box (CSS 3D) ---------- */
function mk(w, h, d, cls, tf) {
  const e = document.createElement("div"); e.className = "cube " + cls; if (tf) e.style.transform = tf;
  [["f",`translateZ(${d/2}px)`,w,h],["b",`rotateY(180deg) translateZ(${d/2}px)`,w,h],["r",`rotateY(90deg) translateZ(${w/2}px)`,d,h],
   ["l",`rotateY(-90deg) translateZ(${w/2}px)`,d,h],["t",`rotateX(90deg) translateZ(${h/2}px)`,w,d],["u",`rotateX(-90deg) translateZ(${h/2}px)`,w,d]]
  .forEach(([c, t, fw, fh]) => { const f = document.createElement("i"); f.className = "face " + c; f.style.cssText = `width:${fw}px;height:${fh}px;margin:${-fh/2}px 0 0 ${-fw/2}px;transform:${t}`; e.appendChild(f); });
  return e;
}
const box = $("#box"), body = mk(120, 90, 120, "body");
box.appendChild(body);
const lockWrap = document.createElement("div"); lockWrap.className = "locks";
lockWrap.innerHTML = '<span class="lk">🔒</span><span class="lk">🔒</span><span class="lk">🔒</span>';
body.querySelector(".f").appendChild(lockWrap);
const pivot = document.createElement("div"); pivot.className = "pivot";
const lid = mk(132, 30, 132, "lid", "translate3d(0,-15px,66px)");
const bow = document.createElement("div"); bow.className = "bow"; bow.innerHTML = "<s></s><s></s><s></s><s></s><s></s>";
lid.appendChild(bow); pivot.appendChild(lid); box.appendChild(pivot);
const setLocks = n => $$(".lk").forEach((l, i) => { const o = i < n; l.classList.toggle("open", o); l.textContent = o ? "🔓" : "🔒"; });

let rx = -22, ry = -30, drag = null, moved = 0;
function frame() { if (!drag && P.set.motion) ry += .25; box.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`; requestAnimationFrame(frame); }
frame();
const fl = $(".float");
fl.addEventListener("pointerdown", e => { drag = {x: e.clientX, y: e.clientY}; moved = 0; fl.setPointerCapture(e.pointerId); fl.style.cursor = "grabbing"; });
fl.addEventListener("pointermove", e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved += Math.abs(dx) + Math.abs(dy); ry += dx * .6; rx = Math.max(-80, Math.min(80, rx - dy * .5)); drag = {x: e.clientX, y: e.clientY}; });
fl.addEventListener("pointerup", () => { if (drag && moved < 6 && !S.finale) { $("#stage").classList.toggle("open"); sfx("click"); } drag = null; fl.style.cursor = "grab"; });

/* ---------- Screens & modal ---------- */
function show(id) {
  $$(".screen").forEach(s => s.classList.toggle("on", s.id === id));
  const big = id === "welcome" || id === "finale";
  $("#stage").classList.toggle("big", big); $("#stage").classList.toggle("mini", !big);
  if (!S.finale) $("#stage").classList.remove("open");
}
const modal = h => { $("#mbody").innerHTML = h; $("#modal").hidden = false; $("#modal .btn,#modal input").focus?.(); };
const closeModal = () => { $("#modal").hidden = true; };
function applySettings() {
  document.body.classList.toggle("big", P.set.big); document.body.classList.toggle("hc", P.set.hc); document.body.classList.toggle("nomo", !P.set.motion);
  document.body.dataset.skin = P.skin; $("#mute").textContent = P.set.music ? "🔊" : "🔇";
  $("#dailyBtn").textContent = P.daily === today() ? "☀ Daily mystery (done)" : "☀ Daily mystery";
}

/* ---------- Setup ---------- */
S.diff = 1; S.cat = "all";
function buildSetup() {
  $("#diffs").innerHTML = DIFF.map((d, i) => `<button class="chip ${i === S.diff ? "sel" : ""}" data-act="diff" data-v="${i}">${d}</button>`).join("");
  $("#cats").innerHTML = [`<button class="cat ${S.cat === "all" ? "sel" : ""}" data-act="cat" data-v="all">🎲 Random Challenge</button>`]
    .concat(CATS.map(c => `<button class="cat ${S.cat === c.id ? "sel" : ""}" data-act="cat" data-v="${c.id}">${c.e} ${c.n}</button>`)).join("");
  $("#untimed").checked = P.set.untimed;
}

/* ---------- Game flow ---------- */
function newGame(mode) {
  const g = {mode, score: 0, streak: 0, locks: 0, off: 0, hints: 3, lvCorrect: 0, qi: 0, perfectAny: false, need: 3};
  if (mode === "daily") {
    const d = today(), r = rng([...d].reduce((a, c) => a * 31 + c.charCodeAt(0), 7));
    g.pool = shuf(ALL, r).slice(0, 5); g.need = 1; g.diff = 1; g.cat = "all";
  } else {
    g.diff = S.diff; g.cat = S.cat;
    const near = a => shuf(a).sort((x, y) => Math.abs(x.d - g.diff) - Math.abs(y.d - g.diff));
    g.pool = g.cat === "all" ? near(ALL) : [...near(ALL.filter(q => q.c === g.cat)), ...near(ALL.filter(q => q.c !== g.cat))];
    g.pool = g.pool.slice(0, 30);
  }
  S = Object.assign(S, g); S.finale = false; setLocks(0); startLevel();
}
function startLevel() {
  S.qi = 0; S.lvCorrect = 0; S.hints = Math.max(S.hints, 1); S.res = [];
  S.qs = shuf(Array.from({length: 5}, (_, i) => S.pool[(S.off * 5 + i) % S.pool.length]));
  show("game"); $("#lv").textContent = S.mode === "daily" ? "Daily mystery" : `Lock ${S.locks + 1} of ${S.need}`;
  renderQ();
}
function renderQ() {
  const q = S.qs[S.qi]; S.cur = q; S.hinted = false; S.answered = false;
  const tf = q.a === "True" || q.a === "False";
  S.opts = tf ? ["True", "False"] : shuf([q.a, ...q.w]);
  $("#cat").textContent = CATS.find(c => c.id === q.c).e + " " + CATS.find(c => c.id === q.c).n + " · " + DIFF[S.diff];
  $("#qt").textContent = q.q;
  $("#opts").innerHTML = S.opts.map((o, i) => `<button class="opt" data-act="ans" data-v="${i}"><b>${i + 1}.</b> ${esc(o)}</button>`).join("");
  $("#fb").textContent = ""; $("#nx").hidden = true;
  $("#sc").textContent = S.score; $("#st").textContent = S.streak; $("#hn").textContent = S.hints;
  $("#dots").innerHTML = Array.from({length: 5}, (_, i) => `<i class="${i < S.qi ? S.res[i] : i === S.qi ? "now" : ""}"></i>`).join("");
  startTimer();
}
function startTimer() {
  clearInterval(S.tm); const bar = $("#tb");
  if (P.set.untimed) { bar.style.width = "100%"; S.secs = 0; return; }
  S.secs = SECS[S.diff] + (S.cur.c === "riddle" ? 5 : 0); S.t0 = performance.now();
  S.tm = setInterval(() => {
    const left = S.secs - (performance.now() - S.t0) / 1000; bar.style.width = Math.max(0, left / S.secs * 100) + "%";
    if (left <= 5 && left > 4.9) sfx("tick");
    if (left <= 0) answer(-1);
  }, 100);
}
function answer(i) {
  if (S.answered) return; S.answered = true; clearInterval(S.tm);
  const q = S.cur, ok = i >= 0 && S.opts[i] === q.a, btns = $$(".opt");
  btns.forEach((b, j) => { b.disabled = true; if (S.opts[j] === q.a) b.classList.add("ok"); else if (j === i) b.classList.add("no"); });
  if (ok) {
    const left = S.secs ? Math.max(0, S.secs - (performance.now() - S.t0) / 1000) : S.secs / 2;
    let pts = Math.round(100 * MULT[S.diff] + (S.secs ? left / S.secs * 50 : 0) + S.streak * 10); if (S.hinted) pts = Math.round(pts / 2);
    S.score += pts; S.streak++; S.lvCorrect++; S.res[S.qi] = "ok"; P.maxStreak = Math.max(P.maxStreak, S.streak);
    $("#fb").innerHTML = `✨ Correct! +${pts} points. ${esc(q.x)}`; sfx("ok");
    const r = btns[S.opts.indexOf(q.a)].getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 35);
  } else {
    S.streak = 0; S.res[S.qi] = "no"; sfx("no");
    $("#fb").innerHTML = `${i < 0 ? "⏰ Time's up." : "Not quite."} The answer is <b>${esc(q.a)}</b>. ${esc(q.x)}`;
  }
  $("#sc").textContent = S.score; $("#st").textContent = S.streak;
  $("#nx").hidden = false; $("#nx").textContent = S.qi === 4 ? "Finish level" : "Next"; $("#nx").focus();
  $("#dots").innerHTML = Array.from({length: 5}, (_, k) => `<i class="${k <= S.qi ? S.res[k] : ""}"></i>`).join("");
}
function hint() {
  if (S.answered || S.hinted) return toast(S.answered ? "Answer already revealed." : "Hint already used on this question.");
  if (S.opts.length < 3) return toast("Hints work on 4-option questions.");
  if (S.hints < 1) return toast("No hints left.");
  S.hints--; S.hinted = true; $("#hn").textContent = S.hints; sfx("click");
  shuf(S.opts.map((o, i) => i).filter(i => S.opts[i] !== S.cur.a)).slice(0, 2).forEach(i => { const b = $$(".opt")[i]; b.disabled = true; b.classList.add("gone"); });
  toast("Two wrong answers removed. Points are halved for this question.");
}
function next() { if (++S.qi < 5) renderQ(); else levelEnd(); }
function levelEnd() {
  clearInterval(S.tm); const win = S.lvCorrect >= 3; let msg = "";
  if (win) {
    S.locks++; P.levels++; setLocks(S.locks); sfx("lock"); burst(innerWidth / 2, 160, 50); msg = badge("first");
    if (S.lvCorrect === 5) msg += badge("perfect"); S.off++;
  }
  if (P.maxStreak >= 5) badge("s5"); if (P.maxStreak >= 10) badge("s10");
  P.best = Math.max(P.best, S.score); save();
  const done = S.locks >= S.need;
  $("#bt").textContent = win ? (done ? "Final lock broken! 🔓" : `Lock ${S.locks} unlocked 🔓`) : "The lock held firm";
  $("#bp").innerHTML = `You got <b>${S.lvCorrect}/5</b> right. Score: <b>${S.score}</b> (personal best ${P.best}).<br>${win ? "" : "You need 3 correct answers to break a lock. Try again with fresh questions."}`;
  $("#bc").textContent = win ? (done ? "🎁 Open the box" : "Next lock") : "Retry level"; S.win = win; S.done = done;
  if (!win) S.off++;
  show("between");
}
function badge(k) { if (P.badges.includes(k)) return ""; P.badges.push(k); save(); setTimeout(() => toast(`Badge unlocked: ${BADGES[k][0]} ${BADGES[k][1]}`), 400); return k; }
function cont() { if (!S.win) return startLevel(); if (!S.done) return startLevel(); finale(); }
function finale() {
  S.finale = true; show("finale"); sfx("win");
  const daily = S.mode === "daily", first = daily && P.daily !== today();
  setTimeout(() => { $("#stage").classList.add("open"); burst(innerWidth / 2, innerHeight * .3, 120); }, 1200);
  const fresh = REWARDS.filter(r => !P.items.includes(r[1])), pick = shuf(fresh.length ? fresh : REWARDS)[0], isNew = !P.items.includes(pick[1]);
  if (!daily) { P.boxes++; badge("opener"); if (S.diff === 3) badge("expert"); }
  else if (first) { P.daily = today(); badge("daily"); }
  if (isNew && (!daily || first)) P.items.push(pick[1]); if (P.items.length >= 5) badge("coll");
  P.best = Math.max(P.best, S.score); save(); applySettings();
  $("#gift").textContent = pick[0];
  const unlocked = Object.entries(SKINS).filter(([k, v]) => v[1] === P.boxes && !daily).map(([, v]) => v[0]);
  setTimeout(() => { burst(innerWidth / 2, innerHeight * .25, 100); modal(`<div class="big-ic">${pick[0]}</div><h2 style="text-align:center">${pick[1]}${isNew ? " · New!" : ""}</h2>
    <p style="text-align:center">${esc(pick[2])}</p><p style="text-align:center">Final score <b>${S.score}</b> · Personal best <b>${P.best}</b></p>
    ${unlocked.length ? `<p style="text-align:center">🎨 New box skin unlocked: <b>${unlocked[0]}</b></p>` : ""}
    <div class="row" style="justify-content:center"><button class="btn pri" data-act="again">Play again</button><button class="btn" data-act="collect">Collection</button><button class="btn" data-act="home">Home</button></div>`); }, 3600);
}
function home() { clearInterval(S.tm); S.finale = false; closeModal(); show("welcome"); setLocks(0); }

/* ---------- Modals ---------- */
function collection() {
  modal(`<h2>Collection</h2><p>Personal best <b>${P.best}</b> · Boxes opened <b>${P.boxes}</b> · Locks broken <b>${P.levels}</b> · Best streak <b>${P.maxStreak}</b></p>
  <h3>Box skins</h3><div class="sw">${Object.entries(SKINS).map(([k, [n, req]]) => P.boxes >= req
    ? `<button class="chip ${P.skin === k ? "sel" : ""}" data-act="skin" data-v="${k}">${n}</button>` : `<button class="chip" disabled>🔒 ${n} (open ${req} boxes)</button>`).join("")}</div>
  <h3>Badges</h3><div class="items">${Object.entries(BADGES).map(([k, b]) => `<div class="it ${P.badges.includes(k) ? "" : "lock"}"><b>${b[0]}</b>${b[1]}<br><small>${b[2]}</small></div>`).join("")}</div>
  <h3>Treasures</h3><div class="items">${REWARDS.map(r => `<div class="it ${P.items.includes(r[1]) ? "" : "lock"}"><b>${P.items.includes(r[1]) ? r[0] : "❔"}</b>${P.items.includes(r[1]) ? r[1] : "Hidden"}</div>`).join("")}</div>
  <div class="row"><button class="btn pri" data-act="close">Close</button></div>`);
}
function help() {
  modal(`<h2>How to play</h2><ul><li>Pick a difficulty and a category, or take a Random Challenge.</li><li>Each level has 5 questions. Get 3 or more right to break a lock.</li>
  <li>Break all 3 locks to open the Mystery Box and reveal a surprise.</li><li>Faster answers and streaks score more. Hints remove two wrong answers but halve the points.</li>
  <li>Drag the box to rotate it. Tap it to open or close the lid.</li><li>Keys: 1 to 4 choose an answer, Enter goes to the next question.</li><li>The Daily mystery is a fresh 5-question box every day.</li></ul>
  <p>Created &amp; Designed by <b>Souvik Debnath</b>.</p><div class="row"><button class="btn pri" data-act="close">Got it</button></div>`);
}
function settings() {
  const t = (k, l) => `<label class="tog">${l}<input type="checkbox" data-set="${k}" ${P.set[k] ? "checked" : ""}></label>`;
  modal(`<h2>Settings</h2>${t("music", "Background music")}${t("sfx", "Sound effects")}${t("untimed", "Untimed mode")}${t("motion", "Animations and particles")}${t("big", "Larger text")}${t("hc", "High contrast panels")}
  <div class="row"><button class="btn" data-act="reset">Reset progress</button><button class="btn pri" data-act="close">Done</button></div>`);
}

/* ---------- Events ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("[data-act]"); if (!t) return; const a = t.dataset.act, v = t.dataset.v; if (a !== "ans") sfx("click");
  if (P.set.music && !AC) ac();
  ({
    start() { buildSetup(); show("setup"); }, daily() { if (P.daily === today()) toast("Daily done. You can replay it for fun, no new reward."); newGame("daily"); },
    diff() { S.diff = +v; buildSetup(); }, cat() { S.cat = v; buildSetup(); },
    begin() { P.set.untimed = $("#untimed").checked; save(); newGame("play"); }, ans() { answer(+v); }, next, hint, cont, home, collect: collection, help, settings,
    close: closeModal, again() { closeModal(); S.finale = false; setLocks(0); buildSetup(); show("setup"); },
    skin() { P.skin = v; save(); applySettings(); collection(); }, mute() { setMusic(!P.set.music); },
    reset() { if (confirm("Erase all saved progress?")) { localStorage.removeItem("mb_p"); location.reload(); } }
  })[a]?.();
});
document.addEventListener("change", e => {
  const k = e.target.dataset.set; if (!k) return; P.set[k] = e.target.checked; save(); applySettings(); if (k === "music") setMusic(P.set.music);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
  if (!$("#game").classList.contains("on") || !$("#modal").hidden) return;
  if (/^[1-4]$/.test(e.key) && !S.answered && S.opts[e.key - 1] !== undefined) answer(e.key - 1);
  else if (e.key === "Enter" && S.answered && !$("#nx").hidden) next();
});
$("#yr").textContent = new Date().getFullYear();
applySettings(); setLocks(0);
addEventListener("pointerdown", () => { if (P.set.music && (!AC || !mg || mg.gain.value === 0)) setMusic(true); }, {once: true});
})();
