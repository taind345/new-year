/* ==========================================================================
   2026 — 2027 • Clean Winter Countdown
   - Autoplay Christmas Felt-Piano & Celesta Medley (with stereo hall reverb)
   - Smooth crossfade to ABBA "Happy New Year" Chorus at 00:00:00
   - Dual-layer 3D Volumetric Snowfall
   - Cinema-grade Grand Pyrotechnic Fireworks (6 authentic shell types)
   - Interactive 2.5D "Năm nay tớ đã..." 28-item Recap Checklist
   ========================================================================== */

const CONFIG = {
  // Tùy chọn tên người nhận (để trống "" để giữ lời chúc tự nhiên, hoặc truyền ?to=Ten)
  toName: "",

  // Đích đếm ngược (GMT+7)
  targetISO: "2027-01-01T00:00:00+07:00",

  // Nhạc nền Giáng Sinh tùy chọn (ví dụ "./christmas.mp3").
  // Để trống "" để dùng bản phối Felt Piano & Celesta Giáng Sinh (Silent Night + We Wish You a Merry Christmas).
  christmasMusicUrl: "",

  // Nhạc giao thừa lúc 00:00:00 (đã nối sẵn file ABBA gốc + tua đúng đoạn điệp khúc)
  newYearMusicUrl: "./happy-new-year.mp3",
  newYearStartSec: 46.8,

  // Lời nhắn hiện nhẹ nhàng lúc 00:00:00
  message:
    "Chúc năm 2027 thật nhiều niềm vui, ít deadline, ngủ đủ giấc và mọi điều tốt đẹp đều ghé tới nhé.",

  // Bảng "Năm nay tớ đã..."
  recapBadge: "2026 RECAP",
  recapItems: [
    "Thức trắng 24 giờ",
    "Thay đổi phong cách",
    "Nói yêu một ai đó",
    "Đi concert",
    'Nhận được 1 "bất ngờ" to lớn',
    "Đi chơi qua đêm",
    "Bỏ 1 thói quen xấu",
    "Xây dựng 1 thói quen tốt",
    "Có 1 công việc mới",
    "Nghe podcast",
    "Nhận những lời khen",
    "Sắp xếp lại phòng ngủ",
    "Có 1 buổi nói chuyện sâu sắc",
    "Đi du lịch với bạn",
    "Dám đi chơi 1 mình",
    "Nhận nuôi 1 em thú cưng",
    "Khóc vì hạnh phúc",
    "Vượt qua 1 nỗi sợ",
    "Nấu món ăn yêu thích",
    "Học 1 ngôn ngữ mới",
    "Rời bỏ ai đó",
    'Lên kế hoạch cho 1 ngày "lý tưởng"',
    "Tha thứ cho 1 ai đó",
    "Đọc xong 1 cuốn sách",
    "Viết 1 lá thư gửi ai đó",
    "Chuyển đến 1 nơi mới",
    "Giải quyết 1 mâu thuẫn trong quá khứ",
    "Quyên góp từ thiện",
  ],
};

/* ==========================================================================
   Helpers & Storage
   ========================================================================== */
const STORAGE_KEY_RECAP = "ny2027_recap_v1";

function safeGetStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function parseUrlParams() {
  const p = new URLSearchParams(window.location.search);
  const clean = (s, max) => (s ? s.trim().replace(/\s+/g, " ").slice(0, max) : "");
  return {
    to: clean(p.get("to"), 28),
    msg: clean(p.get("msg"), 200),
    demo: p.get("demo") === "1" || p.get("demo") === "true",
  };
}

/* ==========================================================================
   Starfield Background (subtle twinkling winter stars)
   ========================================================================== */
function initStars() {
  const container = document.getElementById("starsLayer");
  if (!container) return;
  const count = window.innerWidth < 680 ? 52 : 92;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "star";
    const size = 1 + Math.random() * 1.9;
    s.style.width = `${size.toFixed(1)}px`;
    s.style.height = `${size.toFixed(1)}px`;
    s.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    s.style.top = `${(Math.random() * 82).toFixed(2)}%`;
    s.style.setProperty("--dur", `${(2.8 + Math.random() * 4.5).toFixed(1)}s`);
    s.style.setProperty("--delay", `${(Math.random() * 4).toFixed(1)}s`);
    frag.appendChild(s);
  }
  container.appendChild(frag);
}

/* ==========================================================================
   AudioDirector:
   - Stereo Convolver Hall Reverb (warm, nostalgic studio piano sound)
   - Autoplay Christmas Medley (Silent Night + We Wish You a Merry Christmas)
   - Smooth crossfade to ABBA "Happy New Year" MP3 @ 46.8s at 00:00:00
   - Layered pyrotechnic launch/boom/crackle SFX mixed gently beneath music
   ========================================================================== */
class AudioDirector {
  constructor(onStatusChange) {
    this.onStatusChange = onStatusChange;
    this.ctx = null;
    this.reverbNode = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.phase = "christmas"; // "christmas" | "newyear"
    this.playing = false;
    this.awaitingGesture = false;

    this.xmasBus = null;
    this.xmasTimer = null;
    this.xmasNodes = new Set();
    this.xmasSongIdx = 0;
    this.xmasAudioEl = null;

    this.nyAudioEl = null;
    this.nyAudioFailed = false;
    this.nyFadeTimer = null;
    this.nyStartSec = Number(CONFIG.newYearStartSec) || 0;

    if (CONFIG.christmasMusicUrl && CONFIG.christmasMusicUrl.trim()) {
      this.xmasAudioEl = new Audio(CONFIG.christmasMusicUrl.trim());
      this.xmasAudioEl.loop = true;
      this.xmasAudioEl.preload = "auto";
      this.xmasAudioEl.volume = 0;
    }

    if (CONFIG.newYearMusicUrl && CONFIG.newYearMusicUrl.trim()) {
      this.nyAudioEl = new Audio(CONFIG.newYearMusicUrl.trim());
      this.nyAudioEl.preload = "auto";
      this.nyAudioEl.volume = 0;
      this.nyAudioEl.addEventListener("ended", () => {
        if (this.phase !== "newyear" || this.muted) return;
        this.seekAudio(this.nyAudioEl, this.nyStartSec).then(() => {
          this.nyAudioEl.play().catch(() => {});
        });
      });
      this.nyAudioEl.addEventListener("error", () => {
        this.nyAudioFailed = true;
      });
    }
  }

  emit() {
    if (!this.onStatusChange) return;
    let label = "Nhạc Giáng Sinh";
    if (this.muted) {
      label = "Đã tắt tiếng";
    } else if (this.awaitingGesture) {
      label = "Chạm bật nhạc";
    } else if (this.phase === "newyear") {
      label = "Happy New Year";
    } else {
      label = "Nhạc Giáng Sinh";
    }
    this.onStatusChange({
      playing: this.playing && !this.muted,
      muted: this.muted,
      awaitingGesture: this.awaitingGesture,
      label,
    });
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx && !this.noiseBuffer) {
      const len = Math.floor(this.ctx.sampleRate * 1.4);
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.ctx && !this.reverbNode) {
      this.reverbNode = this.createHallReverb(this.ctx, 2.2, 2.4);
      this.reverbNode.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  createHallReverb(ctx, seconds = 2.2, decay = 2.4) {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        const white = (Math.random() * 2 - 1) * env;
        // Soft low-pass damping for cozy warm hall tail
        lp = lp * 0.72 + white * 0.28;
        data[i] = lp * 0.55;
      }
    }
    const conv = ctx.createConvolver();
    conv.buffer = impulse;
    return conv;
  }

  seekAudio(el, sec) {
    return new Promise((resolve) => {
      const apply = () => {
        try {
          const max = Number.isFinite(el.duration) ? Math.max(0, el.duration - 1) : sec;
          el.currentTime = Math.min(sec, max);
        } catch {
          // ignore
        }
        resolve();
      };
      if (el.readyState >= 1) {
        apply();
      } else {
        const onReady = () => {
          el.removeEventListener("loadedmetadata", onReady);
          el.removeEventListener("error", onErr);
          apply();
        };
        const onErr = () => {
          el.removeEventListener("loadedmetadata", onReady);
          el.removeEventListener("error", onErr);
          resolve();
        };
        el.addEventListener("loadedmetadata", onReady, { once: true });
        el.addEventListener("error", onErr, { once: true });
      }
    });
  }

  fadeVolume(el, from, to, durationMs, onDone) {
    if (this.nyFadeTimer) clearInterval(this.nyFadeTimer);
    const stepMs = 30;
    const steps = Math.max(1, Math.round(durationMs / stepMs));
    let i = 0;
    el.volume = from;
    this.nyFadeTimer = setInterval(() => {
      i += 1;
      const t = Math.min(1, i / steps);
      el.volume = Number((from + (to - from) * t).toFixed(3));
      if (t >= 1) {
        clearInterval(this.nyFadeTimer);
        this.nyFadeTimer = null;
        if (onDone) onDone();
      }
    }, stepMs);
  }

  /* ----------------------------------------------------------------------
     Built-in Studio Felt Piano & Celesta Christmas Medley
     ---------------------------------------------------------------------- */
  registerXmasNode(node) {
    this.xmasNodes.add(node);
    node.onended = () => this.xmasNodes.delete(node);
  }

  playFeltPiano(ctx, bus, midi, startTime, duration, velocity = 0.14) {
    const freq = midiToFreq(midi);

    const osc1 = ctx.createOscillator();
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, startTime);

    const osc2 = ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(Math.min(3400, freq * 5.2), startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(520, freq * 1.9), startTime + Math.min(duration, 1.2));

    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.0001, startTime);
    g1.gain.linearRampToValueAtTime(velocity, startTime + 0.018);
    g1.gain.exponentialRampToValueAtTime(velocity * 0.42, startTime + Math.min(0.45, duration * 0.45));
    g1.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.45);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, startTime);
    g2.gain.linearRampToValueAtTime(velocity * 0.22, startTime + 0.012);
    g2.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(0.55, duration * 0.7));

    osc1.connect(g1);
    osc2.connect(g2);
    g1.connect(filter);
    g2.connect(filter);
    filter.connect(bus);

    this.registerXmasNode(osc1);
    this.registerXmasNode(osc2);
    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.5);
    osc2.stop(startTime + Math.min(0.6, duration + 0.1));
  }

  playCelestaSparkle(ctx, bus, midi, startTime, duration, velocity = 0.05) {
    const freq = midiToFreq(midi + 12);
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(velocity, startTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.35);
    osc.connect(g);
    g.connect(bus);
    this.registerXmasNode(osc);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.4);
  }

  getSilentNightScore() {
    // Key of C Major, 3/4 waltz, textbook melody
    const beat = 0.62;
    const bars = [
      { chord: [48, 55, 60], notes: [[67, 0, 1.5], [69, 1.5, 0.5], [67, 2, 1]] }, // Si-lent night
      { chord: [48, 55, 60], notes: [[64, 0, 2.8]] },
      { chord: [48, 55, 60], notes: [[67, 0, 1.5], [69, 1.5, 0.5], [67, 2, 1]] }, // ho-ly night
      { chord: [48, 55, 60], notes: [[64, 0, 2.8]] },
      { chord: [43, 50, 59], notes: [[74, 0, 2], [74, 2, 1]] }, // All is calm
      { chord: [43, 53, 59], notes: [[71, 0, 2.8]] },
      { chord: [48, 55, 60], notes: [[72, 0, 2], [72, 2, 1]] }, // all is bright
      { chord: [48, 55, 60], notes: [[67, 0, 2.8]] },
      { chord: [41, 53, 57], notes: [[69, 0, 2], [69, 2, 1]] }, // Round yon vir-
      { chord: [41, 53, 57], notes: [[72, 0, 1.5], [71, 1.5, 0.5], [69, 2, 1]] }, // gin mo-ther
      { chord: [48, 55, 60], notes: [[67, 0, 1.5], [69, 1.5, 0.5], [67, 2, 1]] }, // and child
      { chord: [48, 55, 60], notes: [[64, 0, 2.8]] },
      { chord: [41, 53, 57], notes: [[69, 0, 2], [69, 2, 1]] }, // Ho-ly in-
      { chord: [41, 53, 57], notes: [[72, 0, 1.5], [71, 1.5, 0.5], [69, 2, 1]] }, // fant so ten-
      { chord: [48, 55, 60], notes: [[67, 0, 1.5], [69, 1.5, 0.5], [67, 2, 1]] }, // der and mild
      { chord: [48, 55, 60], notes: [[64, 0, 2.8]] },
      { chord: [43, 50, 59], notes: [[74, 0, 2], [74, 2, 1]] }, // Sleep in hea-
      { chord: [43, 53, 59], notes: [[77, 0, 1.5], [74, 1.5, 0.5], [71, 2, 1]] }, // ven-ly peace
      { chord: [48, 55, 64], notes: [[72, 0, 2.8]] },
      { chord: [48, 55, 64], notes: [[76, 0, 2.8]] },
      { chord: [48, 55, 60], notes: [[72, 0, 1], [67, 1, 1], [64, 2, 1]] }, // Sleep in hea-
      { chord: [43, 53, 59], notes: [[67, 0, 1.5], [65, 1.5, 0.5], [62, 2, 1]] }, // ven-ly peace
      { chord: [48, 55, 60], notes: [[60, 0, 3.8]] },
    ];
    return { beat, bars };
  }

  getMerryChristmasScore() {
    // Key of G Major, 3/4 cozy waltz, textbook melody
    const beat = 0.48;
    const bars = [
      { chord: [43, 50, 55], notes: [[62, 0, 1], [67, 1, 1], [67, 2, 0.5], [69, 2.5, 0.5]] },
      { chord: [48, 55, 60], notes: [[67, 0, 0.5], [66, 0.5, 0.5], [64, 1, 1], [64, 2, 1]] },
      { chord: [45, 52, 57], notes: [[64, 0, 1], [69, 1, 1], [69, 2, 0.5], [71, 2.5, 0.5]] },
      { chord: [50, 57, 62], notes: [[69, 0, 0.5], [67, 0.5, 0.5], [66, 1, 1], [62, 2, 1]] },
      { chord: [47, 54, 59], notes: [[62, 0, 1], [71, 1, 1], [71, 2, 0.5], [72, 2.5, 0.5]] },
      { chord: [48, 55, 60], notes: [[71, 0, 0.5], [69, 0.5, 0.5], [67, 1, 1], [64, 2, 1]] },
      { chord: [45, 50, 57], notes: [[62, 0, 0.5], [62, 0.5, 0.5], [64, 1, 1], [69, 2, 1]] },
      { chord: [50, 57, 62], notes: [[66, 0, 1.5], [67, 1.5, 1.5]] },
      { chord: [43, 50, 55], notes: [[67, 0, 2.4]] },
    ];
    return { beat, bars };
  }

  scheduleNextXmasSong() {
    if (this.phase !== "christmas" || this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;

    if (!this.xmasBus) {
      this.xmasBus = ctx.createGain();
      this.xmasBus.gain.setValueAtTime(0.0001, ctx.currentTime);
      this.xmasBus.gain.linearRampToValueAtTime(0.75, ctx.currentTime + 0.9);

      const dry = ctx.createGain();
      dry.gain.value = 0.72;
      const wet = ctx.createGain();
      wet.gain.value = 0.55;

      this.xmasBus.connect(dry);
      dry.connect(ctx.destination);
      this.xmasBus.connect(wet);
      wet.connect(this.reverbNode);
    }

    const score =
      this.xmasSongIdx % 2 === 0
        ? this.getSilentNightScore()
        : this.getMerryChristmasScore();
    this.xmasSongIdx += 1;

    const { beat, bars } = score;
    const barLen = beat * 3;
    const t0 = ctx.currentTime + 0.08;

    bars.forEach((bar, bIdx) => {
      const barStart = t0 + bIdx * barLen;
      // Gentle left-hand waltz accompaniment (bass + soft chord pulses)
      this.playFeltPiano(ctx, this.xmasBus, bar.chord[0], barStart, barLen * 0.96, 0.085);
      this.playFeltPiano(ctx, this.xmasBus, bar.chord[1], barStart + beat, beat * 1.15, 0.048);
      this.playFeltPiano(ctx, this.xmasBus, bar.chord[2], barStart + beat * 2, beat * 1.1, 0.045);

      // Right-hand melody + delicate celesta sparkle
      bar.notes.forEach(([midi, startBeat, durBeats]) => {
        const noteTime = barStart + startBeat * beat;
        const noteDur = durBeats * beat;
        this.playFeltPiano(ctx, this.xmasBus, midi, noteTime, noteDur, 0.13);
        if (durBeats >= 1.5) {
          this.playCelestaSparkle(ctx, this.xmasBus, midi, noteTime, noteDur, 0.036);
        }
      });
    });

    const totalMs = (bars.length * barLen + 1.1) * 1000;
    this.xmasTimer = setTimeout(() => {
      if (this.phase === "christmas" && !this.muted) {
        this.scheduleNextXmasSong();
      }
    }, totalMs);
  }

  stopChristmas(fadeMs = 600) {
    if (this.xmasTimer) {
      clearTimeout(this.xmasTimer);
      this.xmasTimer = null;
    }
    if (this.xmasAudioEl) {
      this.xmasAudioEl.pause();
      this.xmasAudioEl.volume = 0;
    }
    if (this.xmasBus && this.ctx) {
      const bus = this.xmasBus;
      this.xmasBus = null;
      const now = this.ctx.currentTime;
      try {
        bus.gain.cancelScheduledValues(now);
        bus.gain.setValueAtTime(bus.gain.value, now);
        bus.gain.exponentialRampToValueAtTime(0.0001, now + fadeMs / 1000);
      } catch {
        // ignore
      }
      setTimeout(() => {
        this.xmasNodes.forEach((n) => {
          try {
            n.stop();
          } catch {
            // already stopped
          }
        });
        this.xmasNodes.clear();
        try {
          bus.disconnect();
        } catch {
          // ignore
        }
      }, fadeMs + 60);
    }
  }

  async startChristmas() {
    this.phase = "christmas";
    if (this.muted) {
      this.playing = false;
      this.emit();
      return false;
    }
    if (this.nyAudioEl) {
      this.nyAudioEl.pause();
      this.nyAudioEl.volume = 0;
    }

    if (this.xmasAudioEl) {
      try {
        await this.xmasAudioEl.play();
        this.fadeVolume(this.xmasAudioEl, 0, 0.72, 700);
        this.playing = true;
        this.awaitingGesture = false;
        this.emit();
        return true;
      } catch {
        this.playing = false;
        this.awaitingGesture = true;
        this.emit();
        return false;
      }
    }

    const ctx = this.ensureContext();
    if (!ctx) return false;
    try {
      await ctx.resume();
    } catch {
      // blocked until gesture
    }
    if (ctx.state !== "running") {
      this.playing = false;
      this.awaitingGesture = true;
      this.emit();
      return false;
    }

    if (this.xmasTimer) clearTimeout(this.xmasTimer);
    this.playing = true;
    this.awaitingGesture = false;
    this.scheduleNextXmasSong();
    this.emit();
    return true;
  }

  async switchToNewYear() {
    this.phase = "newyear";
    this.stopChristmas(800);

    if (this.muted) {
      this.playing = false;
      this.emit();
      return false;
    }

    if (this.nyAudioEl && !this.nyAudioFailed) {
      try {
        await this.seekAudio(this.nyAudioEl, this.nyStartSec);
        await this.nyAudioEl.play();
        this.fadeVolume(this.nyAudioEl, 0, 0.88, 700);
        this.playing = true;
        this.awaitingGesture = false;
        this.emit();
        return true;
      } catch (err) {
        if (err && err.name === "NotAllowedError") {
          this.playing = false;
          this.awaitingGesture = true;
          this.emit();
          return false;
        }
        this.nyAudioFailed = true;
      }
    }

    // Fallback: keep festive reverb chime if MP3 unavailable
    this.playing = false;
    this.emit();
    return false;
  }

  async tryAutoplay() {
    if (this.phase === "newyear") return this.switchToNewYear();
    return this.startChristmas();
  }

  async unlockFromGesture() {
    if (this.muted) return;
    if (this.playing && !this.awaitingGesture) return;
    await this.tryAutoplay();
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopChristmas(250);
      if (this.nyAudioEl) this.nyAudioEl.pause();
      if (this.nyFadeTimer) clearInterval(this.nyFadeTimer);
      this.playing = false;
      this.awaitingGesture = false;
      this.emit();
    } else {
      this.tryAutoplay();
    }
  }

  /* Soft subtle UI + realistic distant firework SFX */
  playTick() {
    if (this.muted || !this.ctx || this.ctx.state !== "running" || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1750;
    filter.Q.value = 2;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.025, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.ctx.destination);
    src.start(now, Math.random() * 0.5, 0.04);
  }

  playPenTick(checked) {
    if (this.muted || !this.ctx || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(checked ? 660 : 390, now);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.032, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  playLaunch() {
    if (this.muted || !this.ctx || this.ctx.state !== "running" || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(480, now);
    filter.frequency.exponentialRampToValueAtTime(2400, now + 0.42);
    filter.Q.value = 3.4;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.018, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.ctx.destination);
    src.start(now, Math.random() * 0.4, 0.48);
  }

  playBoom(intensity = 1) {
    if (this.muted || !this.ctx || this.ctx.state !== "running" || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const vol = Math.min(1, Math.max(0.45, intensity));

    // Sub-bass resonant sky thump
    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(108 * (0.88 + Math.random() * 0.24), now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.58);
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(0.0001, now);
    og.gain.linearRampToValueAtTime(0.11 * vol, now + 0.012);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 0.68);
    osc.connect(og);
    og.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.72);

    // Wide hall air-burst + cascading crackle
    const burst = this.ctx.createBufferSource();
    burst.buffer = this.noiseBuffer;
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(420, now);
    lp.frequency.exponentialRampToValueAtTime(140, now + 0.72);
    const bg = this.ctx.createGain();
    bg.gain.setValueAtTime(0.0001, now);
    bg.gain.linearRampToValueAtTime(0.08 * vol, now + 0.01);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
    burst.connect(lp);
    lp.connect(bg);
    bg.connect(this.reverbNode || this.ctx.destination);
    burst.start(now, Math.random() * 0.2, 0.78);

    // Delicate high crackles
    for (let i = 0; i < 4; i++) {
      const cr = this.ctx.createBufferSource();
      cr.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 3100 + Math.random() * 2400;
      bp.Q.value = 1.8;
      const cg = this.ctx.createGain();
      const d = 0.14 + i * 0.09 + Math.random() * 0.05;
      cg.gain.setValueAtTime(0.0001, now + d);
      cg.gain.linearRampToValueAtTime(0.018 * vol, now + d + 0.004);
      cg.gain.exponentialRampToValueAtTime(0.0001, now + d + 0.05);
      cr.connect(bp);
      bp.connect(cg);
      cg.connect(this.ctx.destination);
      cr.start(now + d, Math.random() * 0.5, 0.06);
    }
  }
}

/* ==========================================================================
   Dual-Layer 3D Volumetric Snowfall Engine
   ========================================================================== */
class Snow3DEngine {
  constructor(bgCanvas, fgCanvas) {
    this.bgCanvas = bgCanvas;
    this.fgCanvas = fgCanvas;
    this.bgCtx = bgCanvas ? bgCanvas.getContext("2d") : null;
    this.fgCtx = fgCanvas ? fgCanvas.getContext("2d") : null;
    this.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.pointerX = 0;
    this.targetPointerX = 0;
    this.time = 0;
    this.flakes = [];

    this.crystalSprite = this.createCrystalSprite(56);
    this.bokehSprite = this.createBokehSprite(72);
    this.softSprite = this.createSoftSprite(32);

    this.resize();
    this.seedFlakes();
    window.addEventListener("resize", () => this.resize());
    window.addEventListener("pointermove", (e) => {
      this.targetPointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    });

    this.loop();
  }

  createCrystalSprite(size) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    const r = size * 0.42;
    ctx.translate(size / 2, size / 2);
    ctx.strokeStyle = "rgba(248, 252, 255, 0.96)";
    ctx.lineCap = "round";

    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.lineWidth = size * 0.036;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.stroke();

      ctx.lineWidth = size * 0.022;
      for (const [frac, armFrac] of [
        [0.42, 0.3],
        [0.72, 0.2],
      ]) {
        const y = -r * frac;
        const arm = r * armFrac;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(-arm, y - arm * 0.62);
        ctx.moveTo(0, y);
        ctx.lineTo(arm, y - arm * 0.62);
        ctx.stroke();
      }
      ctx.restore();
    }

    const core = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.38);
    core.addColorStop(0, "rgba(255, 255, 255, 1)");
    core.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.38, 0, Math.PI * 2);
    ctx.fill();
    return c;
  }

  createBokehSprite(size) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    const r = size / 2;
    const grad = ctx.createRadialGradient(r, r, 0, r, r, r);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.68)");
    grad.addColorStop(0.45, "rgba(232, 242, 255, 0.32)");
    grad.addColorStop(0.78, "rgba(210, 228, 255, 0.08)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(r, r, r, 0, Math.PI * 2);
    ctx.fill();
    return c;
  }

  createSoftSprite(size) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    const r = size / 2;
    const grad = ctx.createRadialGradient(r, r, 0, r, r, r);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.94)");
    grad.addColorStop(0.55, "rgba(230, 242, 255, 0.44)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(r, r, r, 0, Math.PI * 2);
    ctx.fill();
    return c;
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    [
      [this.bgCanvas, this.bgCtx],
      [this.fgCanvas, this.fgCtx],
    ].forEach(([canvas, ctx]) => {
      if (!canvas || !ctx) return;
      canvas.width = Math.floor(this.width * dpr);
      canvas.height = Math.floor(this.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
  }

  seedFlakes() {
    const isMobile = window.innerWidth < 680;
    const count = isMobile ? 115 : 210;
    const fgCount = isMobile ? 16 : 26;
    this.flakes = [];

    for (let i = 0; i < count; i++) {
      const isForeground = i < fgCount;
      const z = isForeground ? 0.24 + Math.random() * 0.28 : 0.54 + Math.random() * 1.95;
      this.flakes.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        z,
        isForeground,
        isCrystal: !isForeground && z < 1.2 && Math.random() < 0.44,
        phase: Math.random() * Math.PI * 2,
        swaySpeed: 0.35 + Math.random() * 0.85,
        swayAmp: (12 + Math.random() * 26) / z,
        fallBase: (30 + Math.random() * 26) / z,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.022,
        tumble: Math.random() * Math.PI * 2,
        tumbleSpeed: 0.008 + Math.random() * 0.02,
        shimmerPhase: Math.random() * Math.PI * 2,
        alphaBase: isForeground
          ? 0.22 + Math.random() * 0.24
          : Math.min(0.92, 0.34 + (1 / z) * 0.34),
      });
    }
  }

  loop() {
    requestAnimationFrame(() => this.loop());
    if (!this.bgCtx || !this.fgCtx) return;

    this.time += 0.012;
    this.pointerX += (this.targetPointerX - this.pointerX) * 0.04;
    const wind = Math.sin(this.time * 0.38) * 0.65 + Math.sin(this.time * 0.14) * 0.45;

    this.bgCtx.clearRect(0, 0, this.width, this.height);
    this.fgCtx.clearRect(0, 0, this.width, this.height);

    for (const f of this.flakes) {
      if (!this.reduceMotion) {
        const dt = 0.016;
        f.y += f.fallBase * dt * 1.35;
        f.x +=
          ((wind * 28) / f.z + Math.sin(this.time * f.swaySpeed + f.phase) * f.swayAmp * 0.36) *
          dt;
        f.rot += f.rotSpeed;
        f.tumble += f.tumbleSpeed;

        if (f.y > this.height + 44) {
          f.y = -36;
          f.x = Math.random() * this.width;
        }
        if (f.x > this.width + 52) f.x = -44;
        if (f.x < -52) f.x = this.width + 44;
      }

      const px = f.x - this.pointerX * (28 / f.z);
      const shimmer = 0.86 + 0.14 * Math.sin(this.time * 2.2 + f.shimmerPhase);
      const ctx = f.isForeground ? this.fgCtx : this.bgCtx;

      ctx.save();
      ctx.globalAlpha = f.alphaBase * shimmer;
      ctx.translate(px, f.y);

      if (f.isForeground) {
        const size = (16 / f.z) * 0.56;
        ctx.drawImage(this.bokehSprite, -size / 2, -size / 2, size, size);
      } else if (f.isCrystal) {
        const size = (12.2 / f.z) * 1.65;
        ctx.rotate(f.rot);
        ctx.scale(Math.max(0.28, Math.abs(Math.cos(f.tumble))), 1);
        ctx.drawImage(this.crystalSprite, -size / 2, -size / 2, size, size);
      } else {
        const size = Math.max(2.4, 8.2 / f.z);
        ctx.drawImage(this.softSprite, -size / 2, -size / 2, size, size);
      }
      ctx.restore();
    }
  }
}

/* ==========================================================================
   Cinema-Grade Grand Pyrotechnic Fireworks Engine (6 Shell Types)
   ========================================================================== */
class FireworksEngine {
  constructor(canvas, audioDirector) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext("2d") : null;
    this.audio = audioDirector;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.rockets = [];
    this.sparks = [];
    this.embers = [];
    this.flashes = [];
    this.smoke = [];
    this.showActive = false;
    this.showTimers = [];
    this.periodicInterval = null;
    this.maxSparks = 1400;

    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.loop();
  }

  resize() {
    if (!this.canvas || !this.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  pickPalette(type) {
    const sets = {
      willow: [
        [255, 228, 158],
        [251, 191, 72],
      ],
      chrysanthemum: [
        [255, 118, 128],
        [255, 232, 168],
      ],
      sapphire: [
        [135, 214, 255],
        [255, 234, 180],
      ],
      palm: [
        [255, 218, 130],
        [249, 148, 62],
      ],
      ring: [
        [244, 194, 218],
        [255, 236, 178],
      ],
      crossette: [
        [255, 245, 215],
        [152, 235, 220],
      ],
    };
    return sets[type] || sets.willow;
  }

  launchShell(txNorm = null, tyNorm = null, shellType = null, scale = 1) {
    if (!this.ctx) return;
    const pool = ["willow", "chrysanthemum", "palm", "crossette", "ring", "sapphire"];
    const type = shellType || pool[Math.floor(Math.random() * pool.length)];

    const tx = (txNorm !== null ? txNorm : 0.12 + Math.random() * 0.76) * this.width;
    const ty = (tyNorm !== null ? tyNorm : 0.14 + Math.random() * 0.34) * this.height;
    const sx = tx + (Math.random() - 0.5) * 110;
    const sy = this.height + 18;

    const flightFrames = 40 + Math.random() * 14;
    const gravity = 0.12;
    const vx = (tx - sx) / flightFrames;
    const vy = (ty - sy - 0.5 * gravity * flightFrames * flightFrames) / flightFrames;

    this.rockets.push({
      x: sx,
      y: sy,
      vx,
      vy,
      gravity,
      age: 0,
      maxAge: flightFrames,
      type,
      scale,
      trail: [],
    });
    this.audio.playLaunch();
  }

  launchFanSalvo(count = 3, centerY = 0.24) {
    const spread = Math.min(0.68, 0.2 * count);
    const startX = 0.5 - spread / 2;
    const types = ["willow", "chrysanthemum", "ring", "sapphire", "palm"];
    for (let i = 0; i < count; i++) {
      const x = count === 1 ? 0.5 : startX + (spread * i) / (count - 1);
      const y = centerY + Math.abs(i - (count - 1) / 2) * 0.045;
      setTimeout(() => {
        this.launchShell(x, y, types[i % types.length], i === Math.floor(count / 2) ? 1.18 : 0.96);
      }, i * 110);
    }
  }

  spawnSecondarySplit(x, y, color) {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.25;
      const spd = 1.6 + Math.random() * 1.4;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        color,
        endColor: [255, 165, 92],
        drag: 0.94,
        gravity: 0.075,
        alpha: 1,
        life: 0,
        maxLife: 38 + Math.random() * 20,
        size: 1.9,
        strobe: true,
        shedsEmbers: false,
        splitAt: 0,
        trail: [{ x, y }],
        maxTrail: 5,
      });
    }
  }

  explode(x, y, type, scale = 1) {
    const [primary, secondary] = this.pickPalette(type);
    const isBig = scale >= 1.05 || type === "willow" || type === "palm";

    // Wide atmospheric sky flash
    this.flashes.push({
      x,
      y,
      r: (isBig ? 420 : 300) * scale,
      color: primary,
      alpha: isBig ? 0.28 : 0.2,
    });

    // Subtle illuminated smoke wisp
    this.smoke.push({
      x,
      y,
      r: 36 * scale,
      grow: 1.45,
      color: primary,
      alpha: 0.085,
    });

    this.audio.playBoom(isBig ? 1.0 : 0.8);

    const budget = Math.max(0, this.maxSparks - this.sparks.length);
    if (budget === 0) return;

    const pushSpark = (cfg) => {
      if (this.sparks.length >= this.maxSparks) return;
      this.sparks.push(cfg);
    };

    if (type === "palm") {
      // 16 thick luminous golden palm fronds shedding amber dust
      const fronds = 16;
      for (let i = 0; i < fronds; i++) {
        const ang = (Math.PI * 2 * i) / fronds + (Math.random() - 0.5) * 0.14;
        const spd = (5.4 + Math.random() * 1.4) * scale;
        pushSpark({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.6,
          color: primary,
          endColor: [244, 124, 48],
          drag: 0.96,
          gravity: 0.1,
          alpha: 1,
          life: 0,
          maxLife: 88 + Math.random() * 24,
          size: 3.6 * scale,
          strobe: false,
          shedsEmbers: true,
          splitAt: 0,
          trail: [{ x, y }],
          maxTrail: 14,
        });
      }
      // Bright pearl core
      for (let i = 0; i < 38; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (1.1 + Math.random() * 2.1) * scale;
        pushSpark({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          color: [255, 250, 232],
          endColor: secondary,
          drag: 0.96,
          gravity: 0.055,
          alpha: 1,
          life: 0,
          maxLife: 54 + Math.random() * 18,
          size: 2.1,
          strobe: true,
          shedsEmbers: false,
          splitAt: 0,
          trail: [{ x, y }],
          maxTrail: 6,
        });
      }
      return;
    }

    if (type === "ring") {
      // Tilted 3D Saturn ring + warm core pearl burst
      const tilt = (Math.random() - 0.5) * 0.75;
      const ringN = 64;
      for (let i = 0; i < ringN; i++) {
        const ang = (Math.PI * 2 * i) / ringN;
        const spd = 4.6 * scale;
        const rx = Math.cos(ang) * spd;
        const ry = Math.sin(ang) * spd * 0.34;
        const vx = rx * Math.cos(tilt) - ry * Math.sin(tilt);
        const vy = rx * Math.sin(tilt) + ry * Math.cos(tilt);
        pushSpark({
          x,
          y,
          vx,
          vy,
          color: primary,
          endColor: secondary,
          drag: 0.968,
          gravity: 0.048,
          alpha: 1,
          life: 0,
          maxLife: 74 + Math.random() * 14,
          size: 2.6 * scale,
          strobe: false,
          shedsEmbers: false,
          splitAt: 0,
          trail: [{ x, y }],
          maxTrail: 8,
        });
      }
      for (let i = 0; i < 42; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (1.5 + Math.random() * 2.0) * scale;
        pushSpark({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          color: [255, 248, 224],
          endColor: secondary,
          drag: 0.965,
          gravity: 0.052,
          alpha: 1,
          life: 0,
          maxLife: 62 + Math.random() * 16,
          size: 2.2,
          strobe: i % 3 === 0,
          shedsEmbers: false,
          splitAt: 0,
          trail: [{ x, y }],
          maxTrail: 6,
        });
      }
      return;
    }

    if (type === "crossette") {
      // Heavy stars that split mid-flight into secondary sparkling micro-bursts
      const comets = 14;
      for (let i = 0; i < comets; i++) {
        const ang = (Math.PI * 2 * i) / comets + (Math.random() - 0.5) * 0.2;
        const spd = (4.2 + Math.random() * 1.1) * scale;
        pushSpark({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          color: primary,
          endColor: secondary,
          drag: 0.972,
          gravity: 0.06,
          alpha: 1,
          life: 0,
          maxLife: 46 + Math.random() * 10,
          size: 3.1 * scale,
          strobe: false,
          shedsEmbers: true,
          splitAt: 26 + Math.floor(Math.random() * 10),
          trail: [{ x, y }],
          maxTrail: 9,
        });
      }
      return;
    }

    // Giant Willow or Double-Break Chrysanthemum / Sapphire
    const isWillow = type === "willow";
    const outerCount = isWillow ? 140 : 124;
    for (let i = 0; i < outerCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const baseSpeed = (isWillow ? 4.9 + Math.random() * 1.6 : 4.2 + Math.random() * 1.5) * scale;
      const sinPhi = Math.sin(phi);
      const zScale = 0.72 + (sinPhi * Math.sin(theta) + 1) * 0.28;
      pushSpark({
        x,
        y,
        vx: sinPhi * Math.cos(theta) * baseSpeed * zScale,
        vy: (Math.cos(phi) * baseSpeed - 0.35) * zScale,
        color: primary,
        endColor: isWillow ? [232, 118, 42] : [255, 168, 108],
        drag: isWillow ? 0.962 : 0.971,
        gravity: isWillow ? 0.088 : 0.056,
        alpha: 1,
        life: 0,
        maxLife: isWillow ? 110 + Math.random() * 32 : 76 + Math.random() * 20,
        size: (isWillow ? 2.5 : 2.7) * scale * zScale,
        strobe: !isWillow && i % 6 === 0,
        shedsEmbers: isWillow && i % 3 === 0,
        splitAt: 0,
        trail: [{ x, y }],
        maxTrail: isWillow ? 14 : 8,
      });
    }

    // Inner contrasting core shell
    if (!isWillow) {
      for (let i = 0; i < 42; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (1.6 + Math.random() * 1.6) * scale;
        pushSpark({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          color: secondary,
          endColor: primary,
          drag: 0.964,
          gravity: 0.05,
          alpha: 1,
          life: 0,
          maxLife: 58 + Math.random() * 16,
          size: 2.2 * scale,
          strobe: true,
          shedsEmbers: false,
          splitAt: 0,
          trail: [{ x, y }],
          maxTrail: 5,
        });
      }
    }
  }

  startShow() {
    this.stopShow();
    this.showActive = true;

    // Opening grand fan salvo
    this.launchFanSalvo(3, 0.24);

    // Choreographed 20-second grand display synced to the chorus lift
    const cues = [
      [1400, () => this.launchShell(0.22, 0.22, "willow", 1.22)],
      [1750, () => this.launchShell(0.78, 0.24, "willow", 1.18)],
      [2900, () => this.launchShell(0.5, 0.17, "palm", 1.24)],
      [4200, () => this.launchShell(0.32, 0.26, "ring", 1.1)],
      [4600, () => this.launchShell(0.68, 0.24, "crossette", 1.1)],
      [5800, () => this.launchFanSalvo(4, 0.22)],
      [7900, () => this.launchShell(0.5, 0.16, "willow", 1.3)],
      [9400, () => this.launchShell(0.26, 0.24, "sapphire", 1.15)],
      [9750, () => this.launchShell(0.74, 0.24, "chrysanthemum", 1.15)],
      [11200, () => this.launchShell(0.42, 0.22, "crossette", 1.12)],
      [11600, () => this.launchShell(0.6, 0.2, "palm", 1.12)],
      [13400, () => this.launchFanSalvo(5, 0.21)],
      [16200, () => this.launchShell(0.3, 0.22, "willow", 1.22)],
      [16650, () => this.launchShell(0.7, 0.22, "willow", 1.22)],
      [18200, () => this.launchShell(0.5, 0.18, "ring", 1.26)],
    ];

    cues.forEach(([ms, fn]) => {
      this.showTimers.push(
        setTimeout(() => {
          if (this.showActive) fn();
        }, ms)
      );
    });

    // Ongoing graceful celebration shells
    this.periodicInterval = setInterval(() => {
      if (!this.showActive) return;
      if (Math.random() < 0.28) {
        this.launchFanSalvo(3, 0.22 + Math.random() * 0.08);
      } else {
        this.launchShell(null, null, null, 0.95 + Math.random() * 0.28);
        if (Math.random() < 0.45) {
          setTimeout(() => {
            if (this.showActive) this.launchShell(null, null, null, 1.0);
          }, 360);
        }
      }
    }, 2400);
  }

  stopShow() {
    this.showActive = false;
    this.showTimers.forEach((id) => clearTimeout(id));
    this.showTimers = [];
    if (this.periodicInterval) {
      clearInterval(this.periodicInterval);
      this.periodicInterval = null;
    }
  }

  loop() {
    requestAnimationFrame(() => this.loop());
    if (!this.ctx) return;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    if (
      this.rockets.length === 0 &&
      this.sparks.length === 0 &&
      this.embers.length === 0 &&
      this.flashes.length === 0 &&
      this.smoke.length === 0
    ) {
      return;
    }

    // Soft smoke wisps (normal blending)
    for (let i = this.smoke.length - 1; i >= 0; i--) {
      const sm = this.smoke[i];
      const grad = ctx.createRadialGradient(sm.x, sm.y, 0, sm.x, sm.y, sm.r);
      const [r, g, b] = sm.color;
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${sm.alpha})`);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(sm.x, sm.y, sm.r, 0, Math.PI * 2);
      ctx.fill();
      sm.r += sm.grow;
      sm.y -= 0.25;
      sm.alpha *= 0.965;
      if (sm.alpha < 0.004) this.smoke.splice(i, 1);
    }

    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    // Wide atmospheric sky glow flashes
    for (let i = this.flashes.length - 1; i >= 0; i--) {
      const fl = this.flashes[i];
      const grad = ctx.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, fl.r);
      const [r, g, b] = fl.color;
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${fl.alpha})`);
      grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${fl.alpha * 0.35})`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
      ctx.fill();
      fl.alpha *= 0.89;
      if (fl.alpha < 0.008) this.flashes.splice(i, 1);
    }

    // Ascending rockets with golden spark exhaust
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const rk = this.rockets[i];
      rk.trail.push({ x: rk.x, y: rk.y });
      if (rk.trail.length > 13) rk.trail.shift();

      rk.x += rk.vx;
      rk.y += rk.vy;
      rk.vy += rk.gravity;
      rk.age += 1;

      if (Math.random() < 0.7 && this.embers.length < 300) {
        this.embers.push({
          x: rk.x + (Math.random() - 0.5) * 3,
          y: rk.y + 2,
          vx: (Math.random() - 0.5) * 0.6,
          vy: 0.4 + Math.random() * 0.8,
          alpha: 0.85,
          decay: 0.032,
          size: 1.4,
        });
      }

      for (let j = 1; j < rk.trail.length; j++) {
        const p0 = rk.trail[j - 1];
        const p1 = rk.trail[j];
        const t = j / rk.trail.length;
        ctx.strokeStyle = `rgba(255, 224, 152, ${t * 0.86})`;
        ctx.lineWidth = t * 3.0;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }

      ctx.fillStyle = "rgba(255, 250, 232, 0.98)";
      ctx.beginPath();
      ctx.arc(rk.x, rk.y, 2.8, 0, Math.PI * 2);
      ctx.fill();

      if (rk.age >= rk.maxAge) {
        this.explode(rk.x, rk.y, rk.type, rk.scale);
        this.rockets.splice(i, 1);
      }
    }

    // Shedding golden ember dust
    for (let i = this.embers.length - 1; i >= 0; i--) {
      const em = this.embers[i];
      em.x += em.vx;
      em.y += em.vy;
      em.vy += 0.03;
      em.alpha -= em.decay;
      if (em.alpha <= 0.02) {
        this.embers.splice(i, 1);
        continue;
      }
      ctx.fillStyle = `rgba(255, 212, 134, ${em.alpha * 0.72})`;
      ctx.beginPath();
      ctx.arc(em.x, em.y, em.size, 0, Math.PI * 2);
      ctx.fill();
    }

    // Primary pyrotechnic sparks with color-temperature cooling
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const sp = this.sparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vx *= sp.drag;
      sp.vy = sp.vy * sp.drag + sp.gravity;
      sp.life += 1;

      const prog = sp.life / sp.maxLife;
      sp.alpha = Math.max(0, 1 - Math.pow(prog, 1.55));

      sp.trail.push({ x: sp.x, y: sp.y });
      if (sp.trail.length > sp.maxTrail) sp.trail.shift();

      if (sp.shedsEmbers && prog < 0.75 && Math.random() < 0.22 && this.embers.length < 320) {
        this.embers.push({
          x: sp.x,
          y: sp.y,
          vx: (Math.random() - 0.5) * 0.5,
          vy: 0.2 + Math.random() * 0.5,
          alpha: sp.alpha * 0.8,
          decay: 0.026,
          size: 1.15,
        });
      }

      if (sp.splitAt > 0 && sp.life >= sp.splitAt) {
        this.spawnSecondarySplit(sp.x, sp.y, sp.endColor);
        this.sparks.splice(i, 1);
        continue;
      }

      if (sp.life >= sp.maxLife || sp.alpha <= 0.02) {
        this.sparks.splice(i, 1);
        continue;
      }

      // Color cools from primary -> warm ember endColor
      const r = Math.round(sp.color[0] + (sp.endColor[0] - sp.color[0]) * prog);
      const g = Math.round(sp.color[1] + (sp.endColor[1] - sp.color[1]) * prog);
      const b = Math.round(sp.color[2] + (sp.endColor[2] - sp.color[2]) * prog);
      const flicker = sp.strobe && Math.random() < 0.34 ? 0.24 : 1;
      const alpha = sp.alpha * flicker;

      if (sp.trail.length >= 2) {
        for (let j = 1; j < sp.trail.length; j++) {
          const p0 = sp.trail[j - 1];
          const p1 = sp.trail[j];
          const t = j / sp.trail.length;
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha * t * 0.86})`;
          ctx.lineWidth = Math.max(0.65, sp.size * t);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
      }

      // White-hot glowing spark head
      ctx.fillStyle = `rgba(255, 251, 240, ${alpha * 0.94})`;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.size * 0.62, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

/* ==========================================================================
   3D Split-Flap Digit Pair
   ========================================================================== */
class SplitFlapPair {
  constructor(containerEl) {
    this.containerEl = containerEl;
    this.value = "--";
    this.digits = [this.createDigit("-"), this.createDigit("-")];
    this.timers = [null, null];
    containerEl.innerHTML = "";
    this.digits.forEach((d) => containerEl.appendChild(d.card));
  }

  createDigit(initialChar) {
    const card = document.createElement("div");
    card.className = "flap-card";
    card.innerHTML = `
      <div class="flap-half flap-top"><span>${initialChar}</span></div>
      <div class="flap-half flap-bottom"><span>${initialChar}</span></div>
      <div class="flap-half flap-flip-top"><span>${initialChar}</span></div>
      <div class="flap-half flap-flip-bottom"><span>${initialChar}</span></div>
    `;
    return {
      card,
      topSpan: card.querySelector(".flap-top span"),
      bottomSpan: card.querySelector(".flap-bottom span"),
      flipTopSpan: card.querySelector(".flap-flip-top span"),
      flipBottomSpan: card.querySelector(".flap-flip-bottom span"),
      current: initialChar,
    };
  }

  setValue(nextStr, animate = true) {
    const padded = String(nextStr).padStart(2, "0").slice(-2);
    if (padded === this.value) return false;
    this.value = padded;

    let flipped = false;
    for (let i = 0; i < 2; i++) {
      const ch = padded[i];
      const d = this.digits[i];
      if (d.current === ch) continue;

      const prev = d.current;
      d.current = ch;
      flipped = true;

      if (this.timers[i]) {
        clearTimeout(this.timers[i]);
        this.timers[i] = null;
      }

      if (!animate || prev === "-") {
        d.topSpan.textContent = ch;
        d.bottomSpan.textContent = ch;
        d.flipTopSpan.textContent = ch;
        d.flipBottomSpan.textContent = ch;
        d.card.classList.remove("is-flipping");
        continue;
      }

      d.topSpan.textContent = ch;
      d.bottomSpan.textContent = prev;
      d.flipTopSpan.textContent = prev;
      d.flipBottomSpan.textContent = ch;

      d.card.classList.remove("is-flipping");
      void d.card.offsetWidth;
      d.card.classList.add("is-flipping");

      this.timers[i] = setTimeout(() => {
        d.bottomSpan.textContent = ch;
        d.flipTopSpan.textContent = ch;
        d.card.classList.remove("is-flipping");
        this.timers[i] = null;
      }, 500);
    }

    return flipped;
  }
}

/* ==========================================================================
   Subtle 2.5D Pointer Parallax Tilt (Desktop fine pointer only)
   ========================================================================== */
function initHeroTilt() {
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reduceMotion) return;

  const el = document.getElementById("heroInner");
  if (!el) return;

  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;

  window.addEventListener("pointermove", (e) => {
    const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    tx = -ny * 3.5;
    ty = nx * 4.5;
  });

  window.addEventListener("pointerleave", () => {
    tx = 0;
    ty = 0;
  });

  function loop() {
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    el.style.transform = `rotateX(${cx.toFixed(2)}deg) rotateY(${cy.toFixed(2)}deg)`;
    requestAnimationFrame(loop);
  }
  loop();
}

/* ==========================================================================
   Canvas 2D PNG Exporters (Greeting Card + "Năm nay tớ đã..." 28-item Card)
   ========================================================================== */
function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function downloadCanvasPNG(canvas, filename, toastMsg) {
  canvas.toBlob((blob) => {
    if (!blob) {
      showToast("Không lưu được ảnh, thử lại nhé!");
      return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(toastMsg);
  }, "image/png");
}

async function exportGreetingCardPNG() {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#080716");
  bg.addColorStop(0.56, "#171229");
  bg.addColorStop(1, "#0d0a1a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const halo = ctx.createRadialGradient(W / 2, H * 0.44, 40, W / 2, H * 0.44, 540);
  halo.addColorStop(0, "rgba(246, 211, 139, 0.24)");
  halo.addColorStop(1, "rgba(246, 211, 139, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, W, H);

  // Subtle snowfall dots
  for (let i = 0; i < 80; i++) {
    ctx.fillStyle = `rgba(255, 255, 255, ${(0.18 + Math.random() * 0.55).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(Math.random() * W, Math.random() * H, 1 + Math.random() * 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hairline inner frame
  ctx.strokeStyle = "rgba(246, 211, 139, 0.34)";
  ctx.lineWidth = 2;
  roundRectPath(ctx, 64, 64, W - 128, H - 128, 28);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(214, 224, 242, 0.72)";
  ctx.font = '600 22px "Be Vietnam Pro", sans-serif';
  ctx.fillText(APP.toName ? `GỬI ${APP.toName.toUpperCase()}` : "2026 — 2027", W / 2, 340);

  ctx.fillStyle = "#f7f4ec";
  ctx.font = '600 92px "Cormorant Garamond", serif';
  ctx.fillText("Happy New Year", W / 2, 490);

  ctx.fillStyle = "#f6d38b";
  ctx.font = 'italic 600 164px "Cormorant Garamond", serif';
  ctx.fillText("2027", W / 2, 650);

  ctx.fillStyle = "rgba(247, 244, 236, 0.88)";
  ctx.font = '400 32px "Be Vietnam Pro", sans-serif';
  wrapText(ctx, APP.message, W - 260).forEach((ln, idx) => {
    ctx.fillText(ln, W / 2, 790 + idx * 52);
  });

  ctx.fillStyle = "rgba(246, 211, 139, 0.72)";
  ctx.font = '600 20px "Space Grotesk", sans-serif';
  ctx.fillText("01 . 01 . 2027", W / 2, H - 130);

  downloadCanvasPNG(canvas, "happy-new-year-2027.png", "Đã lưu thiệp happy-new-year-2027.png");
}

async function exportRecapPNG() {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  const W = 1080;
  const H = 1440;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#754f39");
  bg.addColorStop(1, "#5c3d2b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const sx = 52;
  const sy = 48;
  const sw = W - 104;
  const sh = H - 96;
  ctx.fillStyle = "#fbf6ec";
  roundRectPath(ctx, sx, sy, sw, sh, 38);
  ctx.fill();

  ctx.font = '64px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
  ctx.textAlign = "left";
  ctx.fillText("🥐", sx + 48, sy + 122);
  ctx.textAlign = "right";
  ctx.fillText("☕", sx + sw - 48, sy + 122);
  ctx.textAlign = "left";
  ctx.fillText("🍪", sx + 44, sy + sh - 46);
  ctx.textAlign = "right";
  ctx.fillText("🍰", sx + sw - 44, sy + sh - 46);

  ctx.textAlign = "center";
  ctx.fillStyle = "#533522";
  ctx.font = '700 68px "Quicksand", "Be Vietnam Pro", sans-serif';
  ctx.fillText("Năm nay tớ đã...", W / 2, sy + 114);

  const pillW = 280;
  ctx.fillStyle = "#7b5239";
  roundRectPath(ctx, W / 2 - pillW / 2, sy + 138, pillW, 52, 26);
  ctx.fill();
  ctx.fillStyle = "#fdf8ee";
  ctx.font = '700 24px "Quicksand", "Be Vietnam Pro", sans-serif';
  ctx.fillText(CONFIG.recapBadge, W / 2, sy + 172);

  ctx.textAlign = "left";
  const colW = (sw - 130) / 2;
  const startY = sy + 244;
  const rowStep = 71;

  CONFIG.recapItems.forEach((label, idx) => {
    const col = idx < 14 ? 0 : 1;
    const row = idx % 14;
    const x = sx + 52 + col * (colW + 30);
    const y = startY + row * rowStep;
    const checked = APP.recapChecked.has(idx);

    ctx.beginPath();
    ctx.arc(x + 20, y + 6, 20, 0, Math.PI * 2);
    ctx.fillStyle = checked ? "#c87443" : "#fffdf8";
    ctx.fill();
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = checked ? "#9e5227" : "#86654d";
    ctx.stroke();

    if (checked) {
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 4.2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(x + 11, y + 6);
      ctx.lineTo(x + 18, y + 13);
      ctx.lineTo(x + 30, y - 1);
      ctx.stroke();
    }

    ctx.fillStyle = checked ? "#6b3b1e" : "#4b3121";
    ctx.font = '600 25px "Quicksand", "Be Vietnam Pro", sans-serif';
    const lines = wrapText(ctx, label, colW - 56);
    if (lines.length === 1) {
      ctx.fillText(lines[0], x + 52, y + 15);
    } else {
      ctx.fillText(lines[0], x + 52, y + 2);
      ctx.fillText(lines[1], x + 52, y + 30);
    }
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "#836754";
  ctx.font = '700 24px "Space Grotesk", sans-serif';
  ctx.fillText(
    `${APP.recapChecked.size}/${CONFIG.recapItems.length}${APP.toName ? ` • ${APP.toName}` : ""} • 2026`,
    W / 2,
    sy + sh - 54
  );

  downloadCanvasPNG(canvas, "nam-nay-to-da-2026.png", "Đã lưu ảnh nam-nay-to-da-2026.png");
}

/* ==========================================================================
   State, DOM & Application Controller
   ========================================================================== */
const urlParams = parseUrlParams();

const APP = {
  toName: urlParams.to || CONFIG.toName,
  message: urlParams.msg || CONFIG.message,
  targetMs: Date.parse(CONFIG.targetISO),
  mode: "live", // "live" | "preview"
  previewTargetMs: 0,
  arrived: false,
  tickInterval: null,
  recapChecked: new Set(safeGetStorage(STORAGE_KEY_RECAP, [])),
  toastTimer: null,
};

const els = {
  previewToggle: document.getElementById("previewToggle"),
  audioToggle: document.getElementById("audioToggle"),
  audioWave: document.getElementById("audioWave"),
  audioLabel: document.getElementById("audioLabel"),
  heroEyebrow: document.getElementById("heroEyebrow"),
  heroTitle: document.getElementById("heroTitle"),
  heroSub: document.getElementById("heroSub"),
  heroMessage: document.getElementById("heroMessage"),
  celebrateActions: document.getElementById("celebrateActions"),
  fireworkBurstBtn: document.getElementById("fireworkBurstBtn"),
  downloadCardBtn: document.getElementById("downloadCardBtn"),
  daysWrap: document.getElementById("flap-days-wrap"),
  colonDays: document.getElementById("colon-days"),
  recapBadge: document.getElementById("recapBadge"),
  recapScore: document.getElementById("recapScore"),
  recapGrid: document.getElementById("recapGrid"),
  recapMood: document.getElementById("recapMood"),
  downloadRecapPngBtn: document.getElementById("downloadRecapPngBtn"),
  resetRecapBtn: document.getElementById("resetRecapBtn"),
  toast: document.getElementById("toast"),
};

function showToast(msg) {
  if (!els.toast) return;
  els.toast.textContent = msg;
  els.toast.classList.add("is-visible");
  if (APP.toastTimer) clearTimeout(APP.toastTimer);
  APP.toastTimer = setTimeout(() => {
    els.toast.classList.remove("is-visible");
  }, 2600);
}

const audio = new AudioDirector(({ playing, muted, awaitingGesture, label }) => {
  els.audioWave.classList.toggle("is-playing", playing);
  els.audioLabel.textContent = label;
  els.audioToggle.classList.toggle("is-active", !muted && playing);
  els.audioToggle.setAttribute("aria-pressed", String(!muted));
  if (awaitingGesture && APP.arrived) {
    showToast('Chạm "Chạm bật nhạc" để nghe Happy New Year!');
  }
});

new Snow3DEngine(
  document.getElementById("snowBgCanvas"),
  document.getElementById("snowFgCanvas")
);
const fireworks = new FireworksEngine(
  document.getElementById("fireworksCanvas"),
  audio
);

const flapDays = new SplitFlapPair(document.getElementById("flap-days"));
const flapHours = new SplitFlapPair(document.getElementById("flap-hours"));
const flapMinutes = new SplitFlapPair(document.getElementById("flap-minutes"));
const flapSeconds = new SplitFlapPair(document.getElementById("flap-seconds"));

/* ==========================================================================
   Recap Checklist
   ========================================================================== */
function getRecapMood(count) {
  if (count === 0) return "Chạm vào từng vòng tròn để đánh dấu những kỷ niệm năm 2026 nhé.";
  if (count <= 6) return "Một năm dịu nhẹ — quan trọng là giữ được năng lượng đẹp sang 2027.";
  if (count <= 13) return "Cũng kha khá trải nghiệm đáng nhớ rồi đó, tick tiếp xem còn thiếu gì không.";
  if (count <= 20) return "Một năm 2026 rực rỡ thật sự — lưu ảnh về làm kỷ niệm đi thôi.";
  return "Sống hết mình cỡ này thì 2027 chắc chắn còn tuyệt vời hơn nữa.";
}

function updateRecapStats() {
  els.recapScore.textContent = `${APP.recapChecked.size}/${CONFIG.recapItems.length}`;
  els.recapMood.textContent = getRecapMood(APP.recapChecked.size);
}

function renderRecapChecklist() {
  els.recapBadge.textContent = CONFIG.recapBadge;
  els.recapGrid.innerHTML = "";

  const leftCol = document.createElement("div");
  leftCol.className = "recap-col";
  const rightCol = document.createElement("div");
  rightCol.className = "recap-col";

  CONFIG.recapItems.forEach((label, idx) => {
    const checked = APP.recapChecked.has(idx);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `recap-item${checked ? " is-checked" : ""}`;
    btn.setAttribute("aria-pressed", String(checked));

    const circle = document.createElement("span");
    circle.className = "recap-circle";
    circle.innerHTML =
      '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 8.4l3 3.1 6.6-6.9"/></svg>';

    const text = document.createElement("span");
    text.className = "recap-text";
    text.textContent = label;

    btn.append(circle, text);
    btn.addEventListener("click", () => {
      let next;
      if (APP.recapChecked.has(idx)) {
        APP.recapChecked.delete(idx);
        next = false;
      } else {
        APP.recapChecked.add(idx);
        next = true;
      }
      audio.playPenTick(next);
      btn.classList.toggle("is-checked", next);
      btn.setAttribute("aria-pressed", String(next));
      safeSetStorage(STORAGE_KEY_RECAP, Array.from(APP.recapChecked));
      updateRecapStats();
    });

    if (idx < 14) leftCol.appendChild(btn);
    else rightCol.appendChild(btn);
  });

  els.recapGrid.append(leftCol, rightCol);
  updateRecapStats();
}

/* ==========================================================================
   Countdown & Celebration Controller
   ========================================================================== */
function setCelebrateUI(active) {
  document.documentElement.setAttribute("data-celebrate", String(active));
  if (active) {
    els.heroEyebrow.textContent = APP.toName
      ? `GỬI ${APP.toName.toUpperCase()}`
      : "CHÀO NĂM MỚI";
    els.heroTitle.innerHTML = "Happy New Year <em>2027</em>";
    els.heroSub.classList.add("is-hidden");
    els.heroMessage.textContent = APP.message;
    els.heroMessage.classList.remove("is-hidden");
    els.celebrateActions.classList.remove("is-hidden");
  } else {
    els.heroEyebrow.textContent = "ĐẾM NGƯỢC SANG NĂM MỚI";
    els.heroTitle.innerHTML = "Chờ khoảnh khắc <em>2027</em>";
    els.heroSub.classList.remove("is-hidden");
    els.heroMessage.classList.add("is-hidden");
    els.celebrateActions.classList.add("is-hidden");
  }
}

function triggerNewYear(instant = false) {
  if (APP.arrived) return;
  APP.arrived = true;

  flapDays.setValue("00", !instant);
  flapHours.setValue("00", !instant);
  flapMinutes.setValue("00", !instant);
  flapSeconds.setValue("00", !instant);
  els.daysWrap.classList.add("is-hidden");
  els.colonDays.classList.add("is-hidden");

  setCelebrateUI(true);
  fireworks.startShow();
  audio.switchToNewYear();
}

function updateClock() {
  const target = APP.mode === "preview" ? APP.previewTargetMs : APP.targetMs;
  const remaining = Math.max(0, target - Date.now());

  if (remaining <= 0) {
    if (!APP.arrived) triggerNewYear(false);
    return;
  }

  const totalSec = Math.ceil(remaining / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  const showDays = days > 0;
  els.daysWrap.classList.toggle("is-hidden", !showDays);
  els.colonDays.classList.toggle("is-hidden", !showDays);
  if (showDays) flapDays.setValue(pad2(days), true);

  flapHours.setValue(pad2(hours), true);
  flapMinutes.setValue(pad2(minutes), true);
  const changed = flapSeconds.setValue(pad2(seconds), true);
  if (changed && totalSec <= 10) audio.playTick();
}

function setMode(nextMode, previewSec = 5) {
  APP.mode = nextMode;
  APP.arrived = false;
  if (APP.tickInterval) clearInterval(APP.tickInterval);
  fireworks.stopShow();
  setCelebrateUI(false);

  const isPreview = nextMode === "preview";
  els.previewToggle.classList.toggle("is-active", isPreview);
  els.previewToggle.setAttribute("aria-pressed", String(isPreview));
  els.previewToggle.textContent = isPreview ? "Quay về đếm thật" : "Xem trước 00:00";

  if (isPreview) {
    APP.previewTargetMs = Date.now() + previewSec * 1000;
    els.heroSub.textContent = `Đang xem trước ${previewSec} giây cuối`;
    audio.startChristmas();
    updateClock();
    APP.tickInterval = setInterval(updateClock, 200);
  } else {
    els.heroSub.textContent = "00:00 • 01/01/2027";
    if (Date.now() >= APP.targetMs) {
      triggerNewYear(true);
    } else {
      audio.startChristmas();
      updateClock();
      APP.tickInterval = setInterval(updateClock, 200);
    }
  }
}

/* ==========================================================================
   Bootstrap & Autoplay Unlock
   ========================================================================== */
function init() {
  initStars();
  initHeroTilt();
  renderRecapChecklist();

  // Attempt seamless autoplay immediately on load
  audio.tryAutoplay();

  // Auto-unlock on first user gesture anywhere if browser initially blocked autoplay
  const unlock = () => {
    audio.unlockFromGesture();
  };
  ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
    window.addEventListener(evt, unlock, { passive: true, once: true });
  });

  els.previewToggle.addEventListener("click", () => {
    setMode(APP.mode === "live" ? "preview" : "live", 5);
  });

  els.audioToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    if (audio.awaitingGesture && !audio.muted) {
      audio.tryAutoplay();
    } else {
      audio.toggleMute();
    }
  });

  els.fireworkBurstBtn.addEventListener("click", () => {
    audio.unlockFromGesture();
    fireworks.launchFanSalvo(3, 0.22);
  });

  els.downloadCardBtn.addEventListener("click", () => {
    exportGreetingCardPNG();
  });

  // Tap open night sky after 00:00 to launch extra grand fireworks
  document.addEventListener("pointerdown", (e) => {
    if (!APP.arrived) return;
    if (e.target.closest("button, a, .recap-card")) return;
    const nx = e.clientX / Math.max(1, window.innerWidth);
    const ny = Math.max(0.1, Math.min(0.4, e.clientY / Math.max(1, window.innerHeight)));
    fireworks.launchShell(nx, ny, null, 1.15);
  });

  els.downloadRecapPngBtn.addEventListener("click", () => {
    exportRecapPNG();
  });

  els.resetRecapBtn.addEventListener("click", () => {
    APP.recapChecked.clear();
    safeSetStorage(STORAGE_KEY_RECAP, []);
    renderRecapChecklist();
    showToast("Đã xóa toàn bộ dấu tick");
  });

  if (urlParams.demo) {
    setMode("preview", 6);
  } else {
    setMode("live");
  }
}

document.addEventListener("DOMContentLoaded", init);
