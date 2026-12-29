// ===== 1. YOUR LETTER (type between the ` ` marks, press Enter for new lines) =====
const LETTER = `Dear Sharwari, 🌸

Jokes aside, you’re one of the best parts of my life. 💖 Ordinary days feel special when you’re in them. ✨ I hope 2027 keeps you smiling 😊, and I hope I get to see lots of it. 🥹

Maybe I’m a tiny bit more fond of you than I let on. 🌷🙈

I will never forget this year 🗓️ it was one of the most special year of my life 🌟, you made this year very special for me. 🫶

I know i was not perfect this year 🥺, I did many mistakes and hurted you a lot 💔 but you still chose me and stayed with me. 🤗

So will try to be perfect this year 💪, I will not let your efforts go to waste 🌱 and make this year feel special for you. 🎀

I know i did many mistakes 😔 so can you please forget it and forgive me for the times i hurted you and for my mistakes.🥺

Lets us start again newly this year 🎆 with fresh new energy ⚡, joy and happiness 🥳 and make this year a unforgatable one for both of us. 👫💞

— your favourite human "AMINAL" 🐾😺`;;

// ===== 2. YOUR QUESTIONS =====
// 4 options: ["Question", ["A","B","C","D"], ["reply A","reply B","reply C","reply D"]],
// Yes/No:    ["Question"],
const Q = [
  [
    "What makes our friendship stronger and more interesting?",
    ["Jhagde 🥊", "Cute harkatein 🙈", "Ghussa 😤", "Sab kuch, full package 💞"],
    [
      "Fight today, share snacks tomorrow.",
      "Guilty! And we’re not stopping.",
      "Your angry face is secretly cute.",
      "Correct answer. The kitty is proud.",
    ],
  ],
  [
    "Who says sorry first after a fight?",
    ["Me, obviously 🙋‍♀️", "You, as you should 👑", "Whoever gets hungry first 🍟", "Nobody, we just send memes 😹"],
    [
      "Proof needed, madam.",
      "Yes, madam jiii!!!.",
      "Food: the real peacemaker.",
      "The most mature solution ever.",
    ],
  ],
    [
    "What do we do best together?",
    ["Gossip for hours ☕", "Laugh at nothing 😂", "Eat everything 🍜", "Fight and patch up 🥊"],
    [
      "The tea is never cold with us.",
      "No joke needed, just one look.",
      "Diet starts next year. Maybe.",
      "Our favourite sport.",
    ],
  ],
    [
    "Which duo are we?",
    ["Tom and Jerry 🐭", "Two lazy cats 😺", "Chai and biscuit ☕", "Partners in crime 🕵️"],
    [
      "Fighting is our love language.",
      "Nap meeting at 3, don’t be late.",
      "Perfect, even if one of us falls apart.",
      "I’ll never tell. Unless there’s pizza.",
    ],
  ],
  ["Firse jhel logi mujhe in 2027?"],
  ["Will you share your food with me in 2027?"],
  ["Will you stay my best friend forever?"],
];

// ===== 3. HOW IT WORKS =====
const s = document.getElementById("s"),
  $ = (q) => s.querySelector(q);
const pick = (a) => a[(Math.random() * a.length) | 0];
function float(t, n = 1) {
  for (let i = 0; i < n; i++) {
    const e = document.createElement("span");
    e.className = "fl";
    e.textContent = t || pick(["🌸", "💖", "⭐", "🎀", "🐾", "☁️"]);
    e.style.cssText = `left:${Math.random() * 95}%;font-size:${16 + Math.random() * 24}px;animation-duration:${4 + Math.random() * 5}s`;
    document.body.append(e);
    setTimeout(() => e.remove(), 9000);
  }
}
setInterval(() => float(), 600);
function cat(mood = "happy", col = "#fff") {
  const eyes =
    mood == "love"
      ? '<text x="55" y="92" font-size="28">💗</text><text x="96" y="92" font-size="28">💗</text>'
      : mood == "sad"
        ? '<g class="eye"><circle cx="70" cy="84" r="11"/><circle cx="110" cy="84" r="11"/></g><g fill="#fff"><circle cx="74" cy="80" r="5"/><circle cx="114" cy="80" r="5"/></g><path d="M62 98q-5 12 0 14q5-2 0-14" fill="#7cc8ff"/>'
        : '<g class="eye"><ellipse cx="70" cy="83" rx="6" ry="8"/><ellipse cx="110" cy="83" rx="6" ry="8"/></g>';
  return `<svg class="cat" viewBox="0 0 180 170" role="img" aria-label="cute cat" onclick="meow(this)"><path class="tail" d="M128 140q45 0 32-45" fill="none" stroke="#4a2457" stroke-width="13" stroke-linecap="round"/><g stroke="#4a2457" stroke-width="4" fill="${col}"><ellipse cx="90" cy="135" rx="45" ry="30"/><path d="M40 75L42 20L73 42Q90 37 107 42L138 20L140 75Q140 122 90 122T40 75Z"/><ellipse cx="72" cy="158" rx="14" ry="9"/><ellipse cx="108" cy="158" rx="14" ry="9"/></g><g fill="#4a2457">${eyes}</g><g fill="#ff9cc4"><ellipse cx="55" cy="99" rx="10" ry="6"/><ellipse cx="125" cy="99" rx="10" ry="6"/><path d="M85 93h10l-5 6z"/></g><path d="M80 103q5 8 10 0q5 8 10 0M45 92L20 87M45 103L22 108M135 92l25-5M135 103l23 5" fill="none" stroke="#4a2457" stroke-width="3" stroke-linecap="round"/></svg>`;
}
function meow(el) {
  const r = el.getBoundingClientRect(),
    m = document.createElement("b");
  m.textContent = pick(["meow!", "mrrp~", "purrr", "nyaa ♡"]);
  m.style.cssText = `position:fixed;left:${r.left + r.width / 2}px;top:${r.top}px;font:700 28px Gaegu,cursive;z-index:9;pointer-events:none`;
  document.body.append(m);
  setTimeout(() => m.remove(), 800);
  float("🐾", 5);
}
function show(h) {
  s.innerHTML = h;
  s.style.animation = "none";
  s.offsetWidth;
  s.style.animation = "";
}
function btn(t, f, to = s) {
  const b = document.createElement("button");
  b.textContent = t;
  b.onclick = f;
  to.append(b);
  return b;
}
function start() {
  show(
    cat("happy", "#ffe2b8") +
      "<h1>Meow Meow, Sharwari!</h1><p>kitty has a surprise for you. Poke the cat, then open it.</p>",
  );
  btn("Open my surprise 🎀", wish);
}
function wish() {
  show(
    cat("love") +
      "<h1>Happy New Year 2027, Sharwari!!!</h1><p>May your year be full of giggles, good snacks, happiness, less overthinking, more fights with me soft days and every little thing you’re wishing for. ✨</p>",
  );
  float("🎉", 30);
  btn("Start the very serious exam", () => ask(0));
}
const C = ["#fff", "#ffd59e", "#cfc6e8", "#ffe2b8", "#fff"];
function ask(i) {
  const q = Q[i];
  if (!q) return meter();
  show(
    `<p>${"🐾".repeat(i + 1)}</p>${cat(q[1] ? "happy" : "sad", C[i % C.length])}<h2>${q[0]}</h2><div class="g"></div><p class="say"></p>`,
  );
  const g = $(".g"),
    say = $(".say");
  let done;
  const next = () => {
    if (!done) {
      done = 1;
      btn("Next ➜", () => ask(i + 1));
    }
  };
  if (q[1])
    q[1].forEach((o, j) =>
      btn(
        o,
        () => {
          say.textContent = q[2][j];
          float("💖", 8);
          next();
        },
        g,
      ),
    );
  else {
    let n = 0;
    const y = btn(
      "Yes 💗",
      () => {
        say.textContent = "Yayyy! The kitty approves.";
        float("💖", 25);
        next();
      },
      g,
    );
    const no = btn(
      "No 🙈",
      () => {
        say.textContent = pick([
          "🚫 “No” is blocked by the cat police.",
          "🚫 Access denied, pookie.",
          "🚫 The kitty ate that option.",
        ]);
        n++;
        no.textContent = "🔒 Blocked";
        no.style.transform = `translate(${Math.random() * 40 - 20}px,${Math.random() * 40}px) rotate(${Math.random() * 30 - 15}deg) scale(${Math.max(0.6, 1 - n * 0.1)})`;
        y.style.transform = `scale(${Math.min(1.3, 1 + n * 0.08)})`;
      },
      g,
    );
  }
}
function meter() {
  show(
    cat("love", "#ffd59e") +
      '<h2>Measuring our friendship…</h2><h1 id="n">0%</h1>',
  );
  let v = 0;
  const t = setInterval(() => {
    v += 13;
    $("#n").textContent = v + "%";
    if (v >= 1000) {
      clearInterval(t);
      float("💞", 40);
      s.insertAdjacentHTML(
        "beforeend",
        "<p>The meter broke. Too much pookie energy.</p>",
      );
      btn("Get your fortune 🥠", cookies);
    }
  }, 30);
}
function cookies() {
  show(
    cat("happy", "#cfc6e8") +
      '<h2>Pick one cookie</h2><div></div><p class="say"></p>',
  );
  const F = [
    "A year of surprise treats is coming.",
    "Your hard work is going to shine.",
    "A year of less overthinking and lots of happiness is coming.",
  ];
  let done;
  F.forEach((f) =>
    btn(
      "🥠",
      () => {
        if (done) return;
        done = 1;
        $(".say").textContent = f;
        float("⭐", 15);
        btn("There’s a letter for you 💌", envelope);
      },
      $("div"),
    ),
  );
}
function envelope() {
  show(
    '<h2>Tap the seal to open</h2><div class="env" role="button" tabindex="0" aria-label="open letter"><div class="back"></div><div class="paper">For Sharwari ♡</div><div class="front"></div><div class="flap"></div><div class="seal">💗</div></div>' +
      cat("love"),
  );
  const e = $(".env");
  let o;
  e.onclick = () => {
    if (o) return;
    o = 1;
    e.classList.add("open");
    float("💌", 20);
    setTimeout(letter, 2400);
  };
  e.onkeydown = (k) => {
    if (k.key == "Enter") e.click();
  };
}
function letter() {
  show('<div class="letter"></div>' + cat("love", "#ffe2b8"));
  const L = $(".letter"),
    T = [...LETTER];
  let i = 0;
  const all = btn("Show full letter", () => {
    i = T.length;
    L.textContent = LETTER;
  });
  const t = setInterval(() => {
    if (i < T.length) L.textContent += T[i++];
    if (i >= T.length) {
      clearInterval(t);
      all.remove();
      float("🎀", 30);
      btn("Play again ↺", start);
    }
  }, 35);
}
start();

// ===== 4. EXTRA SURPRISES =====
let audio;
function chirp(a = 650, b = 950) {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.type = "triangle";
    o.frequency.setValueAtTime(a, t);
    o.frequency.exponentialRampToValueAtTime(b, t + 0.12);
    o.frequency.exponentialRampToValueAtTime(a * 0.8, t + 0.3);
    g.gain.setValueAtTime(0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    o.connect(g).connect(audio.destination);
    o.start();
    o.stop(t + 0.33);
  } catch {}
}
document.addEventListener("click", (e) => {
  if (e.target.closest("button,.cat,.env")) chirp();
});

function petting(next) {
  show('<h2>The kitty wants head pats</h2>' + cat("happy", "#ffd59e") + '<div class="bar"><i></i></div><p class="say">Tap the kitty!</p>');
  let n = 0;
  $(".cat").addEventListener("click", () => {
    if (n >= 8) return;
    $(".bar i").style.width = ++n * 12.5 + "%";
    $(".say").textContent = ["purr…", "more pls", "hehe ♡", "right there!"][n % 4];
    if (n === 8) {
      $(".say").textContent = "Kitty now loves you forever 💗";
      btn("Next ➜", next);
    }
  });
}

function treats(next) {
  show('<h2>Catch 10 treats for the kitty</h2><p class="say">0 / 10</p><div class="field"></div>' + cat("love"));
  let n = 0;
  const field = $(".field"), say = $(".say");
  const timer = setInterval(() => {
    const t = document.createElement("button");
    t.className = "treat";
    t.textContent = pick(["🐟", "🍓", "🧁", "🍪", "🥛"]);
    t.style.left = Math.random() * 80 + "%";
    t.onpointerdown = () => {
      t.remove();
      chirp(900, 1300);
      say.textContent = ++n + " / 10";
      if (n === 10) {
        clearInterval(timer);
        field.innerHTML = "<p>Yum! You’re officially a cat mom 🐾</p>";
        float("🐟", 20);
        btn("Next ➜", next);
      }
    };
    field.append(t);
    setTimeout(() => t.remove(), 2600);
  }, 550);
}

const REASONS = [
  "Your laugh and smile makes my day 😹",
  "You make boring days fun 🌈",
  "You listen to my nonsense 🫶",
  "Even your ghussa is cute 😾",
  "Life is just nicer with you in it 🌷",
];
function jar(next) {
  show('<h2>Jar of reasons you’re special</h2><div class="jar">🫙</div><p>Tap the jar</p>');
  let n = 0;
  $(".jar").onclick = () => {
    if (n >= REASONS.length) return;
    const p = document.createElement("p");
    p.className = "slip";
    p.textContent = REASONS[n++];
    s.append(p);
    chirp();
    float("💖", 6);
    if (n === REASONS.length) btn("Next ➜", next);
  };
}

function lantern(next) {
  show('<h2>Make a wish for 2027</h2><p>It stays on your screen only ✨</p><input maxlength="60" aria-label="your wish" placeholder="I wish…">');
  const go = btn("Release my wish 🏮", () => {
    go.remove();
    const d = document.createElement("div");
    d.className = "lantern";
    d.textContent = "🏮 " + ($("input").value || "A secret wish");
    s.append(d);
    float("✨", 30);
    setTimeout(() => btn("Next ➜", next), 2500);
  });
}

const fortune = cookies;
cookies = () => petting(() => treats(() => jar(() => lantern(fortune))));

const home = start;
start = function () {
  home();
  const p = document.createElement("p");
  p.className = "count";
  s.append(p);
  const tick = () => {
    const d = new Date(2027, 0, 1) - new Date();
    p.textContent = d > 0 ? `⏰ 2027 in ${Math.floor(d / 864e5)}d ${Math.floor(d / 36e5) % 24}h ${Math.floor(d / 6e4) % 60}m ${Math.floor(d / 1e3) % 60}s` : "🎆 It’s 2027! 🎆";
    if (p.isConnected) setTimeout(tick, 1000);
  };
  tick();
};

// ===== 5. ANSWERS (she is told on the first screen) =====
const answers = {};
document.addEventListener("click", (e) => {
  const b = e.target.closest(".g button");
  if (b && !/^(No|🔒)/.test(b.textContent)) answers[$("h2").textContent] = b.textContent;
}, true);
const firstScreen = start;
start = function () {
  firstScreen();
  s.insertAdjacentHTML("");
};
const openEnvelope = envelope;
envelope = function () {
  const text = Object.entries(answers).map(([q, a]) => q + " → " + a).join("\n");
  fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ "form-name": "answers", answers: text }),
  }).catch(() => {});
  openEnvelope();
};
start();
