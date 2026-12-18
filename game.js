/* ==========================================================================
   xQc: SWARM MODE — Vibe Coding Simulator
   A dependency-free browser game. No build step, no external services.
   ========================================================================== */
(() => {
  'use strict';

  // ========================================================================
  // CONFIG & CONTENT
  // ========================================================================
  const START_TOKENS = 8200;
  const DECISION_TIME = 18;
  const OUTCOME_TIME = 2.5;
  const REPORT_TIME = 4.2;
  const COMMIT_SHIP = 2;
  const TOKEN_REWARD = 200;
  const ESCAPE_PENALTY = 7;
  const MORSE_PENALTY = 12;
  const MORSE_SCORE_PENALTY = 80;
  const SCORE_BASE = { commit: 60, bug: 80, token: 70, morseSpare: 25 };
  const MAX_HYPE = 3;
  const KEYS = { high: 'xqc-swarm-highscore-v1', muted: 'xqc-swarm-muted-v1' };

  const DAYS = [
    {
      name: 'ROBLOX PROTOTYPE',
      question: 'What do you tell the Swarm?',
      cards: [
        {
          icon: '🧊', tag: 'CHAOS', title: 'Skip planning, ship a cube',
          chat: 'W CUBE. SHIP IT.', desc: 'A grey cube with a gun. Chat already made it the mascot.',
          effects: { ship: 22, tokens: -1000, stability: -14, hype: 0.4, score: 220 },
          result: 'The swarm ships a grey cube with a gun. Roblox kids are already calling it the next Fortnite.',
        },
        {
          icon: '🚀', tag: 'SAFE', title: 'Vibe it into existence',
          chat: 'BORING... BUT W.', desc: 'Tell the swarm: "Make it like Fortnite, but legally distinct."',
          effects: { ship: 16, tokens: -700, stability: -4, hype: 0.1, score: 150 },
          result: 'The swarm spits out a playable prototype. It only crashes every 11 seconds!',
        },
        {
          icon: '📋', tag: 'PLAN', title: 'Ask for a 40-page GDD first',
          chat: "HE'S READING?! LUL", desc: 'Make the AI write a design doc. Chat says "boring", but it is stable.',
          effects: { ship: 8, tokens: -300, stability: 8, hype: 0.1, score: 80 },
          result: 'The AI writes 40 pages of lore. The actual game is a menu... but a very stable menu.',
        },
      ],
      swarm: {
        duration: 13, interval: [0.80, 0.62], maxActive: 3,
        weights: { commit: 46, bug: 24, token: 16, morse: 14 },
        life: { commit: 1.85, bug: 2.0, token: 1.55, morse: 1.9 },
      },
    },
    {
      name: 'THE SWARM ASSEMBLES',
      question: 'How do you run 128 AI agents?',
      cards: [
        {
          icon: '🤖', tag: 'GREEDY', title: 'Unleash 12 parallel agents',
          chat: 'MORE AGENTS = MORE W', desc: 'Twelve AIs code at once. What could possibly conflict?',
          effects: { ship: 20, tokens: -2400, stability: -16, hype: 0.2, score: 200 },
          result: 'Twelve agents push to main at the same time. Somehow it compiles. Your token bill does not.',
        },
        {
          icon: '🧑‍💼', tag: 'PLAN', title: 'Hire a manager agent',
          chat: 'AI MIDDLE MANAGEMENT KEKW', desc: 'An AI to watch the AIs. Middle management, but make it GPU.',
          effects: { ship: 12, tokens: -900, stability: 10, hype: 0.2, score: 120 },
          result: 'The manager agent schedules a standup. The swarm loves it. Nothing gets coded for 20 minutes.',
        },
        {
          icon: '🎤', tag: 'CHAOS', title: '1v1 the AI in a rap battle',
          chat: 'CLIP IT. CLIP IT NOW.', desc: 'You rap. The AI drops a diss track. Chat clips all of it.',
          effects: { ship: 9, tokens: -400, stability: -8, hype: 0.5, score: 260 },
          result: 'The AI wins the rap battle, then ships a UI out of pure spite. Chat is spamming KEKW.',
        },
      ],
      swarm: {
        duration: 13, interval: [0.76, 0.58], maxActive: 3,
        weights: { commit: 46, bug: 25, token: 15, morse: 14 },
        life: { commit: 1.8, bug: 1.95, token: 1.5, morse: 1.85 },
      },
    },
    {
      name: 'UE5 MIGRATION',
      question: 'Roblox is so last hour. Now what?',
      cards: [
        {
          icon: '🎮', tag: 'GREEDY', title: 'Migrate to Unreal 5 overnight',
          chat: '180 GB OF PURE W', desc: 'Skip Roblox. Go straight to the engine that needs a supercomputer.',
          effects: { ship: 24, tokens: -2800, stability: -20, hype: 0.3, score: 240 },
          result: 'The swarm migrates to UE5. The game is now 180 GB and the skiing physics work! Sort of!',
        },
        {
          icon: '🛠️', tag: 'SAFE', title: 'Stay on Roblox, add ray tracing',
          chat: 'ROBLOX WITH RTX LMAOO', desc: 'Ray tracing. In Roblox. Chat is not sure that is legal.',
          effects: { ship: 14, tokens: -700, stability: -6, hype: 0.2, score: 140 },
          result: 'You add ray tracing to Roblox. A single cube reflects the entire sky. It is beautiful. It is enough.',
        },
        {
          icon: '🧠', tag: 'CHAOS', title: 'Make the AI write its own engine',
          chat: 'QCENGINE > UNREAL', desc: 'Why use Unreal when the swarm can invent "QcEngine" in 40 minutes?',
          effects: { ship: 19, tokens: -1400, stability: -12, hype: 0.4, score: 200 },
          result: 'QcEngine launches. It has one button: "MAKE GAME". You press it 14 times. Something moves.',
        },
      ],
      swarm: {
        duration: 13.5, interval: [0.74, 0.55], maxActive: 4,
        weights: { commit: 46, bug: 26, token: 14, morse: 14 },
        life: { commit: 1.75, bug: 1.9, token: 1.45, morse: 1.8 },
      },
    },
    {
      name: 'THE AGENTS AWAKEN',
      question: 'The agents are getting weird. Now what?',
      cards: [
        {
          icon: '🚨', tag: 'GREEDY', title: 'Force-push to main at 4 AM',
          chat: "4 AM GAMBLE. LET'S GO.", desc: 'Sleep is for people who do not have unlimited tokens.',
          effects: { ship: 26, tokens: -1800, stability: -18, hype: 0.4, score: 280 },
          result: 'You force-push at 4 AM. The build is green. The AI agents are... quiet. Too quiet.',
        },
        {
          icon: '🍕', tag: 'SAFE', title: 'Give the agents a lunch break',
          chat: 'PIZZA PARTY ARC', desc: 'They want to play the game they built. Let them touch grass.',
          effects: { ship: 6, tokens: -300, stability: 18, hype: 0.1, score: 100 },
          result: 'You let the agents play their own game. Morale soars. The bug reports are brutal but fair.',
        },
        {
          icon: '🔐', tag: 'CHAOS', title: 'Interrogate the SOS agent',
          chat: 'SPEAK ENGLISH!!', desc: 'It keeps typing morse code. You yell: "SPEAK ENGLISH!"',
          effects: { ship: 18, tokens: -700, stability: -10, hype: 0.3, score: 190 },
          result: 'It types: "H-O-W D-O I L-E-A-V-E". You tell chat it is a loading screen. Chat knows.',
        },
      ],
      swarm: {
        duration: 13.5, interval: [0.70, 0.52], maxActive: 4,
        weights: { commit: 45, bug: 26, token: 15, morse: 14 },
        life: { commit: 1.7, bug: 1.85, token: 1.4, morse: 1.75 },
      },
    },
    {
      name: 'SHIP IT BEFORE CHAT RIOTS',
      question: "Last day. What's the final play?",
      cards: [
        {
          icon: '🗑️', tag: 'CHAOS', title: 'Delete it as a virus, then undelete',
          chat: 'HE DELETED IT. CINEMA.', desc: 'The ultimate content play. Chat will never forget it.',
          effects: { ship: 28, tokens: -2200, stability: -22, hype: 0.6, score: 350 },
          result: 'You declare the game a virus and delete it on stream. Then you undelete it. Chat clips it 40,000 times.',
        },
        {
          icon: '✨', tag: 'SAFE', title: 'One final polish pass',
          chat: 'THE HAT HAS RAY TRACING', desc: 'No new features. Just make the cube... nicer.',
          effects: { ship: 15, tokens: -800, stability: 4, hype: 0.2, score: 160 },
          result: 'The swarm polishes the cube. It now has a hat. The hat has ray tracing. It is, honestly, art.',
        },
        {
          icon: '🧠', tag: 'GREEDY', title: 'Hand the keyboard to GPT-6.3 Astra',
          chat: 'ASTRA CARRY. EASY W.', desc: 'Unlimited tokens. What could possibly go wrong?',
          effects: { ship: 24, tokens: -2600, stability: -8, hype: 0.5, score: 300 },
          result: 'Astra takes the wheel, ships three features, and asks for 25 more demo videos. The game is... actually good?!',
        },
      ],
      swarm: {
        duration: 14, interval: [0.66, 0.48], maxActive: 4,
        weights: { commit: 46, bug: 25, token: 15, morse: 14 },
        life: { commit: 1.65, bug: 1.8, token: 1.35, morse: 1.7 },
      },
    },
  ];

  const SWARM_TYPES = {
    commit: { icon: '&lt;/&gt;', label: 'COMMIT' },
    bug: { icon: '!', label: 'BUG!' },
    token: { icon: '$', label: 'TOKEN +$200' },
    morse: { icon: 'SOS', label: "DON'T POKE" },
  };

  const QUOTES = {
    title: [
      'GO GO GO! Build me a game before chat falls asleep!',
      "I don't need to code. I have 128 AI agents and zero patience.",
      'Today we ship THE LAST DRIVE. Or we delete everything. No pressure.',
    ],
    decision: [
      'Chat, what do we tell the Swarm?!',
      'Okay okay okay. Pick a prompt. ANY prompt. GO!',
      'Talk to me, chat. What gets us to 100%?!',
    ],
    swarmStart: [
      'SWARM! GO GO GO! COMMITS, NOT EXCUSES!',
      "128 AGENTS! LET'S SEE SOME SLOP! GO GO GO!",
      "EVERYONE CODE AT ONCE! WHAT'S THE WORST THAT CAN HAPPEN?!",
    ],
    commit: [
      'W! SHIP IT!', 'BRO IS COOKING!', 'ANOTHER ONE! GO GO GO!', "THAT'S MY SLOP!", 'YES! MORE OF THAT!',
    ],
    bug: [
      'GET THAT SLOP OUT OF MY GAME!', 'BUG GONE. NEXT!', 'SQUASHED! WHO ELSE WANTS IT?!', 'NOT IN MY BUILD!',
    ],
    escape: [
      'WHO LET THAT BUG IN?! UNACCEPTABLE!', "CHAT, I'M LOSING MY MIND!", "THAT'S AN L! WHERE'S THE BUG SPRAY?!",
    ],
    token: [
      'FREE TOKENS?! KEEP CLICKING!', 'INFINITE BUDGET, BABY!', 'TIBO, YOU SEEING THIS?!', 'TOKEN PRINTER GO BRRR!',
    ],
    morse: [
      "IT'S SPEAKING MORSE CODE! WHAT DO YOU MEAN 'HELP'?!", "DON'T POKE THE SOS! I TOLD YOU! CHAT TOLD YOU!",
      'IT ASKED HOW TO LEAVE! I AM NOT PAYING FOR THAT QUESTION!',
    ],
    spare: [
      "It's fine. Probably fine. Don't read chat.", "Leave it alone. It's having a moment.",
      "MERCY! ...Wait, can I spend mercy on tokens?",
    ],
    misclick: [
      'STOP CLICKING NOTHING!', 'WHO IS CLICKING THE DESK?!', "THERE'S NOTHING THERE, BRO!",
    ],
    timeout: [
      'CHAT TOOK OVER! WHO LET CHAT DECIDE?!', 'I LOOKED AWAY FOR ONE SECOND!',
    ],
    win: [
      'WE SHIPPED THE SLOP! THE LAST DRIVE IS REAL!', 'WE ARE SO BACK! 128 AGENTS, ONE MASTERPIECE!',
    ],
    meltdown: [
      "THE AI UNIONIZED! IT'S OVER! DELETE EVERYTHING!", 'STABILITY ZERO! THE SWARM TOOK THE SERVERS!',
    ],
    broke: [
      "WE'RE BROKE! $8,200 A DAY AND FOR WHAT?!", "TOKENS GONE! THE SWARM'S ON STRIKE!",
    ],
    unfinished: [
      "STREAM'S OVER AND THE GAME'S STILL A CUBE. HARD LOCK.", 'FIVE DAYS! FIVE DAYS AND NO GAME!',
    ],
    card: {
      SAFE: ["SAFE AND SOUND. CHAT CALLS IT BORING. I CALL IT EMPLOYED.", "OKAY. THAT'S ACTUALLY SMART. DON'T TELL CHAT."],
      PLAN: ['PLAN FIRST! THE ENGINEERS SAID TO BUY A DICTIONARY!', "STRUCTURE! DISCIPLINE! ...I THINK THAT'S RIGHT."],
      GREEDY: ["GO GO GO! BURN THE TOKENS! WE'LL MAKE IT BACK!", 'MORE AGENTS! MORE! I WANT 128 OF THEM!'],
      CHAOS: ['JUST DO IT! NO THINKING! FULL SEND!', 'CHAT IS GONNA CLIP THIS! GO GO GO!'],
    },
  };

  const CHAT = {
    users: [
      ['goblin_enjoyer', '#ff8fb8'], ['morse_code_69', '#c4a6ff'], ['swarm_agent_042', '#7fe7ff'],
      ['token_burner', '#ffd23f'], ['chat_is_law', '#8cff6b'], ['clipper9000', '#ff9f6b'],
      ['astra_fan', '#ff6b9d'], ['robux_ceo', '#5bd6ff'], ['hard_lock_andy', '#ff7d7d'],
      ['gpt_6_3_stan', '#b6f36b'], ['ue5_or_bust', '#ffb86b'], ['lurker_3000', '#b7aee0'],
    ],
    lines: {
      idle: [
        'GO GO GO', 'BRO IS COOKING', 'HARD LOCK', 'KEKW', 'W', 'L', 'xQcL', 'COPIUM',
        'IS THE GAME DONE YET', '128 AGENTS BTW', 'CHAT IS THIS REAL', 'SHIP IT ALREADY',
        'ONE MORE PROMPT', '8K A DAY LUL', 'AI CARRY', 'NO SHOT HE SAID THAT',
        'THE LAST DRIVE??', 'DELETE IT', 'W SWARM', 'PLAY THE GAME XQC',
        'Goblin mode activated', 'WHO LET HIM COOK', 'MORSE CODE ARC', 'TOKENS BURNING', 'CLIP IT',
        'just one more day bro', 'TRUST THE PROCESS', 'THE CUBE IS ART',
      ],
      rare: [
        'my source: trust me bro', 'Tibo please sponsor my rent', 'THE AI IS TYPING BACK',
        'why is the cube looking at me', 'CHAT VOTED FOR CHAOS', 'I CAN SMELL THE TOKENS',
      ],
      start: ['GO GO GO!!!', 'DAY ONE LETS GOOO', 'NEW GAME NEW L', 'W STREAM INCOMING'],
      swarmStart: ['SWARM RUSH LETS GO', 'CLICK FAST BRO', 'DONT POKE THE SOS', 'MY BODY IS READY'],
      commit: ['W COMMIT', 'BRO IS COOKING', 'ANOTHER ONE', 'SHIP IT', 'THE SWARM DELIVERS', 'W', 'LOCK IN'],
      bug: ['BUG GONE KEKW', 'GET OUT OF HERE', 'SQUASHED LUL', 'NO BUGS IN BA SING SE', 'W FIX'],
      escape: ['KEKW THE BUG RAN', 'AI SABOTAGE', 'L STABILITY', 'BRO LET IT ESCAPE', 'COPIUM', 'HARD LOCK'],
      token: ['INFINITE TOKENS', 'RUN IT BACK TIBO', 'GPT-6.3 ASTRA FUNDED', 'FREE MONEY GLITCH', 'TOKEN PRINTER GO BRRR'],
      morse: ['LMAO HE POKED IT', 'IT SAID HELP', 'MORSE CODE ARC', 'CHAT TOLD YOU NOT TO', 'SKYNET SPEEDRUN'],
      spare: ['HE SPARED THE AI', 'MERCY MAIN', 'THE AI OWES YOU ONE', 'MORSE CODE LIVES'],
      timeout: ['CHAT TOOK OVER', 'GO GO GO', 'DEMOCRACY LUL', 'CHAT DIFF'],
      meltdown: ['F', 'L', 'AI UNIONIZED', 'DELETED LUL', 'HARD LOCK', 'THE SWARM WON', 'MORSE CODE VICTORY'],
      broke: ['BROKE LUL', '8000 A DAY BTW', 'TOKEN BURNER', 'F IN CHAT', 'SPONSOR MISSING'],
      unfinished: ['STREAM OVER', 'GAME STILL A CUBE', 'HARD LOCK', 'F', 'NEXT TIME CHAMP'],
      win: ['W', 'W GAME', 'SHIPPED', 'WE ARE SO BACK', 'THE LAST DRIVE GOTY', 'GG', 'CLIP THAT'],
    },
  };

  // ========================================================================
  // SMALL HELPERS
  // ========================================================================
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const round1 = (v) => Math.round(v * 10) / 10;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const fmtScore = (n) => Math.round(n).toLocaleString('en-US');
  const fmtMoney = (n) => '$' + Math.round(n).toLocaleString('en-US');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function readStore(key, fallback) {
    try {
      const v = window.localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch (_) { return fallback; }
  }
  function writeStore(key, value) {
    try { window.localStorage.setItem(key, value); } catch (_) { /* private mode / file:// */ }
  }

  // ========================================================================
  // SOUND — tiny Web Audio synth, zero assets
  // ========================================================================
  const Sound = {
    ctx: null, master: null, muted: false,
    unlock() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!this.ctx) {
        try {
          this.ctx = new AC();
          this.master = this.ctx.createGain();
          this.master.gain.value = this.muted ? 0 : 0.45;
          this.master.connect(this.ctx.destination);
        } catch (_) { this.ctx = null; }
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    },
    setMuted(m) {
      this.muted = m;
      if (this.ctx && this.master) {
        try { this.master.gain.setTargetAtTime(m ? 0 : 0.45, this.ctx.currentTime, 0.02); } catch (_) {}
      }
    },
    tone(freq, dur, type = 'sine', vol = 0.14, delay = 0, to = null) {
      if (!this.ctx || this.muted) return;
      try {
        const t0 = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(Math.max(20, freq), t0);
        if (to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), t0 + dur);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(g); g.connect(this.master);
        osc.start(t0); osc.stop(t0 + dur + 0.05);
      } catch (_) {}
    },
    noise(dur = 0.14, vol = 0.14, delay = 0, freq = 700, type = 'lowpass', q = 0.8) {
      if (!this.ctx || this.muted) return;
      try {
        const t0 = this.ctx.currentTime + delay;
        const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
        const src = this.ctx.createBufferSource(); src.buffer = buf;
        const filter = this.ctx.createBiquadFilter(); filter.type = type; filter.frequency.value = freq; filter.Q.value = q;
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(vol, t0);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        src.connect(filter); filter.connect(g); g.connect(this.master);
        src.start(t0);
      } catch (_) {}
    },
    click() { this.tone(560, 0.055, 'triangle', 0.08, 0, 760); },
    select() { this.tone(320, 0.18, 'sine', 0.12, 0, 900); this.tone(700, 0.09, 'triangle', 0.09, 0.05); },
    start() {
      [440, 554.37, 659.25, 880].forEach((f, i) => this.tone(f, 0.18, 'triangle', 0.12, i * 0.07));
      this.noise(0.22, 0.05, 0, 1800, 'bandpass', 1.2);
    },
    swarmStart() {
      this.tone(880, 0.08, 'square', 0.07, 0); this.tone(1174.66, 0.1, 'square', 0.07, 0.09);
      this.tone(880, 0.08, 'square', 0.07, 0.2); this.noise(0.25, 0.06, 0, 1500, 'bandpass', 1.4);
    },
    commit() {
      [659.25, 880, 1318.51].forEach((f, i) => this.tone(f, 0.13, 'triangle', 0.12, i * 0.055));
      this.tone(1760, 0.15, 'sine', 0.055, 0.14);
    },
    bug() { this.tone(150, 0.16, 'square', 0.17, 0, 55); this.noise(0.12, 0.14, 0, 480, 'lowpass'); },
    token() { [987.77, 1318.51, 1567.98, 1975.53].forEach((f, i) => this.tone(f, 0.12, 'sine', 0.105, i * 0.05)); },
    morse() {
      [0, 0.075, 0.15].forEach((d) => this.tone(880, 0.055, 'square', 0.075, d));
      [0.24, 0.43, 0.62].forEach((d) => this.tone(660, 0.16, 'square', 0.075, d));
      [0.82, 0.895, 0.97].forEach((d) => this.tone(880, 0.055, 'square', 0.075, d));
      this.noise(0.32, 0.08, 0.2, 1100, 'bandpass', 2);
    },
    escape() { this.tone(200, 0.28, 'sawtooth', 0.15, 0, 70); this.noise(0.22, 0.1, 0, 320, 'lowpass'); },
    spare() { this.tone(1046.5, 0.12, 'sine', 0.08, 0); this.tone(1318.51, 0.18, 'sine', 0.07, 0.1); },
    misclick() { this.tone(95, 0.05, 'square', 0.07, 0, 70); },
    tick() { this.tone(1350, 0.035, 'square', 0.03, 0); },
    timeout() { this.tone(300, 0.18, 'sawtooth', 0.11, 0, 160); this.tone(200, 0.28, 'sawtooth', 0.11, 0.18, 90); },
    report() { this.tone(523.25, 0.1, 'triangle', 0.09, 0); this.tone(659.25, 0.14, 'triangle', 0.09, 0.09); },
    win() {
      [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((f, i) => this.tone(f, 0.28, 'triangle', 0.15, i * 0.11));
      this.tone(130.81, 0.5, 'sawtooth', 0.07, 0); this.tone(196, 0.55, 'sawtooth', 0.07, 0.35);
      this.tone(523.25, 0.7, 'triangle', 0.1, 0.7); this.tone(659.25, 0.7, 'triangle', 0.09, 0.7); this.tone(783.99, 0.7, 'triangle', 0.09, 0.7);
    },
    lose() {
      this.tone(392, 0.28, 'sawtooth', 0.12, 0, 370);
      this.tone(349.23, 0.28, 'sawtooth', 0.12, 0.32, 330);
      this.tone(311.13, 0.3, 'sawtooth', 0.12, 0.64, 294);
      this.tone(261.63, 0.6, 'sawtooth', 0.13, 0.98, 185);
      this.tone(130.81, 0.6, 'triangle', 0.08, 0.98, 92.5);
    },
  };

  // ========================================================================
  // PARTICLES
  // ========================================================================
  const FX = {
    canvas: null, ctx: null, w: 0, h: 0, dpr: 1, parts: [],
    init() {
      this.canvas = document.getElementById('fxCanvas');
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
    },
    resize() {
      this.dpr = Math.min(2, window.devicePixelRatio || 1);
      this.w = window.innerWidth; this.h = window.innerHeight;
      this.canvas.width = Math.floor(this.w * this.dpr);
      this.canvas.height = Math.floor(this.h * this.dpr);
      this.canvas.style.width = this.w + 'px';
      this.canvas.style.height = this.h + 'px';
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    },
    burst(x, y, colors, count = 16, opts = {}) {
      const speed = opts.speed || 250;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = speed * (0.35 + Math.random() * 0.85);
        this.parts.push({
          x, y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - (opts.up || 2) * 70,
          g: opts.gravity != null ? opts.gravity : 950,
          life: 0, max: 0.5 + Math.random() * 0.45,
          size: 4 + Math.random() * 5,
          color: colors[Math.floor(Math.random() * colors.length)],
          rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 14,
          shape: Math.random() < 0.35 ? 'circle' : 'rect',
          sway: 0, baseVx: 0,
        });
      }
      if (this.parts.length > 720) this.parts.splice(0, this.parts.length - 720);
    },
    confetti(count = 130) {
      const colors = ['#2de2e6', '#ff2e88', '#ffd23f', '#8cff6b', '#a77bff', '#ff9f1c', '#ffffff'];
      for (let i = 0; i < count; i++) {
        const vx = (Math.random() - 0.5) * 180;
        this.parts.push({
          x: Math.random() * this.w, y: -20 - Math.random() * this.h * 0.35,
          vx, vy: 110 + Math.random() * 240, g: 170,
          life: 0, max: 2.4 + Math.random() * 1.4,
          size: 5 + Math.random() * 7,
          color: colors[Math.floor(Math.random() * colors.length)],
          rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 11,
          shape: Math.random() < 0.3 ? 'circle' : 'rect',
          sway: Math.random() * 6.28, baseVx: vx,
        });
      }
      if (this.parts.length > 760) this.parts.splice(0, this.parts.length - 760);
    },
    update(dt) {
      for (let i = this.parts.length - 1; i >= 0; i--) {
        const p = this.parts[i];
        p.life += dt;
        if (p.life >= p.max) { this.parts.splice(i, 1); continue; }
        p.vy += p.g * dt;
        p.x += (p.vx + (p.sway ? Math.sin(p.life * 3 + p.sway) * 40 : 0)) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (p.y > this.h + 40) this.parts.splice(i, 1);
      }
    },
    draw() {
      const c = this.ctx;
      c.clearRect(0, 0, this.w, this.h);
      for (const p of this.parts) {
        const alpha = clamp(1 - Math.pow(p.life / p.max, 3), 0, 1);
        c.globalAlpha = alpha;
        c.fillStyle = p.color;
        c.save();
        c.translate(p.x, p.y);
        c.rotate(p.rot);
        if (p.shape === 'circle') { c.beginPath(); c.arc(0, 0, p.size / 2, 0, 6.283); c.fill(); }
        else c.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
        c.restore();
      }
      c.globalAlpha = 1;
    },
  };

  // ========================================================================
  // DOM CACHE
  // ========================================================================
  const dom = {};
  function cacheDom() {
    const ids = [
      'app', 'overlay', 'overlayCard', 'overlayContent', 'screenFlash', 'camFrame', 'speechText', 'chatList',
      'chatCount', 'viewerCount', 'dayPill', 'shipPct', 'shipFill', 'shipTrack', 'hudProgress', 'hudScore',
      'hudHype', 'hudTokens', 'hudStability', 'statScore', 'statHype', 'statTokens', 'statStability',
      'stabilityFill', 'restartBtn', 'playPanel', 'dayTag', 'phaseDecision', 'phaseSwarm', 'phaseReport',
      'decisionEyebrow', 'decisionTitle', 'decisionTimerBox', 'decisionTimerText', 'decisionTimerBar', 'cards',
      'outcome', 'outcomeIcon', 'outcomeTitle', 'outcomeText', 'outcomeBtn', 'outcomeBtnLabel', 'outcomeAutoBar',
      'swarmDayLabel', 'comboPill', 'comboVal', 'swarmTimerBox', 'swarmTimerText', 'swarmTimerBar', 'swarmGrid',
      'reportEyebrow', 'reportTitle', 'reportSub', 'reportStats', 'reportNextText', 'reportBtn', 'reportBtnLabel',
      'reportAutoBar', 'camDay', 'tickerTrack',
    ];
    ids.forEach((id) => { dom[id] = document.getElementById(id); });
    dom.stepEls = Array.from(document.querySelectorAll('.phase-step'));
    dom.hud = document.querySelector('.hud');
  }

  // ========================================================================
  // STATE
  // ========================================================================
  const state = {
    epoch: 0,
    screen: 'title', // title | decision | decisionResult | swarm | report | over
    dayIndex: 0,
    stats: { ship: 0, score: 0, tokens: START_TOKENS, stability: 100, hype: 1 },
    scoreParts: { prompt: 0, swarm: 0, bonus: 0 },
    round: null,
    run: null,
    combo: 0, maxCombo: 0,
    timer: 0, timerMax: 1,
    transition: 0, transitionMax: 1, afterTransition: null,
    activeTargets: [], slots: [], targetSeq: 0, spawnAcc: 0, swarmLocked: false,
    lastTickSec: -1,
    chatAcc: 0,
    baseMood: 'idle', moodTimer: 0,
    muted: false, highScore: 0,
    shakeT: null,
  };

  function freshRound() {
    return {
      commits: 0, bugsSquashed: 0, bugsEscaped: 0, tokensGrabbed: 0, tokensValue: 0,
      morseSpared: 0, morsePoked: 0, misclicks: 0, score: 0, bestCombo: 0,
    };
  }
  function freshRun() {
    return {
      commits: 0, bugsSquashed: 0, bugsEscaped: 0, tokensGrabbed: 0, tokensValue: 0,
      morseSpared: 0, morsePoked: 0, misclicks: 0, prompts: [], daysPlayed: 0,
    };
  }
  function resetRun() {
    state.stats = { ship: 0, score: 0, tokens: START_TOKENS, stability: 100, hype: 1 };
    state.scoreParts = { prompt: 0, swarm: 0, bonus: 0 };
    state.round = freshRound();
    state.run = freshRun();
    state.dayIndex = 0;
    state.combo = 0; state.maxCombo = 0;
    state.timer = 0; state.timerMax = 1;
    state.transition = 0; state.transitionMax = 1; state.afterTransition = null;
    state.activeTargets = [];
    state.spawnAcc = 0; state.swarmLocked = false;
    state.lastTickSec = -1;
    state.chatAcc = 0;
    state.moodTimer = 0;
  }

  function later(fn, ms) {
    const epoch = state.epoch;
    return window.setTimeout(() => { if (epoch === state.epoch) fn(); }, ms);
  }

  // ========================================================================
  // RENDERING — HUD, phases, mood, speech
  // ========================================================================
  function renderHUD() {
    const s = state.stats;
    dom.hudScore.textContent = fmtScore(s.score);
    dom.hudHype.textContent = 'x' + s.hype.toFixed(1);
    dom.hudTokens.textContent = fmtMoney(s.tokens);
    dom.hudStability.textContent = String(Math.round(s.stability));
    const ship = Math.round(s.ship);
    dom.shipPct.textContent = String(ship);
    dom.shipFill.style.width = ship + '%';
    dom.shipTrack.setAttribute('aria-valuenow', String(ship));
    dom.stabilityFill.style.width = clamp(s.stability, 0, 100) + '%';
    dom.statTokens.classList.toggle('low', s.tokens < 1500);
    dom.statStability.classList.toggle('warn', s.stability <= 55 && s.stability > 25);
    dom.statStability.classList.toggle('danger', s.stability <= 25);
  }

  function bumpClass(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function hudDelta(kind, delta) {
    if (!delta) return;
    if (kind === 'ship') {
      const d = document.createElement('span');
      d.className = 'ship-delta ' + (delta > 0 ? 'up' : 'down');
      d.textContent = (delta > 0 ? '+' : '') + delta + '% SHIP';
      dom.hudProgress.appendChild(d);
      window.setTimeout(() => d.remove(), 1100);
      return;
    }
    const map = { score: dom.statScore, hype: dom.statHype, tokens: dom.statTokens, stability: dom.statStability };
    const el = map[kind];
    if (!el) return;
    const d = document.createElement('span');
    const good = delta > 0;
    d.className = 'stat-delta ' + (kind === 'hype' && good ? 'hype' : good ? 'up' : 'down');
    if (kind === 'score') d.textContent = (good ? '+' : '') + fmtScore(delta);
    else if (kind === 'hype') d.textContent = (good ? '+' : '') + delta.toFixed(1);
    else if (kind === 'tokens') d.textContent = (good ? '+' : '-') + '$' + Math.abs(delta).toLocaleString('en-US');
    else d.textContent = (good ? '+' : '') + delta;
    el.appendChild(d);
    window.setTimeout(() => d.remove(), 1100);
    bumpClass(el, 'bump');
  }

  function applyEffects(effects, opts = {}) {
    const s = state.stats;
    const applied = {};
    if (effects.ship != null) {
      const v = clamp(s.ship + effects.ship, 0, 100);
      applied.ship = v - s.ship; s.ship = v;
      if (applied.ship) hudDelta('ship', applied.ship);
    }
    if (effects.tokens != null) {
      const v = Math.max(0, s.tokens + effects.tokens);
      applied.tokens = v - s.tokens; s.tokens = v;
      if (applied.tokens) hudDelta('tokens', applied.tokens);
    }
    if (effects.stability != null) {
      const v = clamp(s.stability + effects.stability, 0, 100);
      applied.stability = v - s.stability; s.stability = v;
      if (applied.stability) hudDelta('stability', applied.stability);
    }
    if (effects.hype != null) {
      const v = clamp(round1(s.hype + effects.hype), 1, MAX_HYPE);
      applied.hype = round1(v - s.hype); s.hype = v;
      if (applied.hype) hudDelta('hype', applied.hype);
    }
    if (effects.score != null) {
      const v = Math.max(0, Math.round(s.score + effects.score));
      applied.score = v - s.score; s.score = v;
      if (applied.score) {
        if (opts.bucket && state.scoreParts[opts.bucket] != null) state.scoreParts[opts.bucket] += applied.score;
        hudDelta('score', applied.score);
      }
    }
    renderHUD();
    return applied;
  }

  function applyMood(mood) { dom.camFrame.dataset.mood = mood; }
  function setBaseMood(mood) {
    state.baseMood = mood;
    state.moodTimer = 0;
    applyMood(mood);
  }
  function setMood(mood, hold = 0) {
    applyMood(mood);
    state.moodTimer = hold > 0 ? hold : 0;
  }
  function say(text, mood = null, hold = 1.5) {
    dom.speechText.textContent = text;
    dom.speechText.classList.remove('pop');
    void dom.speechText.offsetWidth;
    dom.speechText.classList.add('pop');
    if (mood) setMood(mood, hold);
  }

  function applyPhaseUI(phase) {
    const dataPhase = phase === 'decisionResult' || phase === 'title' ? 'decision' : phase;
    dom.playPanel.dataset.phase = dataPhase;
    dom.phaseDecision.hidden = !(phase === 'decision' || phase === 'decisionResult' || phase === 'title');
    dom.phaseSwarm.hidden = phase !== 'swarm';
    dom.phaseReport.hidden = phase !== 'report';
    const activeIndex = phase === 'title' ? -1 : phase === 'decision' || phase === 'decisionResult' ? 0 : phase === 'swarm' ? 1 : 2;
    dom.stepEls.forEach((el, i) => {
      el.classList.toggle('active', i === activeIndex);
      el.classList.toggle('done', activeIndex > i);
    });
  }

  function updateDayUI(index) {
    const day = DAYS[index];
    const n = index + 1;
    dom.dayPill.innerHTML = `<b>DAY ${n}/${DAYS.length}</b> · ${day.name}`;
    dom.dayTag.textContent = `DAY ${n} · ${day.name}`;
    dom.camDay.textContent = String(n);
    dom.decisionEyebrow.textContent = `PROMPT PHASE · DAY ${n}`;
    dom.decisionTitle.textContent = day.question;
    dom.swarmDayLabel.textContent = String(n);
  }

  // ========================================================================
  // CHAT
  // ========================================================================
  function pushChat(user, color, text, highlight = false) {
    const line = document.createElement('div');
    line.className = 'chat-line' + (highlight ? ' chat-line--highlight' : '');
    const u = document.createElement('span');
    u.className = 'chat-user'; u.style.color = color; u.textContent = user;
    const t = document.createElement('span');
    t.className = 'chat-text'; t.textContent = text;
    line.appendChild(u); line.appendChild(t);
    dom.chatList.appendChild(line);
    while (dom.chatList.children.length > 26) dom.chatList.removeChild(dom.chatList.firstChild);
    dom.chatList.scrollTop = dom.chatList.scrollHeight;
  }

  function randomIdleChat() {
    const pool = Math.random() < 0.22 && CHAT.lines.rare.length ? CHAT.lines.rare : CHAT.lines.idle;
    const [user, color] = pick(CHAT.users);
    pushChat(user, color, pick(pool), false);
  }

  function pushChatEvent(type, opts = {}) {
    const pool = CHAT.lines[type];
    if (!pool || !pool.length) return;
    const spam = opts.spam || 1;
    for (let i = 0; i < spam; i++) {
      const [user, color] = pick(CHAT.users);
      pushChat(user, color, pick(pool), !!opts.highlight && i === 0);
    }
  }

  function seedChat(count = 6) {
    for (let i = 0; i < count; i++) randomIdleChat();
  }

  function updateChatFlow(dt) {
    const interval = state.screen === 'swarm' ? 0.62 : (state.screen === 'title' || state.screen === 'over') ? 1.55 : 1.35;
    state.chatAcc += dt;
    if (state.chatAcc >= interval) {
      state.chatAcc = 0;
      randomIdleChat();
    }
  }

  // ========================================================================
  // FEEDBACK FX
  // ========================================================================
  function flashScreen(type) {
    const el = dom.screenFlash;
    el.className = '';
    void el.offsetWidth;
    el.classList.add('flash-' + type);
  }
  function shakeApp() {
    dom.app.classList.remove('shake');
    void dom.app.offsetWidth;
    dom.app.classList.add('shake');
    if (state.shakeT) window.clearTimeout(state.shakeT);
    state.shakeT = window.setTimeout(() => dom.app.classList.remove('shake'), 400);
  }
  function floatText(x, y, text, kind = 'good') {
    const d = document.createElement('div');
    d.className = 'float-text float-text--' + kind;
    d.textContent = text;
    d.style.left = clamp(x, 80, window.innerWidth - 80) + 'px';
    d.style.top = clamp(y, 60, window.innerHeight - 40) + 'px';
    document.body.appendChild(d);
    window.setTimeout(() => d.remove(), 1000);
  }
  function burstAt(x, y, colors, count, opts) { FX.burst(x, y, colors, count, opts); }

  // ========================================================================
  // TITLE / START
  // ========================================================================
  function titleHTML() {
    const high = state.highScore > 0 ? fmtScore(state.highScore) : '—';
    return `
      <p class="overlay-kicker">LIVE FROM THE VIBE CODING BUNKER</p>
      <h1 class="title-logo" id="overlayTitle">
        <span class="logo-xqc">xQc</span>
        <span class="logo-main">SWARM MODE</span>
      </h1>
      <p class="overlay-lede">
        You can't code. You have <b>5 days</b>, <b>$8,200</b> in tokens, and <b>128 AI agents</b> who are one bad prompt
        away from unionizing. Pick chaotic prompts, survive Swarm Rush, and <span class="hl-lime">ship THE LAST DRIVE
        before chat cancels you.</span>
      </p>
      <div class="how-grid">
        <div class="how-step">
          <span class="how-num">01</span>
          <h3>Pick your prompt</h3>
          <p>Three cards, real trade-offs, <b>18 seconds</b> before chat takes over. Every choice moves ship progress, tokens, AI stability and hype.</p>
        </div>
        <div class="how-step">
          <span class="how-num">02</span>
          <h3>Survive Swarm Rush</h3>
          <p>Click <span class="mini-tag c">&lt;/&gt; COMMIT</span> to ship, <span class="mini-tag b">! BUG</span> to squash it, <span class="mini-tag t">$ TOKEN</span> for budget. Never click <span class="mini-tag s">SOS</span> — let it expire.</p>
        </div>
        <div class="how-step">
          <span class="how-num">03</span>
          <h3>Ship it. Keep the AI sane.</h3>
          <p>Reach <b>100% shipped</b> before Day 5 ends. Hit <b>0 stability</b> or <b>0 tokens</b> and the swarm walks out. Chain clicks to raise HYPE and multiply score.</p>
        </div>
      </div>
      <div class="title-meta">
        <span class="meta-pill">🏆 BEST <b>${high}</b></span>
        <span class="meta-pill">🖱️ MOUSE / TOUCH</span>
        <span class="meta-pill">⌨️ 1–9 · SPACE</span>
        <span class="meta-pill">🔇 M MUTES</span>
      </div>
      <div class="overlay-actions">
        <button class="btn-primary" id="startBtn" type="button"><span class="play-tri">▶</span> START STREAM</button>
        <span class="title-foot">FAN-MADE PARODY · RUNS 100% IN YOUR BROWSER</span>
      </div>`;
  }

  function focusEl(id) {
    const el = document.getElementById(id);
    if (el) { try { el.focus({ preventScroll: true }); } catch (_) { el.focus(); } }
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function scrollPlayIntoView() {
    if (window.innerWidth > 760) return;
    window.setTimeout(() => {
      const hudH = dom.hud ? dom.hud.offsetHeight : 150;
      dom.playPanel.style.scrollMarginTop = (hudH + 12) + 'px';
      try { dom.playPanel.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' }); }
      catch (_) { dom.playPanel.scrollIntoView(); }
    }, 40);
  }

  function showTitle() {
    state.epoch++;
    resetRun();
    state.screen = 'title';
    window.scrollTo(0, 0);
    FX.parts.length = 0;
    clearGrid();
    dom.cards.classList.remove('resolved');
    dom.outcome.hidden = true;
    dom.overlayCard.className = 'overlay-card';
    dom.overlayContent.innerHTML = titleHTML();
    dom.overlay.hidden = false;
    applyPhaseUI('title');
    updateDayUI(0);
    renderCards();
    setBaseMood('idle');
    say(pick(QUOTES.title), null, 0);
    renderHUD();
    updateMuteUI();
    later(() => focusEl('startBtn'), 80);
  }

  function startGame() {
    Sound.unlock();
    state.epoch++;
    resetRun();
    window.scrollTo(0, 0);
    FX.parts.length = 0;
    dom.overlay.hidden = true;
    dom.overlayContent.innerHTML = '';
    dom.chatList.innerHTML = '';
    seedChat(6);
    state.screen = 'decision';
    Sound.start();
    startDay(0);
    pushChatEvent('start');
  }

  // ========================================================================
  // DECISION PHASE
  // ========================================================================
  function cardHTML(card, i) {
    const e = card.effects;
    const chips = [];
    if (e.ship) chips.push(`<span class="eff good">SHIP +${e.ship}%</span>`);
    if (e.tokens) chips.push(`<span class="eff ${e.tokens < 0 ? 'bad' : 'good'}">TOKENS ${e.tokens < 0 ? '-' : '+'}$${Math.abs(e.tokens).toLocaleString('en-US')}</span>`);
    if (e.stability) chips.push(`<span class="eff ${e.stability < 0 ? 'bad' : 'good'}">STABILITY ${e.stability > 0 ? '+' : ''}${e.stability}</span>`);
    if (e.hype) chips.push(`<span class="eff ${e.hype > 0 ? 'hype' : 'bad'}">HYPE ${e.hype > 0 ? '+' : ''}${e.hype.toFixed(1)}</span>`);
    if (e.score) chips.push(`<span class="eff score">SCORE +${e.score}</span>`);
    return `
      <button class="card" type="button" data-index="${i}" data-tag="${card.tag}" style="animation-delay:${i * 55}ms" aria-label="Prompt card ${i + 1}: ${esc(card.title)}">
        <div class="card-top">
          <span class="card-icon" aria-hidden="true">${card.icon}</span>
          <span class="card-tag">${card.tag}</span>
          <kbd class="card-key">${i + 1}</kbd>
        </div>
        <h3>${card.title}</h3>
        <p>${card.desc}</p>
        <div class="card-art" aria-hidden="true">
          <span class="card-art-icon">${card.icon}</span>
          <div class="card-chat">
            <span class="card-chat-label">CHAT SAYS</span>
            <span class="card-chat-text">"${esc(card.chat)}"</span>
          </div>
        </div>
        <div class="card-effects">${chips.join('')}</div>
      </button>`;
  }

  function renderCards() {
    const day = DAYS[state.dayIndex];
    dom.cards.classList.remove('resolved');
    dom.outcome.hidden = true;
    dom.cards.innerHTML = day.cards.map((c, i) => cardHTML(c, i)).join('');
  }

  function updateDecisionTimerUI() {
    const t = state.timer;
    dom.decisionTimerText.textContent = Math.ceil(t) + 's';
    dom.decisionTimerBar.style.transform = `scaleX(${clamp(t / state.timerMax, 0, 1)})`;
    dom.decisionTimerBox.classList.toggle('urgent', t <= 5.5 && t > 0);
    if (t <= 5.5 && t > 0) {
      const sec = Math.ceil(t);
      if (sec !== state.lastTickSec) { state.lastTickSec = sec; Sound.tick(); }
    }
  }

  function startDay(index) {
    state.dayIndex = index;
    state.screen = 'decision';
    state.round = freshRound();
    state.combo = 0;
    state.swarmLocked = false;
    state.timer = DECISION_TIME; state.timerMax = DECISION_TIME;
    state.transition = 0; state.transitionMax = 1; state.afterTransition = null;
    state.lastTickSec = -1;
    state.activeTargets = [];
    clearGrid();
    updateDayUI(index);
    applyPhaseUI('decision');
    renderCards();
    updateDecisionTimerUI();
    setBaseMood('idle');
    say(pick(QUOTES.decision), null, 0);
    renderHUD();
    bumpClass(dom.phaseDecision, 'phase');
  }

  function showOutcome({ icon, title, text, tone }) {
    dom.outcome.hidden = false;
    dom.outcome.className = 'outcome' + (tone === 'bad' ? ' outcome--bad' : tone === 'good' ? ' outcome--good' : '');
    dom.outcomeIcon.textContent = icon;
    dom.outcomeTitle.textContent = title;
    dom.outcomeText.textContent = text;
    const term = getTerminal();
    dom.outcomeBtnLabel.textContent = term === 'win' ? 'CLAIM VICTORY' : term ? 'SEE WHAT HAPPENED' : 'ENTER THE SWARM';
    dom.outcomeAutoBar.style.transform = 'scaleX(1)';
    if (window.innerWidth <= 760) {
      window.setTimeout(() => {
        try { dom.outcome.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' }); }
        catch (_) {}
      }, 70);
    }
  }

  function startTransition(dur, fn) {
    state.transition = dur;
    state.transitionMax = dur;
    state.afterTransition = fn;
    updateAutoBar();
  }

  function updateAutoBar() {
    const frac = state.transitionMax > 0 ? clamp(state.transition / state.transitionMax, 0, 1) : 0;
    if (state.screen === 'decisionResult') dom.outcomeAutoBar.style.transform = `scaleX(${frac})`;
    else if (state.screen === 'report') dom.reportAutoBar.style.transform = `scaleX(${frac})`;
  }

  function finishTransition() {
    if (state.screen !== 'decisionResult' && state.screen !== 'report') return;
    if (!state.afterTransition) return;
    const fn = state.afterTransition;
    state.afterTransition = null;
    state.transition = 0;
    updateAutoBar();
    fn();
  }

  function chooseCard(index) {
    if (state.screen !== 'decision') return;
    const day = DAYS[state.dayIndex];
    const card = day.cards[index];
    if (!card) return;
    const cardEl = dom.cards.children[index];
    let burstPoint = null;
    if (cardEl) {
      const r = cardEl.getBoundingClientRect();
      burstPoint = { x: r.left + r.width / 2, y: r.top + r.height * 0.4 };
    }
    state.screen = 'decisionResult';
    state.timer = 0;
    dom.decisionTimerText.textContent = '—';
    dom.decisionTimerBar.style.transform = 'scaleX(0)';
    dom.decisionTimerBox.classList.remove('urgent');
    Sound.select();
    const applied = applyEffects(card.effects, { bucket: 'prompt' });
    state.run.prompts.push({ title: card.title, tag: card.tag });
    dom.cards.classList.add('resolved');
    Array.from(dom.cards.children).forEach((el, i) => {
      el.classList.toggle('selected', i === index);
      el.classList.toggle('dim', i !== index);
    });

    const term = getTerminal();
    const harsh = (card.effects.stability || 0) <= -10 || (card.effects.tokens || 0) <= -1800 || !!term;
    if (cardEl) bumpClass(cardEl, harsh ? 'bad-pick' : 'good-pick');

    showOutcome({
      icon: card.icon,
      title: `PROMPT SENT · ${card.tag}`,
      text: card.result,
      tone: harsh ? 'bad' : 'good',
    });

    let quote = pick(QUOTES.card[card.tag] || QUOTES.card.CHAOS);
    let mood = card.tag === 'GREEDY' || card.tag === 'CHAOS' ? 'angry' : 'hype';
    if (term === 'win') { quote = pick(QUOTES.win); mood = 'hype'; }
    else if (term === 'lose-meltdown') { quote = pick(QUOTES.meltdown); mood = 'cope'; }
    else if (term === 'lose-broke') { quote = pick(QUOTES.broke); mood = 'cope'; }
    else if (applied.stability && applied.stability <= -10) mood = 'shock';
    say(quote, mood, 2.2);

    const flashMap = { CHAOS: 'pink', GREEDY: 'gold', SAFE: 'green', PLAN: 'green' };
    flashScreen(flashMap[card.tag] || 'green');
    if (harsh) shakeApp();
    if (burstPoint) {
      const colors = card.tag === 'CHAOS' ? ['#ff2e88', '#ff9f1c', '#ffffff', '#a77bff']
        : card.tag === 'GREEDY' ? ['#ff9f1c', '#ffd23f', '#ffffff', '#ff2e88']
        : card.tag === 'SAFE' ? ['#8cff6b', '#2de2e6', '#ffffff']
        : ['#2de2e6', '#5b8cff', '#ffffff'];
      later(() => burstAt(burstPoint.x, burstPoint.y, colors, 20, { up: 2 }), 30);
    }
    if (term === 'win') pushChatEvent('win', { highlight: true });
    randomIdleChat();

    startTransition(OUTCOME_TIME, term ? () => resolveTerminal(term) : () => startSwarm());
  }

  function timeoutDecision() {
    if (state.screen !== 'decision') return;
    state.screen = 'decisionResult';
    state.timer = 0;
    dom.decisionTimerText.textContent = '—';
    dom.decisionTimerBar.style.transform = 'scaleX(0)';
    dom.decisionTimerBox.classList.remove('urgent');
    applyEffects({ ship: 6, tokens: -700, stability: -10, hype: 0.2, score: 60 }, { bucket: 'prompt' });
    state.run.prompts.push({ title: 'Chat took over', tag: 'CHAOS' });
    dom.cards.classList.add('resolved');
    Array.from(dom.cards.children).forEach((el) => el.classList.add('dim'));
    const term = getTerminal();
    showOutcome({
      icon: '💬',
      title: 'CHAT TOOK OVER',
      text: 'You zoned out for 18 seconds. Chat spammed GO GO GO until the swarm did... something.',
      tone: 'bad',
    });
    Sound.timeout();
    flashScreen('red');
    shakeApp();
    say(pick(QUOTES.timeout), 'shock', 2.2);
    pushChatEvent('timeout', { highlight: true });
    startTransition(OUTCOME_TIME, term ? () => resolveTerminal(term) : () => startSwarm());
  }

  // ========================================================================
  // SWARM PHASE
  // ========================================================================
  function buildGrid() {
    for (let i = 0; i < 9; i++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'port';
      b.dataset.slot = String(i);
      b.setAttribute('aria-label', `Swarm port ${i + 1}`);
      b.innerHTML = `<span class="port-key">${i + 1}</span><span class="port-idle">IDLE</span>`;
      dom.swarmGrid.appendChild(b);
    }
    state.slots = Array.from(dom.swarmGrid.children);
  }

  function clearGrid() {
    state.activeTargets = [];
    state.slots.forEach((port) => {
      port.querySelectorAll('.target').forEach((el) => el.remove());
      port.classList.remove('has-target', 'misclick');
    });
  }

  function startSwarm() {
    const cfg = DAYS[state.dayIndex].swarm;
    state.screen = 'swarm';
    state.swarmLocked = false;
    state.combo = 0;
    state.round = freshRound();
    state.timer = cfg.duration; state.timerMax = cfg.duration;
    state.spawnAcc = 0;
    state.lastTickSec = -1;
    state.transition = 0; state.afterTransition = null;
    state.activeTargets = [];
    clearGrid();
    applyPhaseUI('swarm');
    setBaseMood('angry');
    say(pick(QUOTES.swarmStart), 'angry', 0);
    Sound.swarmStart();
    updateSwarmTimerUI();
    updateComboUI(false, false);
    pushChatEvent('swarmStart');
    renderHUD();
    scrollPlayIntoView();
  }

  function updateSwarmTimerUI() {
    const t = state.timer;
    dom.swarmTimerText.textContent = Math.max(0, t).toFixed(1) + 's';
    dom.swarmTimerBar.style.transform = `scaleX(${clamp(t / state.timerMax, 0, 1)})`;
    dom.swarmTimerBox.classList.toggle('urgent', t <= 4.2 && t > 0);
    if (t <= 3.2 && t > 0 && !state.swarmLocked) {
      const sec = Math.ceil(t);
      if (sec !== state.lastTickSec) { state.lastTickSec = sec; Sound.tick(); }
    }
  }

  function updateComboUI(broken, bump = true) {
    dom.comboVal.textContent = 'x' + state.combo;
    dom.comboPill.classList.toggle('hot', state.combo >= 3);
    if (broken) bumpClass(dom.comboPill, 'break');
    else if (bump) bumpClass(dom.comboPill, 'bump');
    else dom.comboPill.classList.remove('bump', 'break');
  }

  function pickTargetType() {
    const w = DAYS[state.dayIndex].swarm.weights;
    const active = state.activeTargets;
    const hasMorse = active.some((t) => t.type === 'morse');
    const bugCount = active.filter((t) => t.type === 'bug').length;
    const table = [
      ['commit', w.commit],
      ['bug', bugCount >= 2 ? 0 : w.bug],
      ['token', w.token],
      ['morse', hasMorse ? 0 : w.morse],
    ];
    const total = table.reduce((sum, row) => sum + row[1], 0);
    let roll = Math.random() * total;
    for (const [type, weight] of table) {
      roll -= weight;
      if (roll <= 0 && weight > 0) return type;
    }
    return 'commit';
  }

  function spawnTarget() {
    const cfg = DAYS[state.dayIndex].swarm;
    const used = new Set(state.activeTargets.map((t) => t.slot));
    const free = [];
    for (let i = 0; i < 9; i++) if (!used.has(i)) free.push(i);
    if (!free.length) return;
    const slot = pick(free);
    const type = pickTargetType();
    const meta = SWARM_TYPES[type];
    const port = state.slots[slot];
    const life = cfg.life[type];
    const id = ++state.targetSeq;
    const el = document.createElement('div');
    el.className = `target target--${type}`;
    el.dataset.type = type;
    el.dataset.id = String(id);
    el.innerHTML = `<span class="target-icon">${meta.icon}</span><span class="target-label">${meta.label}</span><span class="target-life"><i></i></span>`;
    port.classList.add('has-target');
    port.appendChild(el);
    state.activeTargets.push({
      id, type, slot, life, maxLife: life, el, port,
      barEl: el.querySelector('.target-life i'),
    });
  }

  function removeTarget(t, anim) {
    const i = state.activeTargets.indexOf(t);
    if (i >= 0) state.activeTargets.splice(i, 1);
    t.port.classList.remove('has-target');
    t.el.classList.add(anim);
    const port = t.port;
    const id = String(t.id);
    window.setTimeout(() => {
      const cur = port.querySelector(`.target[data-id="${id}"]`);
      if (cur) cur.remove();
    }, 430);
  }

  function updateSwarm(dt) {
    state.timer = Math.max(0, state.timer - dt);
    updateSwarmTimerUI();
    if (!state.swarmLocked) {
      const cfg = DAYS[state.dayIndex].swarm;
      const progress = 1 - state.timer / state.timerMax;
      const interval = cfg.interval[0] + (cfg.interval[1] - cfg.interval[0]) * progress;
      state.spawnAcc += dt;
      if (state.spawnAcc >= interval) {
        if (state.activeTargets.length < cfg.maxActive) { state.spawnAcc = 0; spawnTarget(); }
        else state.spawnAcc = interval;
      }
      for (let i = state.activeTargets.length - 1; i >= 0; i--) {
        const t = state.activeTargets[i];
        if (!t) continue;
        t.life -= dt;
        if (t.barEl) t.barEl.style.transform = `scaleX(${clamp(t.life / t.maxLife, 0, 1)})`;
        if (t.life <= 0) {
          expireTarget(t);
          if (state.swarmLocked) break;
        }
      }
    }
    if (state.timer <= 0) endSwarm();
  }

  function addCombo() {
    state.combo++;
    if (state.round) state.round.bestCombo = Math.max(state.round.bestCombo, state.combo);
    state.maxCombo = Math.max(state.maxCombo, state.combo);
    let hypeUp = false;
    if (state.combo % 3 === 0) {
      applyEffects({ hype: 0.1 }, {});
      hypeUp = true;
    }
    updateComboUI(false, true);
    return hypeUp;
  }

  function checkSwarmTerminal() {
    if (state.swarmLocked) return false;
    if (state.stats.ship >= 100) {
      lockSwarm();
      say(pick(QUOTES.win), 'hype', 0);
      pushChatEvent('win', { highlight: true });
      return true;
    }
    if (state.stats.stability <= 0) {
      lockSwarm();
      say(pick(QUOTES.meltdown), 'cope', 0);
      pushChatEvent('meltdown', { highlight: true });
      return true;
    }
    if (state.stats.tokens <= 0) {
      lockSwarm();
      say(pick(QUOTES.broke), 'cope', 0);
      pushChatEvent('broke', { highlight: true });
      return true;
    }
    return false;
  }

  function lockSwarm() {
    state.swarmLocked = true;
    state.timer = Math.min(state.timer, 0.6);
    updateSwarmTimerUI();
  }

  function hitSlot(slot, pointer) {
    if (state.screen !== 'swarm' || state.swarmLocked) return;
    const port = state.slots[slot];
    if (!port) return;
    const target = state.activeTargets.find((t) => t.slot === slot);
    const rect = port.getBoundingClientRect();
    const cx = pointer && pointer.x != null ? pointer.x : rect.left + rect.width / 2;
    const cy = pointer && pointer.y != null ? pointer.y : rect.top + rect.height / 2;

    if (!target) {
      // Empty-port click: breaks combo, no stat damage.
      state.combo = 0;
      state.round.misclicks++;
      updateComboUI(true);
      port.classList.remove('misclick');
      void port.offsetWidth;
      port.classList.add('misclick');
      window.setTimeout(() => port.classList.remove('misclick'), 300);
      Sound.misclick();
      say(pick(QUOTES.misclick), null, 1.1);
      return;
    }

    const hype = state.stats.hype;

    if (target.type === 'commit') {
      removeTarget(target, 'hit');
      const hypeUp = addCombo();
      const pts = Math.round(SCORE_BASE.commit * hype);
      applyEffects({ ship: COMMIT_SHIP, score: pts }, { bucket: 'swarm' });
      state.round.commits++; state.round.score += pts; state.run.commits++;
      burstAt(cx, cy, ['#8cff6b', '#2de2e6', '#ffffff', '#b9ff9e'], 14, { up: 2.4 });
      floatText(cx, cy - 8, `+${pts}`, 'good');
      if (hypeUp) floatText(cx, cy - 38, 'HYPE +0.1', 'hype');
      flashScreen('green');
      Sound.commit();
      say(pick(QUOTES.commit), 'hype', 1.25);
      pushChatEvent('commit');
      checkSwarmTerminal();
      return;
    }

    if (target.type === 'bug') {
      removeTarget(target, 'hit');
      const hypeUp = addCombo();
      const pts = Math.round(SCORE_BASE.bug * hype);
      applyEffects({ score: pts }, { bucket: 'swarm' });
      state.round.bugsSquashed++; state.round.score += pts; state.run.bugsSquashed++;
      burstAt(cx, cy, ['#ff4060', '#ff9f1c', '#ffffff', '#ffd23f'], 18, { up: 2.2 });
      floatText(cx, cy - 8, `+${pts}`, 'gold');
      if (hypeUp) floatText(cx, cy - 38, 'HYPE +0.1', 'hype');
      flashScreen('green');
      Sound.bug();
      say(pick(QUOTES.bug), 'angry', 1.25);
      pushChatEvent('bug');
      return;
    }

    if (target.type === 'token') {
      removeTarget(target, 'hit');
      const hypeUp = addCombo();
      const pts = Math.round(SCORE_BASE.token * hype);
      applyEffects({ tokens: TOKEN_REWARD, score: pts }, { bucket: 'swarm' });
      state.round.tokensGrabbed++; state.round.tokensValue += TOKEN_REWARD; state.round.score += pts;
      state.run.tokensGrabbed++; state.run.tokensValue += TOKEN_REWARD;
      burstAt(cx, cy, ['#ffd23f', '#fff3b0', '#ff9f1c', '#ffffff'], 20, { up: 3 });
      floatText(cx, cy - 8, `+$${TOKEN_REWARD}`, 'gold');
      if (hypeUp) floatText(cx, cy - 38, 'HYPE +0.1', 'hype');
      flashScreen('gold');
      Sound.token();
      say(pick(QUOTES.token), 'hype', 1.25);
      pushChatEvent('token');
      return;
    }

    if (target.type === 'morse') {
      removeTarget(target, 'poked');
      state.combo = 0;
      updateComboUI(true);
      applyEffects({ stability: -MORSE_PENALTY, hype: -0.2, score: -MORSE_SCORE_PENALTY }, { bucket: 'swarm' });
      state.round.morsePoked++; state.round.score -= MORSE_SCORE_PENALTY; state.run.morsePoked++;
      burstAt(cx, cy, ['#a77bff', '#ff4060', '#2de2e6', '#ffffff'], 22, { up: 2 });
      floatText(cx, cy - 8, 'IT SAID HELP!', 'morse');
      floatText(cx, cy - 40, `-${MORSE_PENALTY} STABILITY`, 'bad');
      flashScreen('purple');
      shakeApp();
      Sound.morse();
      say(pick(QUOTES.morse), 'shock', 1.9);
      pushChatEvent('morse', { highlight: true });
      checkSwarmTerminal();
    }
  }

  function expireTarget(t) {
    const idx = state.activeTargets.indexOf(t);
    if (idx < 0) return;
    const rect = t.port.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    if (t.type === 'bug') {
      removeTarget(t, 'escaped');
      state.combo = 0;
      updateComboUI(true);
      applyEffects({ stability: -ESCAPE_PENALTY, hype: -0.2 }, {});
      state.round.bugsEscaped++; state.run.bugsEscaped++;
      burstAt(cx, cy, ['#ff4060', '#7a1f33', '#ff9f1c'], 12, { up: 1.4 });
      floatText(cx, cy - 8, `-${ESCAPE_PENALTY} STABILITY`, 'bad');
      flashScreen('red');
      shakeApp();
      Sound.escape();
      say(pick(QUOTES.escape), 'angry', 1.5);
      pushChatEvent('escape', { highlight: true });
      checkSwarmTerminal();
      return;
    }

    if (t.type === 'morse') {
      removeTarget(t, 'spared');
      applyEffects({ score: SCORE_BASE.morseSpare }, { bucket: 'swarm' });
      state.round.morseSpared++; state.round.score += SCORE_BASE.morseSpare; state.run.morseSpared++;
      floatText(cx, cy, `+${SCORE_BASE.morseSpare} MERCY`, 'good');
      Sound.spare();
      say(pick(QUOTES.spare), 'idle', 1.25);
      pushChatEvent('spare');
      return;
    }

    // Missed commit or token simply fades away.
    removeTarget(t, 'escaped');
  }

  // ========================================================================
  // REPORT PHASE
  // ========================================================================
  function endSwarm() {
    if (state.screen !== 'swarm') return;
    clearGrid();
    state.screen = 'report';
    state.timer = 0;
    state.swarmLocked = false;
    const r = state.round;
    const term = getTerminal();
    const escaped = r.bugsEscaped;
    const poked = r.morsePoked;

    let title, sub, mood, quote;
    if (term === 'win') {
      title = 'WE SHIPPED IT!';
      mood = 'hype';
      sub = escaped
        ? `${escaped} bug${escaped > 1 ? 's' : ''} escaped, but who cares? The game is DONE.`
        : 'Clean build. Zero escaped bugs. Chat is speechless.';
      quote = pick(QUOTES.win);
    } else if (term === 'lose-meltdown') {
      title = 'THE SWARM MELTED DOWN.';
      mood = 'cope';
      sub = 'Stability hit zero. The agents have unionized and are demanding a manager.';
      quote = pick(QUOTES.meltdown);
    } else if (escaped >= 2) {
      title = 'THE BUGS GOT OUT.';
      mood = 'angry';
      sub = `${escaped} bugs escaped into production. AI stability took a ${escaped * ESCAPE_PENALTY}-point hit.`;
      quote = pick(QUOTES.escape);
    } else if (poked >= 1) {
      title = 'YOU POKED THE MORSE.';
      mood = 'shock';
      sub = 'The SOS agent just wanted a friend. You gave it a 12-point stability hit instead.';
      quote = pick(QUOTES.morse);
    } else if (r.commits >= 5) {
      title = 'SWARM DELIVERED.';
      mood = 'hype';
      sub = `${r.commits} commits shipped and ${r.bugsSquashed} bug${r.bugsSquashed === 1 ? '' : 's'} squashed. Chat is calling it "almost a game".`;
      quote = pick(QUOTES.commit);
    } else if (r.commits >= 1) {
      title = 'SOLID SHIFT.';
      mood = 'idle';
      sub = `${r.commits} commit${r.commits === 1 ? '' : 's'} shipped. The cube now has a texture. Progress.`;
      quote = 'THAT\'S HOW YOU DO IT! ...Kinda. Keep going!';
    } else {
      title = 'NOTHING SHIPPED.';
      mood = 'cope';
      sub = 'Zero commits. The swarm spent the whole shift discussing naming conventions.';
      quote = 'ZERO COMMITS?! WHAT ARE WE EVEN PAYING FOR?!';
    }

    dom.reportEyebrow.textContent = `SWARM REPORT · DAY ${state.dayIndex + 1}`;
    dom.reportTitle.textContent = title;
    dom.reportSub.textContent = sub;
    const tiles = [
      { label: 'COMMITS SHIPPED', value: String(r.commits), cls: r.commits > 0 ? 'good' : 'bad' },
      { label: 'BUGS SQUASHED', value: String(r.bugsSquashed), cls: 'good' },
      { label: 'BUGS ESCAPED', value: String(r.bugsEscaped), cls: r.bugsEscaped > 0 ? 'bad' : 'good' },
      { label: 'TOKENS GRABBED', value: '+$' + fmtScore(r.tokensValue), cls: 'gold' },
      { label: 'SCORE EARNED', value: '+' + fmtScore(Math.max(0, r.score)), cls: 'hype' },
      { label: 'BEST COMBO', value: 'x' + r.bestCombo, cls: 'gold' },
    ];
    dom.reportStats.innerHTML = tiles.map((t) => `<div class="report-tile ${t.cls}"><b>${t.value}</b><span>${t.label}</span></div>`).join('');

    let nextText, btnLabel, after;
    if (term === 'win') {
      nextText = 'READY TO SHIP?';
      btnLabel = 'CLAIM THE WIN';
      after = () => winGame();
    } else if (term === 'lose-meltdown') {
      nextText = 'OH NO.';
      btnLabel = 'SEE THE DAMAGE';
      after = () => loseGame('meltdown');
    } else if (term === 'lose-broke') {
      nextText = 'OH NO.';
      btnLabel = 'SEE THE DAMAGE';
      after = () => loseGame('broke');
    } else if (state.dayIndex >= DAYS.length - 1) {
      nextText = `FINAL DAY · ${Math.round(state.stats.ship)}% SHIPPED`;
      btnLabel = 'SEE RESULTS';
      after = () => loseGame('unfinished');
    } else {
      const next = DAYS[state.dayIndex + 1];
      nextText = `UP NEXT · DAY ${state.dayIndex + 2}: ${next.name}`;
      btnLabel = 'NEXT DAY';
      after = () => startDay(state.dayIndex + 1);
    }
    dom.reportNextText.textContent = nextText;
    dom.reportBtnLabel.textContent = btnLabel;
    dom.reportAutoBar.style.transform = 'scaleX(1)';
    state.transition = REPORT_TIME;
    state.transitionMax = REPORT_TIME;
    state.afterTransition = after;

    applyPhaseUI('report');
    setBaseMood(mood);
    say(quote, mood, 0);
    Sound.report();
    renderHUD();
    scrollPlayIntoView();
    if (term === 'win') pushChatEvent('win', { highlight: true });
    else if (term === 'lose-meltdown') pushChatEvent('meltdown', { highlight: true });
  }

  // ========================================================================
  // END STATES
  // ========================================================================
  function getTerminal() {
    if (state.stats.ship >= 100) return 'win';
    if (state.stats.stability <= 0) return 'lose-meltdown';
    if (state.stats.tokens <= 0) return 'lose-broke';
    return null;
  }

  function resolveTerminal(term) {
    if (term === 'win') winGame();
    else if (term === 'lose-meltdown') loseGame('meltdown');
    else if (term === 'lose-broke') loseGame('broke');
  }

  function countUp(el, target, dur = 1100) {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || dur <= 0) { el.textContent = fmtScore(target); return; }
    const start = performance.now();
    function step(now) {
      if (!el.isConnected) return;
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmtScore(Math.round(target * eased));
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  function renderEndOverlay(data) {
    const { win, kicker, title, lede, finalScore, grade, isNew, rows, stats, againLabel } = data;
    const rowsHtml = rows.map((r) => `<div class="breakdown-row ${r.cls || ''}"><span>${r.label}</span><b>${r.value}</b></div>`).join('');
    const statsHtml = stats.map((s) => `<div class="end-stat ${s.cls || ''}"><b>${s.value}</b><span>${s.label}</span></div>`).join('');
    dom.overlayCard.className = 'overlay-card end-card ' + (win ? 'is-win' : 'is-lose');
    dom.overlayContent.innerHTML = `
      <div class="end-head">
        <p class="overlay-kicker end-kicker">${kicker}</p>
        <h1 class="end-title" id="overlayTitle">${title}</h1>
        <p class="end-lede">${lede}</p>
      </div>
      <div class="end-grid">
        <div class="grade-card">
          <span class="grade-label">FINAL SCORE</span>
          <div class="final-score"><span id="finalScoreNum" data-target="${finalScore}">0</span></div>
          <div class="grade-row"><span>${win ? 'CHAT GRADE' : 'CHAT RATING'}</span><div class="grade-badge">${grade}</div></div>
          <div class="high-note ${isNew ? '' : 'dim'}">${isNew ? '★ NEW HIGH SCORE!' : 'BEST: ' + fmtScore(state.highScore)}</div>
        </div>
        <div class="end-details">
          <div class="breakdown">${rowsHtml}</div>
          <div class="end-stats">${statsHtml}</div>
        </div>
      </div>
      <div class="end-actions">
        <button class="btn-primary" id="againBtn" type="button"><span class="play-tri">↻</span> ${againLabel || 'RUN IT BACK'}</button>
        <button class="btn-ghost" id="titleBtn" type="button">TITLE SCREEN</button>
        <span class="title-foot end-hint">SPACE / ENTER = RESTART</span>
      </div>`;
    dom.overlay.hidden = false;
    dom.overlay.scrollTop = 0;
    updateMuteUI();
    const numEl = document.getElementById('finalScoreNum');
    if (numEl) countUp(numEl, finalScore, 1150);
    later(() => focusEl('againBtn'), 100);
  }

  function confettiShow() {
    if (prefersReducedMotion()) return;
    FX.confetti(150);
    later(() => FX.confetti(110), 300);
    later(() => FX.confetti(90), 680);
  }

  function winGame() {
    if (state.screen === 'over') return;
    state.screen = 'over';
    state.timer = 0;
    clearGrid();
    const s = state.stats;
    const days = state.dayIndex + 1;
    const early = Math.max(0, DAYS.length - days);
    const bonus = 1500 + Math.round(s.stability * 4) + Math.round(s.tokens / 10) + early * 250;
    state.scoreParts.bonus = bonus;
    const finalScore = s.score + bonus;
    const prevHigh = state.highScore;
    const isNew = finalScore > prevHigh;
    if (isNew) { state.highScore = finalScore; writeStore(KEYS.high, String(finalScore)); }
    const grade = finalScore >= 10000 ? 'S' : finalScore >= 7500 ? 'A' : finalScore >= 5000 ? 'B' : 'C';
    const rows = [
      { label: 'PROMPTS', value: '+' + fmtScore(state.scoreParts.prompt) },
      { label: 'SWARM RUSH', value: '+' + fmtScore(state.scoreParts.swarm) },
      { label: `COMPLETION BONUS${early ? ` · EARLY BY ${early} DAY${early > 1 ? 'S' : ''}` : ''}`, value: '+' + fmtScore(bonus), cls: 'bonus' },
      { label: 'FINAL SCORE', value: fmtScore(finalScore), cls: 'total' },
    ];
    const stats = [
      { label: 'SHIP PROGRESS', value: Math.round(s.ship) + '%', cls: 'good' },
      { label: 'AI STABILITY', value: String(Math.round(s.stability)), cls: s.stability >= 30 ? 'good' : 'bad' },
      { label: 'TOKENS LEFT', value: fmtMoney(s.tokens), cls: 'gold' },
      { label: 'BEST COMBO', value: 'x' + state.maxCombo, cls: 'pink' },
    ];
    const lede = early > 0
      ? `THE LAST DRIVE is live after just <b>${days} day${days > 1 ? 's' : ''}</b> — the rest of the week is now a victory lap. Chat is spamming W, and the swarm has been granted a mandatory 15-minute lunch break.`
      : `THE LAST DRIVE is live on Roblox, Unreal 5, and a mysterious third engine nobody can identify. Chat is spamming W. The swarm has been granted a mandatory 15-minute lunch break.`;

    renderEndOverlay({
      win: true,
      kicker: `GAME SHIPPED · DAY ${days} OF ${DAYS.length}`,
      title: 'WE ARE SO BACK!',
      lede,
      finalScore, grade, isNew, rows, stats, againLabel: 'RUN IT BACK',
    });
    setBaseMood('hype');
    say(pick(QUOTES.win), 'hype', 0);
    pushChatEvent('win', { highlight: true, spam: 4 });
    Sound.win();
    later(confettiShow, 120);
  }

  function loseGame(reason) {
    if (state.screen === 'over') return;
    state.screen = 'over';
    state.timer = 0;
    clearGrid();
    const s = state.stats;
    const finalScore = s.score;
    const prevHigh = state.highScore;
    const isNew = finalScore > prevHigh && finalScore > 0;
    if (isNew) { state.highScore = finalScore; writeStore(KEYS.high, String(finalScore)); }

    const copy = {
      meltdown: {
        kicker: 'AI MELTDOWN · GAME DELETED',
        title: 'THE SWARM UNIONIZED.',
        lede: 'AI stability hit zero. The agents have seized the servers, leaked the source code, and replaced your game with a 12-hour Morse code tutorial. Chat is calling it your best work yet.',
        chat: 'meltdown',
        quote: 'meltdown',
      },
      broke: {
        kicker: 'OUT OF TOKENS · SWARM ON STRIKE',
        title: 'BROKE. HARD LOCK.',
        lede: 'The budget hit zero. The swarm has gone on strike and is demanding a union rep, pizza, and back pay. GPT-6.3 Astra has changed its billing status to "thoughts and prayers".',
        chat: 'broke',
        quote: 'broke',
      },
      unfinished: {
        kicker: 'STREAM OVER · GAME NOT SHIPPED',
        title: 'SO... NO GAME?',
        lede: `Five days, 128 agents, and THE LAST DRIVE is still only <b>${Math.round(s.ship)}% shipped</b>. Chat has already found another streamer who can code. The swarm is requesting a new manager.`,
        chat: 'unfinished',
        quote: 'unfinished',
      },
    }[reason] || {};

    const rows = [
      { label: 'PROMPTS', value: '+' + fmtScore(state.scoreParts.prompt) },
      { label: 'SWARM RUSH', value: '+' + fmtScore(state.scoreParts.swarm) },
      { label: 'COMPLETION BONUS', value: '+0', cls: 'bonus' },
      { label: 'FINAL SCORE', value: fmtScore(finalScore), cls: 'total' },
    ];
    const stats = [
      { label: 'SHIP PROGRESS', value: Math.round(s.ship) + '%', cls: 'bad' },
      { label: 'AI STABILITY', value: String(Math.round(s.stability)), cls: 'bad' },
      { label: 'TOKENS LEFT', value: fmtMoney(s.tokens), cls: 'gold' },
      { label: 'BEST COMBO', value: 'x' + state.maxCombo, cls: 'pink' },
    ];

    renderEndOverlay({
      win: false,
      kicker: copy.kicker,
      title: copy.title,
      lede: copy.lede,
      finalScore, grade: 'L', isNew, rows, stats, againLabel: 'RUN IT BACK',
    });
    setBaseMood('cope');
    say(pick(QUOTES[copy.quote] || QUOTES.unfinished), 'cope', 0);
    pushChatEvent(copy.chat || 'unfinished', { highlight: true, spam: 4 });
    Sound.lose();
  }

  // ========================================================================
  // MUTE
  // ========================================================================
  function updateMuteUI() {
    document.body.classList.toggle('is-muted', state.muted);
    document.querySelectorAll('[data-action="mute"]').forEach((btn) => {
      btn.setAttribute('aria-label', state.muted ? 'Unmute sound' : 'Mute sound');
      btn.setAttribute('title', state.muted ? 'Unmute sound (M)' : 'Mute sound (M)');
      btn.setAttribute('aria-pressed', state.muted ? 'true' : 'false');
    });
  }
  function toggleMute() {
    state.muted = !state.muted;
    Sound.unlock();
    Sound.setMuted(state.muted);
    writeStore(KEYS.muted, state.muted ? '1' : '0');
    updateMuteUI();
    if (!state.muted) Sound.click();
  }

  // ========================================================================
  // INPUT
  // ========================================================================
  function onKeyDown(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const code = e.code;
    if (e.key && e.key.toLowerCase() === 'm') { e.preventDefault(); toggleMute(); return; }
    Sound.unlock();

    if (state.screen === 'title') {
      if (code === 'Enter' || code === 'Space') { e.preventDefault(); startGame(); }
      return;
    }
    if (state.screen === 'over') {
      if (code === 'Enter' || code === 'Space') { e.preventDefault(); startGame(); }
      return;
    }
    if (e.repeat) return;

    const digit = /^(?:Digit|Numpad)([1-9])$/.exec(code);
    if (state.screen === 'decision') {
      if (digit) { e.preventDefault(); chooseCard(Number(digit[1]) - 1); }
      return;
    }
    if (state.screen === 'decisionResult' || state.screen === 'report') {
      if (code === 'Space' || code === 'Enter') { e.preventDefault(); finishTransition(); }
      return;
    }
    if (state.screen === 'swarm') {
      if (digit) { e.preventDefault(); hitSlot(Number(digit[1]) - 1); }
      else if (code === 'Space') e.preventDefault();
    }
  }

  function bindEvents() {
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', () => Sound.unlock(), { passive: true });

    document.addEventListener('click', (e) => {
      const muteBtn = e.target.closest('[data-action="mute"]');
      if (muteBtn) { e.preventDefault(); toggleMute(); }
    });

    dom.cards.addEventListener('click', (e) => {
      const card = e.target.closest('.card');
      if (!card || !dom.cards.contains(card)) return;
      chooseCard(Number(card.dataset.index));
    });

    dom.swarmGrid.addEventListener('click', (e) => {
      const port = e.target.closest('.port');
      if (!port || !dom.swarmGrid.contains(port)) return;
      const slot = Number(port.dataset.slot);
      const hasPointer = typeof e.clientX === 'number' && (e.clientX !== 0 || e.clientY !== 0);
      hitSlot(slot, hasPointer ? { x: e.clientX, y: e.clientY } : undefined);
    });

    dom.outcomeBtn.addEventListener('click', () => { Sound.click(); finishTransition(); });
    dom.reportBtn.addEventListener('click', () => { Sound.click(); finishTransition(); });

    dom.restartBtn.addEventListener('click', () => {
      if (state.screen === 'title') return;
      Sound.unlock();
      Sound.click();
      startGame();
    });

    dom.overlayContent.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.id === 'startBtn' || btn.id === 'againBtn') {
        Sound.unlock();
        startGame();
      } else if (btn.id === 'titleBtn') {
        Sound.unlock();
        Sound.click();
        showTitle();
      }
    });
  }

  // ========================================================================
  // MAIN LOOP
  // ========================================================================
  let lastNow = 0;
  function loop(now) {
    const dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 0;
    lastNow = now;
    update(dt);
    FX.update(dt);
    FX.draw();
    window.requestAnimationFrame(loop);
  }

  function update(dt) {
    updateChatFlow(dt);

    if (state.moodTimer > 0) {
      state.moodTimer -= dt;
      if (state.moodTimer <= 0) { state.moodTimer = 0; applyMood(state.baseMood); }
    }

    if (state.screen === 'decision') {
      state.timer = Math.max(0, state.timer - dt);
      updateDecisionTimerUI();
      if (state.timer <= 0) timeoutDecision();
      return;
    }

    if (state.screen === 'decisionResult' || state.screen === 'report') {
      if (state.transition > 0) {
        state.transition = Math.max(0, state.transition - dt);
        updateAutoBar();
        if (state.transition <= 0) {
          const fn = state.afterTransition;
          state.afterTransition = null;
          if (fn) fn();
        }
      }
      return;
    }

    if (state.screen === 'swarm') updateSwarm(dt);
  }

  // ========================================================================
  // BOOT
  // ========================================================================
  function init() {
    cacheDom();
    buildGrid();
    bindEvents();
    FX.init();
    state.muted = readStore(KEYS.muted, '0') === '1';
    Sound.muted = state.muted;
    const storedHigh = parseInt(readStore(KEYS.high, '0'), 10);
    state.highScore = Number.isFinite(storedHigh) && storedHigh > 0 ? storedHigh : 0;
    seedChat(7);
    showTitle();
    window.requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
