/* Application logic. You do not need to edit this file: edit content.js. */
(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const C = window.CONTENT;

  if (!C) {
    document.body.innerHTML = '<p class="notice">content.js could not be read. Check that it is next to index.html and that no quote or comma is missing.</p>';
    return;
  }

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const P = C.personal || {};
  const names = {
    me: P.myNickname || P.myName || "",
    partner: P.partnerName || "",
    nickname: P.partnerNickname || P.partnerName || ""
  };
  const fill = v => String(v ?? "").replace(/\{(me|partner|nickname)\}/g, (_, k) => names[k]);
  const lookup = path => path.split(".").reduce((o, k) => o?.[k], C);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  /* ---------- fill in text ---------- */
  $$("[data-text]").forEach(n => {
    n.textContent = fill(lookup(n.dataset.text));
    if (!n.textContent && !n.matches("h1,h2")) n.hidden = true;
  });
  $$("[data-row]").forEach(n => { n.hidden = !lookup(n.dataset.row); });
  $$(".my-name").forEach(n => { n.textContent = names.me; });
  $("#since").textContent = P.anniversaryDate ? `Together since ${P.anniversaryDate}` : "";

  const maps = C.dinner.googleMapsLink;
  if (/^https?:\/\//i.test(maps || "")) { $("#map").href = maps; $("#map").hidden = false; }

  /* ---------- memories ---------- */
  const memories = C.memoryLane.memories || [];

  function setPhoto(box, m) {
    const img = $("img", box);
    box.classList.remove("missing");
    box.dataset.missing = `Add your photo: assets/photos/${m.photo}`;
    img.onerror = () => box.classList.add("missing");
    img.alt = fill(m.title);
    img.src = "assets/photos/" + encodeURIComponent(m.photo);
  }

  memories.forEach((m, i) => {
    const li = el("li", "memory");
    const open = el("button", "polaroid");
    open.type = "button";
    const photo = el("span", "photo");
    const img = el("img");
    img.loading = "lazy";
    img.decoding = "async";
    photo.append(img);
    setPhoto(photo, m);
    open.append(photo,
      el("span", "no", "Memory " + String(i + 1).padStart(2, "0")),
      el("h3", "", fill(m.title)), el("time", "", fill(m.date)), el("p", "caption", fill(m.caption)));
    open.addEventListener("click", e => { hearts(e, open); openViewer(i, open); });
    li.append(el("span", "tape"), open, el("span", "doodle", ["♡", "✿", "♥", "✧"][i % 4]));
    $("#scrapbook").append(li);
  });

  if ("IntersectionObserver" in window) {
    const reveal = new IntersectionObserver(list => list.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add("seen"); reveal.unobserve(x.target); }
    }), { threshold: 0.12 });
    $$(".memory").forEach(n => reveal.observe(n));
  } else $$(".memory").forEach(n => n.classList.add("seen"));

  let ticking = false;
  function progress() {
    ticking = false;
    if (current !== "memories" || !memories.length) return;
    const items = $$(".memory");
    let n = items.filter(x => x.getBoundingClientRect().top < innerHeight * 0.65).length;
    n = Math.max(1, n);
    $("#progress-bar").style.width = (n / items.length) * 100 + "%";
    $("#progress-text").textContent = `${n} of ${items.length}`;
  }
  addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(progress); }
  }, { passive: true });

  /* ---------- photo viewer ---------- */
  const viewer = $("#viewer"), vCard = $("#viewer-card");
  let index = 0, opener = null;

  function show(i, direction) {
    index = (i + memories.length) % memories.length;
    const m = memories[index];
    setPhoto($(".photo", vCard), m);
    $("h3", vCard).textContent = fill(m.title);
    $("time", vCard).textContent = fill(m.date);
    $(".caption", vCard).textContent = fill(m.caption);
    $(".story", vCard).textContent = fill(m.story);
    $(".count", viewer).textContent = `${index + 1} / ${memories.length}`;
    vCard.scrollTop = 0;
    vCard.classList.remove("slide-l", "slide-r");
    if (direction) { void vCard.offsetWidth; vCard.classList.add(direction > 0 ? "slide-l" : "slide-r"); }
  }
  function openViewer(i, from) {
    opener = from;
    show(i);
    viewer.showModal ? viewer.showModal() : viewer.setAttribute("open", "");
    document.body.style.overflow = "hidden";
  }
  function closeViewer() { viewer.close ? viewer.close() : viewer.removeAttribute("open"); }
  viewer.addEventListener("close", () => { document.body.style.overflow = ""; opener?.focus({ preventScroll: true }); });
  $(".close", viewer).onclick = closeViewer;
  $(".prev", viewer).onclick = () => show(index - 1, -1);
  $(".next", viewer).onclick = () => show(index + 1, 1);
  viewer.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") show(index - 1, -1);
    if (e.key === "ArrowRight") show(index + 1, 1);
  });
  let start = null;
  viewer.addEventListener("touchstart", e => {
    start = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
  }, { passive: true });
  viewer.addEventListener("touchend", e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start[0], dy = e.changedTouches[0].clientY - start[1];
    start = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) show(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- love cards ---------- */
  const messages = (C.loveCards.messages || []).filter(Boolean);
  const revealed = new Set();
  messages.forEach((text, i) => {
    const card = el("button", "card");
    card.type = "button";
    card.setAttribute("aria-label", `Card ${i + 1}: ${fill(C.loveCards.hint)}`);
    const inner = el("span", "card-inner");
    const front = el("span", "face front");
    front.append(el("b", "", "♥"), el("span", "", fill(C.loveCards.hint)));
    inner.append(front, el("span", "face back-face", fill(text)));
    card.append(inner);
    card.addEventListener("click", e => {
      const on = card.classList.toggle("flipped");
      card.setAttribute("aria-label", on ? fill(text) : `Card ${i + 1}: ${fill(C.loveCards.hint)}`);
      if (on) { hearts(e, card); revealed.add(i); }
      if (revealed.size === messages.length) $("#more").classList.add("show");
    });
    $("#cards").append(card);
  });
  if (!messages.length) $("#more").classList.add("show");

  /* ---------- scene navigation ---------- */
  let current = "welcome", busy = false;
  const trail = [];

  function go(name, isBack) {
    if (busy || name === current) return;
    busy = true;
    const from = $("#scene-" + current), to = $("#scene-" + name);
    if (!isBack) trail.push(current);
    from.classList.add("leaving");
    setTimeout(() => {
      from.classList.remove("active", "leaving");
      to.classList.add("active");
      current = name;
      busy = false;
      scrollTo(0, 0);
      $("#back").hidden = name === "welcome";
      document.body.classList.toggle("night", name === "dinner" || name === "finale");
      $("h1,h2", to.querySelector("#answer:not([hidden])") || to)?.focus({ preventScroll: true });
      progress();
      countdown();
    }, calm.matches ? 0 : 450);
  }
  $$("[data-go]").forEach(b => b.addEventListener("click", () => go(b.dataset.go)));
  $("#back").onclick = () => {
    const prev = trail[trail.length - 1];
    if (!prev || busy) return;
    trail.pop();
    if (prev === "welcome") resetEnvelope();
    go(prev, true);
  };

  /* ---------- envelope ---------- */
  let opening = false;
  function resetEnvelope() { opening = false; $("#envelope").classList.remove("open"); $("#open").disabled = false; }
  $("#open").addEventListener("click", () => {
    if (opening) return;
    opening = true;
    $("#open").disabled = true;
    startMusic();
    $("#envelope").classList.add("open");
    setTimeout(() => go("letter"), calm.matches ? 100 : 2100);
  });

  /* ---------- secrets ---------- */
  const secrets = C.opening.secretMessages || [];
  let secretIndex = 0, toastTimer;
  function toast(text) {
    const t = $("#toast");
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 3800);
  }
  $$(".secret").forEach(b => {
    b.hidden = !secrets.length;
    b.addEventListener("click", e => { hearts(e, b); toast(fill(secrets[secretIndex++ % secrets.length])); });
  });

  /* ---------- countdown ---------- */
  const target = Date.parse(C.dinner.countdownDateTime || "");
  function countdown() {
    const box = $("#countdown");
    if (Number.isNaN(target)) return;
    box.hidden = false;
    let s = Math.floor((target - Date.now()) / 1000);
    if (s <= 0) { box.textContent = s > -86400 ? "Tonight is our night ❤️" : ""; return; }
    const parts = [["days", Math.floor(s / 86400)], ["hours", Math.floor(s / 3600) % 24], ["mins", Math.floor(s / 60) % 60], ["secs", s % 60]];
    box.replaceChildren(...parts.map(([label, v]) => {
      const d = el("div");
      d.append(el("b", "", String(v).padStart(2, "0")), el("small", "", label));
      return d;
    }));
  }
  setInterval(() => { if (current === "dinner") countdown(); }, 1000);
  countdown();

  /* ---------- finale ---------- */
  let thinks = 0;
  $("#think").onclick = () => {
    const list = C.finale.playfulResponses || [];
    if (list.length) $("#playful").textContent = fill(list[thinks++ % list.length]);
  };
  const whatsappLink = () => {
    const number = String(C.finale.whatsappNumber || "").replace(/\D/g, "");
    return number && `https://wa.me/${number}?text=${encodeURIComponent(fill(C.finale.sendText))}`;
  };
  let whatsappTimer;
  $("#yes").onclick = () => {
    $("#ask").hidden = true;
    $("#answer").hidden = false;
    scrollTo(0, 0);
    $("#answer h2").focus({ preventScroll: true });
    celebrate();
    // Same tab, because iPhones block new windows that open after a delay.
    if (C.finale.openWhatsAppOnYes && whatsappLink()) {
      whatsappTimer = setTimeout(() => {
        if (current === "finale") location.href = whatsappLink();
      }, 2800);
    }
  };
  $("#send").onclick = async () => {
    const text = fill(C.finale.sendText);
    clearTimeout(whatsappTimer);
    if (whatsappLink()) { window.open(whatsappLink(), "_blank", "noopener"); return; }
    try {
      if (navigator.share) await navigator.share({ text });
      else { await navigator.clipboard.writeText(text); toast("Copied! Now paste it in a message to me 💕"); }
    } catch (err) {
      if (err.name !== "AbortError") toast(`Send me this: ${text}`);
    }
  };
  $("#replay").onclick = () => {
    clearTimeout(whatsappTimer);
    $("#ask").hidden = false;
    $("#answer").hidden = true;
    $("#playful").textContent = "";
    thinks = secretIndex = 0;
    revealed.clear();
    $$(".card").forEach((c, i) => {
      c.classList.remove("flipped");
      c.setAttribute("aria-label", `Card ${i + 1}: ${fill(C.loveCards.hint)}`);
    });
    if (messages.length) $("#more").classList.remove("show");
    trail.length = 0;
    resetEnvelope();
    go("welcome", true);
  };

  /* ---------- music ----------
     iPhones ignore audio.volume, so on a hosted site the fade uses Web Audio. */
  const M = C.music || {};
  const musicButton = $("#music");
  let audio = null, ctx = null, gain = null, fadeTimer;
  const volume = Math.min(1, Math.max(0, Number(M.volume ?? 0.3)));

  if (M.enabled && M.fileName) {
    audio = new Audio();
    audio.loop = true;
    audio.preload = "none";
    audio.src = "assets/audio/" + encodeURIComponent(M.fileName);
    audio.addEventListener("error", () => { musicButton.hidden = true; audio = null; });
    musicButton.hidden = false;
  }
  function setState(on) {
    musicButton.setAttribute("aria-pressed", String(on));
    musicButton.setAttribute("aria-label", on ? "Pause music" : "Play music");
  }
  function startMusic() {
    if (!audio) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!ctx && Ctx && location.protocol.startsWith("http")) {
      ctx = new Ctx();
      gain = ctx.createGain();
      ctx.createMediaElementSource(audio).connect(gain).connect(ctx.destination);
    }
    ctx?.resume();
    clearInterval(fadeTimer);
    if (gain) {
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 3);
    } else {
      audio.volume = 0;
      let step = 0;
      fadeTimer = setInterval(() => {
        if (audio) audio.volume = volume * Math.min(1, ++step / 30);
        if (step >= 30) clearInterval(fadeTimer);
      }, 100);
    }
    audio.play().then(() => setState(true)).catch(() => setState(false));
  }
  musicButton.onclick = () => {
    if (!audio) return;
    if (audio.paused) startMusic();
    else { audio.pause(); setState(false); }
  };
  let resumeMusic = false;

  /* ---------- particles ---------- */
  const ambient = $("#ambient"), burst = $("#burst");
  const actx = ambient.getContext("2d"), bctx = burst.getContext("2d");
  let W = 0, H = 0, drift = [], confetti = [], frame = 0, last = 0;
  const rand = (a, b) => a + Math.random() * (b - a);

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    [ambient, burst].forEach(c => {
      c.width = W * dpr; c.height = H * dpr;
      c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
    });
  }
  function particle(type, anywhere) {
    const up = type === "heart";
    return {
      type, x: rand(0, W), y: anywhere ? rand(0, H) : up ? H + 20 : -20,
      size: type === "spark" ? rand(2, 5) : rand(6, 12),
      vy: type === "spark" ? 0 : up ? -rand(10, 24) : rand(16, 34),
      phase: rand(0, 6.28), spin: rand(-0.8, 0.8), alpha: rand(0.3, 0.7)
    };
  }
  function shape(g, type, s) {
    g.beginPath();
    if (type === "heart") {
      g.moveTo(0, s * 0.8);
      g.bezierCurveTo(-s * 1.5, -s * 0.2, -s * 0.6, -s * 1.2, 0, -s * 0.4);
      g.bezierCurveTo(s * 0.6, -s * 1.2, s * 1.5, -s * 0.2, 0, s * 0.8);
    } else if (type === "petal") {
      g.moveTo(0, -s);
      g.bezierCurveTo(s * 1.1, -s * 0.6, s * 0.7, s * 0.8, 0, s);
      g.bezierCurveTo(-s * 0.9, s * 0.5, -s, -s * 0.7, 0, -s);
    } else {
      g.moveTo(0, -s);
      g.quadraticCurveTo(0, 0, s, 0); g.quadraticCurveTo(0, 0, 0, s);
      g.quadraticCurveTo(0, 0, -s, 0); g.quadraticCurveTo(0, 0, 0, -s);
    }
    g.fill();
  }
  function draw(g, p, color, alpha, angle) {
    g.save();
    g.translate(p.x, p.y);
    g.rotate(angle);
    g.globalAlpha = alpha;
    g.fillStyle = color;
    shape(g, p.type, p.size);
    g.restore();
  }
  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    const t = now / 1000;
    actx.clearRect(0, 0, W, H);
    drift.forEach((p, i) => {
      p.y += p.vy * dt;
      if (p.type !== "spark") p.x += Math.sin(t * 0.8 + p.phase) * 14 * dt;
      if (p.y < -30 || p.y > H + 30) drift[i] = particle(p.type);
      const color = p.type === "spark" ? "#f0d29c" : p.type === "heart" ? "#C87585" : "#a83b58";
      const alpha = p.type === "spark" ? 0.15 + 0.6 * (0.5 + 0.5 * Math.sin(t * 1.4 + p.phase)) : p.alpha;
      draw(actx, p, color, alpha, p.type === "petal" ? p.phase + t * p.spin : 0);
    });
    bctx.clearRect(0, 0, W, H);
    confetti = confetti.filter(p => p.life > 0 && p.y < H + 30);
    confetti.forEach(p => {
      p.vy += 260 * dt; p.vx *= 1 - 0.9 * dt; p.vy *= 1 - 0.9 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
      draw(bctx, p, p.color, Math.min(1, p.life), p.phase + t * p.spin * 3);
    });
    frame = requestAnimationFrame(tick);
  }
  function run() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (calm.matches || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function celebrate() {
    if (calm.matches) return;
    const colors = ["#C87585", "#D4AF78", "#F6E8D8", "#e0546f"];
    const wave = () => {
      for (let i = 0; i < 70; i++) {
        confetti.push({
          type: i % 5 === 0 ? "spark" : "heart", x: W / 2, y: H * 0.55,
          vx: rand(-380, 380), vy: rand(-650, -100), size: rand(5, 12),
          phase: rand(-0.6, 0.6), spin: rand(-0.6, 0.6), life: rand(2.5, 4.5),
          color: colors[i % colors.length]
        });
      }
    };
    wave();
    setTimeout(wave, 600);
  }
  function hearts(event, node) {
    if (calm.matches) return;
    const r = node.getBoundingClientRect();
    const x = event.clientX || r.left + r.width / 2, y = event.clientY || r.top + r.height / 2;
    const host = node.closest("dialog") || document.body;
    for (let i = 0; i < 6; i++) {
      const h = el("span", "pop", "♥");
      h.style.left = x - 8 + "px";
      h.style.top = y - 12 + "px";
      h.style.setProperty("--dx", rand(-60, 60) + "px");
      h.style.animationDelay = i * 40 + "ms";
      h.addEventListener("animationend", () => h.remove());
      host.append(h);
    }
  }

  /* gentle parallax on the background glow */
  addEventListener("pointermove", e => {
    if (calm.matches || e.pointerType !== "mouse") return;
    $(".glow").style.transform = `translate(${(e.clientX / W - 0.5) * 14}px, ${(e.clientY / H - 0.5) * 14}px)`;
  });

  resize();
  const types = ["heart", "petal", "petal", "spark", "spark"];
  drift = Array.from({ length: Math.min(45, Math.round(W / 12)) }, (_, i) => particle(types[i % types.length], true));
  addEventListener("resize", resize);
  calm.addEventListener?.("change", run);
  document.addEventListener("visibilitychange", () => {
    if (audio) {
      if (document.hidden) { resumeMusic = !audio.paused; audio.pause(); }
      else if (resumeMusic) { ctx?.resume(); audio.play().catch(() => setState(false)); }
    }
    run();
  });
  run();
})();
