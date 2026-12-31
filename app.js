/* ==========================================================================
   2026 — 2027 • Clean Midnight Winter Countdown
   - Split routes: `/` (clean gift) and `/preview/` (test dock)
   - Bug-free autoplay Christmas Felt-Piano & Celesta Medley (session-guarded)
   - Smooth crossfade to ABBA "Happy New Year" MP3 @ 46.8s at 00:00:00
   - Zero-lag 60fps Grand Cinema Fireworks (destination-out + 6 shell types)
   - Midnight 00:00 Ritual: Card Pull-Up -> Paper Tear -> Next-to-Advance Wishes
   - Cohesive Midnight-Gold "Năm 2026 tớ đã..." 45-item card (3-col desktop, 2-col mobile)
   ========================================================================== */

const BASE_PATH = (window.APP_BASE_PATH || ".").replace(/\/+$/, "");

const CONFIG = {
  // Tên người nhận (tùy chọn, hoặc truyền ?to=Ten trên URL)
  toName: "",

  // Đích đếm ngược (GMT+7)
  targetISO: "2027-01-01T00:00:00+07:00",

  // Nhạc nền trước 00:00 (đã cắt sẵn ID3 + đoạn im lặng đầu file -> phát tức thì)
  christmasMusicUrl: `${BASE_PATH}/happy-new-year-piano.mp3?v=202715`,
  christmasStartSec: 0,

  // Nhạc giao thừa lúc 00:00:00 (đã cắt sẵn vào thẳng điệp khúc ABBA gốc)
  newYearMusicUrl: `${BASE_PATH}/happy-new-year.mp3?v=202715`,
  newYearStartSec: 0,

  // Lời nhắn ngắn gọn, tự nhiên hiện trên màn hình Happy New Year ({name} tự đổi theo tên đã nhập)
  message:
    "Sang 2027 rồi nè. Chúc {name} một năm nhẹ đầu, ngủ ngon, ăn uống đầy đủ và lúc nào cũng có lý do để cười nha.",

  // 12 lời chúc tâm tình, gần gũi và tự nhiên như người bạn thật sự viết (nhấn Tiếp theo để đọc từng tấm)
  wishes: [
    {
      tag: "TẠM BIỆT 2026",
      headline: "Xé nháp hết nha, {name}",
      text: "Chuyện gì làm {name} mệt mỏi, buồn lòng hay tiếc nuối trong năm qua thì thôi bỏ lại đây hết. Xé nháp rồi, từ giờ mở trang mới nhẹ đầu hẳn nha.",
    },
    {
      tag: "SỨC KHỎE",
      headline: "Nhớ giữ sức khỏe đó",
      text: "Sang năm mới rồi, {name} bớt thức khuya lại một chút nha. Trời lạnh nhớ mặc ấm, đi làm đi học cố ăn uống đúng bữa, đừng có bỏ bữa sáng hoài nữa đấy.",
    },
    {
      tag: "GIẤC NGỦ",
      headline: "Ngủ một giấc thật ngon",
      text: "Mong tối nào {name} đặt lưng xuống cũng dễ ngủ, ngủ thẳng một mạch tới sáng không phải trằn trọc hay suy nghĩ linh tinh nữa. Sáng dậy thấy người khỏe khoắn nhẹ tênh.",
    },
    {
      tag: "NIỀM VUI",
      headline: "Mấy niềm vui nho nhỏ",
      text: "Chẳng cần gì to tát đâu, chỉ mong ngày nào {name} cũng gặp mấy chuyện vui nho nhỏ: đồ ăn hợp miệng, quán quen còn chỗ đẹp, đi đường gặp toàn đèn xanh, mưa gió thì đã về tới nhà.",
    },
    {
      tag: "CÔNG VIỆC",
      headline: "Mọi dự định đều xuôi",
      text: "Mấy kế hoạch {name} đang ấp ủ hay đang cố gắng âm thầm, mong sang 2027 đều thuận lợi từng bước một. Gặp đúng người, đúng việc, làm gì cũng thấy có kết quả xứng đáng.",
    },
    {
      tag: "TÀI CHÍNH",
      headline: "Ví lúc nào cũng rủng rỉnh",
      text: "Chúc {name} năm mới làm ra tiền dễ dàng hơn, ít tốn mấy khoản bất ngờ vô lý. Thích ăn gì ngon hay muốn mua món gì cho bản thân cũng không phải đắn đo quá nhiều.",
    },
    {
      tag: "NGHỈ NGƠI",
      headline: "Mệt thì cứ nghỉ một nhịp",
      text: "Hôm nào thấy đuối hay tụt mood thì {name} cứ cho phép mình chậm lại một bữa, nằm nghe nhạc, uống ly gì đó thích thích. Không phải lúc nào cũng cần gồng mình giỏi giang đâu nha.",
    },
    {
      tag: "BÌNH AN",
      headline: "Lòng lúc nào cũng yên",
      text: "Chúc {name} năm 2027 giữ được cái đầu nhẹ và lòng bình yên. Chuyện gì nằm ngoài tầm kiểm soát thì cứ để nó trôi qua, đừng tự làm khó mình vì mấy điều nhỏ nhặt nha.",
    },
    {
      tag: "QUANH MÌNH",
      headline: "Toàn gặp người tử tế",
      text: "Mong xung quanh {name} năm nay toàn là những người thật lòng, nói chuyện thoải mái và biết trân trọng nhau. Còn ai hay làm {name} bực mình thì tự động tránh xa hết cho nhẹ người.",
    },
    {
      tag: "GIA ĐÌNH",
      headline: "Nhà cửa luôn ấm áp",
      text: "Chúc {name} và gia đình năm mới lúc nào cũng mạnh khỏe, bình an, có nhiều bữa cơm đông đủ tiếng cười. Về nhà lúc nào cũng thấy ấm áp và được nạp lại năng lượng.",
    },
    {
      tag: "TÌNH BẠN",
      headline: "Lúc nào rảnh cứ nhắn nha",
      text: "Năm mới có chuyện gì vui muốn kể, hay hôm nào tự dưng chán chẳng biết nói với ai, thì {name} cứ nhắn cho tớ nha. Lúc nào rảnh mình hẹn nhau làm ly nước nói chuyện xàm xí cũng vui.",
    },
    {
      tag: "CHÀO 2027",
      headline: "Happy New Year, {name}",
      text: "Viết dài quá sợ {name} đọc mỏi mắt mất. Chúc {name} một năm 2027 thật rực rỡ, khỏe mạnh, hay cười và tự hào về những gì mình làm được nha. Giờ thì ngắm pháo hoa thôi!",
    },
  ],

  // 45 mục "Năm 2026 tớ đã..." (3 cột × 15 mục trên desktop, 2 cột gọn gàng trên mobile)
  recapBadge: "2026 RECAP",
  recapItems: [
    // Cột 1 (0–14)
    "Nghỉ việc",
    "Có công việc mới",
    "Yêu ai đó",
    "Rời xa ai đó",
    "Nuôi thú cưng",
    "Đi về nhà",
    "Xa gia đình",
    "Cười thật nhiều",
    "Khóc thật to",
    "Kết hôn",
    "Đi chơi 1 mình",
    "Đi du lịch",
    "Đi workshop",
    "Chụp nhiều ảnh",
    "Unbox 1 món đồ mơ ước từ lâu",
    // Cột 2 (15–29)
    "Mất đi 1 người đặc biệt",
    "Ngủ nguyên 1 ngày",
    "Ăn cơm với gia đình",
    "Yêu bản thân hơn",
    "Trượt môn",
    "Học được điều mới",
    "Mất tiền ngu",
    "Có một thói quen tốt",
    "Bỏ một thói quen xấu",
    "Đọc 1 cuốn sách",
    "Học 1 ngôn ngữ mới",
    "Gặp thêm người mới",
    "Được ai đó yêu thương",
    "Có em bé",
    "Dành thời gian cho gia đình",
    // Cột 3 (30–44)
    "Đi concert",
    "Đi từ thiện",
    "Đi bão",
    "Say rượu",
    "Đổi Style",
    "Tăng cân",
    "Giảm cân",
    "Khởi nghiệp",
    "Đi overnight",
    "Đi viện",
    "Ra trường",
    "Đi date",
    "Vượt qua nỗi sợ",
    "Còn sống",
    "Mua 1 món quà cho gia đình",
  ],
};

/* ==========================================================================
   Helpers & Storage
   ========================================================================== */
const STORAGE_KEY_RECAP = "ny2027_recap_v2";
const STORAGE_KEY_TORN = "ny2027_recap_torn_v1";
const STORAGE_KEY_NAME = "ny2027_user_name_v1";
const STORAGE_KEY_NAME_SKIPPED = "ny2027_name_skipped_v1";

function personalizeText(template) {
  const displayName = (APP.toName || "").trim() || "bạn";
  return String(template || "").replace(/\{name\}/g, displayName);
}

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
    // ignore
  }
}

function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

const WEEKDAYS_VI = [
  "Chủ Nhật",
  "Thứ Hai",
  "Thứ Ba",
  "Thứ Tư",
  "Thứ Năm",
  "Thứ Sáu",
  "Thứ Bảy",
];

function formatVietnameseDate(date) {
  const wd = WEEKDAYS_VI[date.getDay()];
  return `${wd} • ${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}/${date.getFullYear()}`;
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
  };
}

/* ==========================================================================
   Subtle Twinkling Stars
   ========================================================================== */
function initStars() {
  const container = document.getElementById("starsLayer");
  if (!container) return;
  const count = window.innerWidth < 680 ? 22 : 38;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "star";
    const size = 1 + Math.random() * 1.8;
    s.style.width = `${size.toFixed(1)}px`;
    s.style.height = `${size.toFixed(1)}px`;
    s.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    s.style.top = `${(Math.random() * 82).toFixed(2)}%`;
    s.style.setProperty("--dur", `${(3 + Math.random() * 4.5).toFixed(1)}s`);
    s.style.setProperty("--delay", `${(Math.random() * 4).toFixed(1)}s`);
    frag.appendChild(s);
  }
  container.appendChild(frag);
}

/* ==========================================================================
   Bug-Free AudioDirector
   - Monotonic session guard prevents overlapping Christmas loops
   - Clean dual-tap stereo hall delay (zero harsh convolver artifacts)
   - Felt Piano & Celesta Christmas medley: Silent Night + Jingle Bells
   - Seamless crossfade to ABBA "Happy New Year" MP3 @ 46.8s at 00:00:00
   - Synthesized paper-rip sound + balanced firework boom/crackle SFX
   ========================================================================== */
class AudioDirector {
  constructor(onStatusChange) {
    this.onStatusChange = onStatusChange;
    this.ctx = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.phase = "christmas"; // "christmas" | "newyear"
    this.playing = false;
    this.awaitingGesture = false;
    this.pendingPlayEl = null;
    this.pendingPlayPromise = null;
    this.mutedPrimedEl = null;
    this.lastLaunchAt = 0;
    this.lastBoomAt = 0;

    this.xmasSessionId = 0;
    this.xmasBus = null;
    this.xmasTimer = null;
    this.xmasNodes = new Set();
    this.xmasSongIdx = 0;
    this.xmasAudioEl = null;
    this.xmasAudioFailed = false;
    this.xmasFadeTimer = null;
    this.xmasStartSec = Number(CONFIG.christmasStartSec) || 0;

    this.nyAudioEl = null;
    this.nyAudioFailed = false;
    this.nyFadeTimer = null;
    this.nyStartSec = Number(CONFIG.newYearStartSec) || 0;
    this.secondaryWarmed = false;

    const early = window.__EARLY_AUDIO || null;
    const isAfterMidnight = Date.now() >= Date.parse(CONFIG.targetISO);

    if (CONFIG.christmasMusicUrl && CONFIG.christmasMusicUrl.trim()) {
      this.xmasAudioEl =
        early && early.phase === "christmas" && early.el
          ? early.el
          : new Audio(CONFIG.christmasMusicUrl.trim());
      this.xmasAudioEl.preload = isAfterMidnight ? "none" : "auto";
      this.xmasAudioEl.loop = true;
      this.xmasAudioEl.volume = 0;
      this.xmasAudioEl.addEventListener("error", () => {
        this.xmasAudioFailed = true;
      });
    }

    if (CONFIG.newYearMusicUrl && CONFIG.newYearMusicUrl.trim()) {
      this.nyAudioEl =
        early && early.phase === "newyear" && early.el
          ? early.el
          : new Audio(CONFIG.newYearMusicUrl.trim());
      this.nyAudioEl.preload = isAfterMidnight ? "auto" : "none";
      this.nyAudioEl.loop = true;
      this.nyAudioEl.volume = 0;
      this.nyAudioEl.addEventListener("error", () => {
        this.nyAudioFailed = true;
      });
    }

    // Load the secondary track quietly AFTER the active track is ready (zero initial contention)
    if (!isAfterMidnight && this.xmasAudioEl && this.nyAudioEl) {
      const warm = () => this.warmSecondaryTrack();
      if (this.xmasAudioEl.readyState >= 4) {
        setTimeout(warm, 600);
      } else {
        this.xmasAudioEl.addEventListener("canplaythrough", warm, { once: true });
        setTimeout(warm, 3500);
      }
    }
  }

  warmSecondaryTrack() {
    if (this.secondaryWarmed || !this.nyAudioEl || this.nyAudioFailed) return;
    this.secondaryWarmed = true;
    this.nyAudioEl.preload = "auto";
    try {
      if (this.nyAudioEl.readyState === 0) this.nyAudioEl.load();
    } catch {
      // ignore
    }
  }

  emit() {
    if (!this.onStatusChange) return;
    let label = "Piano Theme";
    if (this.muted) label = "Đã tắt tiếng";
    else if (this.phase === "newyear") label = "Happy New Year";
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
    return this.ctx;
  }

  resumeSFXContext() {
    const ctx = this.ensureContext();
    if (ctx && ctx.state === "suspended") {
      return ctx.resume().catch(() => {});
    }
    return Promise.resolve();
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

  fadeVolume(el, from, to, durationMs, onDone, timerKey = "nyFadeTimer") {
    if (this[timerKey]) clearInterval(this[timerKey]);
    const stepMs = 30;
    const steps = Math.max(1, Math.round(durationMs / stepMs));
    let i = 0;
    el.volume = from;
    this[timerKey] = setInterval(() => {
      i += 1;
      const t = Math.min(1, i / steps);
      el.volume = Number((from + (to - from) * t).toFixed(3));
      if (t >= 1) {
        clearInterval(this[timerKey]);
        this[timerKey] = null;
        if (onDone) onDone();
      }
    }, stepMs);
  }

  createCleanDelayBus(ctx) {
    const input = ctx.createGain();
    input.gain.setValueAtTime(0.0001, ctx.currentTime);
    input.gain.linearRampToValueAtTime(0.76, ctx.currentTime + 0.6);

    const dry = ctx.createGain();
    dry.gain.value = 0.86;
    input.connect(dry);
    dry.connect(ctx.destination);

    // Clean dual-tap warm hall delay (zero crackling / clipping)
    const d1 = ctx.createDelay(1.0);
    d1.delayTime.value = 0.29;
    const d2 = ctx.createDelay(1.0);
    d2.delayTime.value = 0.43;

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 2200;

    const fb = ctx.createGain();
    fb.gain.value = 0.26;
    const wet = ctx.createGain();
    wet.gain.value = 0.24;

    input.connect(d1);
    d1.connect(lp);
    lp.connect(d2);
    d2.connect(fb);
    fb.connect(d1);
    lp.connect(wet);
    wet.connect(ctx.destination);

    return input;
  }

  registerNode(node) {
    this.xmasNodes.add(node);
    node.onended = () => this.xmasNodes.delete(node);
  }

  playFeltPiano(ctx, bus, midi, startTime, duration, velocity = 0.13) {
    const freq = midiToFreq(midi);

    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, startTime);

    const overtone = ctx.createOscillator();
    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(Math.min(2800, freq * 4.5), startTime);
    lp.frequency.exponentialRampToValueAtTime(
      Math.max(460, freq * 1.7),
      startTime + Math.min(duration, 1.3)
    );

    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.0001, startTime);
    g1.gain.linearRampToValueAtTime(velocity, startTime + 0.02);
    g1.gain.exponentialRampToValueAtTime(
      velocity * 0.44,
      startTime + Math.min(0.42, duration * 0.45)
    );
    g1.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.38);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, startTime);
    g2.gain.linearRampToValueAtTime(velocity * 0.2, startTime + 0.014);
    g2.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + Math.min(0.55, duration * 0.72)
    );

    osc.connect(g1);
    overtone.connect(g2);
    g1.connect(lp);
    g2.connect(lp);
    lp.connect(bus);

    this.registerNode(osc);
    this.registerNode(overtone);
    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.45);
    overtone.stop(startTime + Math.min(0.6, duration + 0.1));
  }

  playSleighBell(ctx, bus, startTime, accent = 1) {
    if (!this.noiseBuffer) return;
    // Crisp metallic sleigh-bell shake (high-pass shimmer + metallic partials)
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.setValueAtTime(5200, startTime);

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(8400, startTime);
    bp.Q.value = 1.8;

    const g = ctx.createGain();
    const peak = 0.036 * accent;
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(peak, startTime + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.085);

    src.connect(hp);
    hp.connect(bp);
    bp.connect(g);
    g.connect(bus);
    this.registerNode(src);
    src.start(startTime, Math.random() * 0.5, 0.1);

    // Delicate metallic jingle bell ring partials
    const bellFreqs = accent >= 1 ? [3520, 4698] : [3951];
    bellFreqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, startTime);
      const bg = ctx.createGain();
      bg.gain.setValueAtTime(0.0001, startTime);
      bg.gain.linearRampToValueAtTime(0.011 * accent * (idx === 0 ? 1 : 0.7), startTime + 0.004);
      bg.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.14);
      osc.connect(bg);
      bg.connect(bus);
      this.registerNode(osc);
      osc.start(startTime);
      osc.stop(startTime + 0.16);
    });
  }

  playGlockenspiel(ctx, bus, midi, startTime, duration, velocity = 0.095) {
    const freq = midiToFreq(midi);
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    const harmonic = ctx.createOscillator();
    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(freq * 2.0, startTime);

    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.0001, startTime);
    g1.gain.linearRampToValueAtTime(velocity, startTime + 0.008);
    g1.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.28, duration * 1.15));

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, startTime);
    g2.gain.linearRampToValueAtTime(velocity * 0.25, startTime + 0.005);
    g2.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.18);

    osc.connect(g1);
    harmonic.connect(g2);
    g1.connect(bus);
    g2.connect(bus);

    this.registerNode(osc);
    this.registerNode(harmonic);
    osc.start(startTime);
    harmonic.start(startTime);
    osc.stop(startTime + Math.max(0.32, duration * 1.2));
    harmonic.stop(startTime + 0.2);
  }

  getJingleBellsScore() {
    // Upbeat joyful 167 BPM chorus in bright C5-G5 register (4/4)
    const beat = 0.36;
    const beatsPerBar = 4;
    const bars = [
      { chord: [48, 55, 60], notes: [[76, 0, 1], [76, 1, 1], [76, 2, 2]] },
      { chord: [48, 55, 60], notes: [[76, 0, 1], [76, 1, 1], [76, 2, 2]] },
      { chord: [48, 55, 60], notes: [[76, 0, 1], [79, 1, 1], [72, 2, 1.5], [74, 3.5, 0.5]] },
      { chord: [48, 55, 60], notes: [[76, 0, 3.6]] },
      { chord: [41, 53, 57], notes: [[77, 0, 1], [77, 1, 1], [77, 2, 1.5], [77, 3.5, 0.5]] },
      { chord: [48, 55, 60], notes: [[77, 0, 1], [76, 1, 1], [76, 2, 1], [76, 3, 0.5], [76, 3.5, 0.5]] },
      { chord: [43, 50, 55], notes: [[76, 0, 1], [74, 1, 1], [74, 2, 1], [76, 3, 1]] },
      { chord: [43, 53, 59], notes: [[74, 0, 2], [79, 2, 2]] },
      { chord: [48, 55, 60], notes: [[76, 0, 1], [76, 1, 1], [76, 2, 2]] },
      { chord: [48, 55, 60], notes: [[76, 0, 1], [76, 1, 1], [76, 2, 2]] },
      { chord: [48, 55, 60], notes: [[76, 0, 1], [79, 1, 1], [72, 2, 1.5], [74, 3.5, 0.5]] },
      { chord: [48, 55, 60], notes: [[76, 0, 3.6]] },
      { chord: [41, 53, 57], notes: [[77, 0, 1], [77, 1, 1], [77, 2, 1.5], [77, 3.5, 0.5]] },
      { chord: [48, 55, 60], notes: [[77, 0, 1], [76, 1, 1], [76, 2, 1], [76, 3, 0.5], [76, 3.5, 0.5]] },
      { chord: [43, 53, 59], notes: [[79, 0, 1], [79, 1, 1], [77, 2, 1], [74, 3, 1]] },
      { chord: [48, 55, 60], notes: [[72, 0, 3.6]] },
    ];
    return { beat, beatsPerBar, bars };
  }

  getDeckTheHallsScore() {
    // Cheerful fast 167 BPM Deck the Halls (4/4, C5-G5)
    const beat = 0.36;
    const beatsPerBar = 4;
    const bars = [
      { chord: [48, 55, 60], notes: [[79, 0, 1.5], [77, 1.5, 0.5], [76, 2, 1], [74, 3, 1]] },
      { chord: [48, 55, 60], notes: [[72, 0, 1], [74, 1, 1], [76, 2, 1], [72, 3, 1]] },
      { chord: [43, 50, 55], notes: [[74, 0, 0.5], [76, 0.5, 0.5], [77, 1, 0.5], [74, 1.5, 0.5], [76, 2, 1.5], [74, 3.5, 0.5]] },
      { chord: [48, 55, 60], notes: [[72, 0, 1], [71, 1, 1], [72, 2, 2]] },
      { chord: [48, 55, 60], notes: [[79, 0, 1.5], [77, 1.5, 0.5], [76, 2, 1], [74, 3, 1]] },
      { chord: [41, 53, 57], notes: [[72, 0, 1], [74, 1, 1], [76, 2, 1], [72, 3, 1]] },
      { chord: [43, 53, 59], notes: [[74, 0, 0.5], [76, 0.5, 0.5], [77, 1, 0.5], [74, 1.5, 0.5], [76, 2, 1.5], [74, 3.5, 0.5]] },
      { chord: [48, 55, 60], notes: [[72, 0, 1], [71, 1, 1], [72, 2, 2]] },
    ];
    return { beat, beatsPerBar, bars };
  }

  scheduleNextXmasSong(sessionId) {
    if (sessionId !== this.xmasSessionId || this.phase !== "christmas" || this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;

    if (!this.xmasBus) {
      this.xmasBus = this.createCleanDelayBus(ctx);
    }

    const score =
      this.xmasSongIdx % 2 === 0
        ? this.getJingleBellsScore()
        : this.getDeckTheHallsScore();
    this.xmasSongIdx += 1;

    const { beat, beatsPerBar, bars } = score;
    const barLen = beat * beatsPerBar;
    const t0 = ctx.currentTime + 0.08;

    bars.forEach((bar, bIdx) => {
      const start = t0 + bIdx * barLen;
      // Bouncy upbeat bass + piano chord stabs
      this.playFeltPiano(ctx, this.xmasBus, bar.chord[0], start, beat * 1.4, 0.095);
      this.playFeltPiano(ctx, this.xmasBus, bar.chord[1], start + beat, beat * 0.8, 0.055);
      this.playFeltPiano(ctx, this.xmasBus, bar.chord[0] + 12, start + beat * 2, beat * 1.1, 0.068);
      this.playFeltPiano(ctx, this.xmasBus, bar.chord[2], start + beat * 3, beat * 0.8, 0.055);

      // Rhythmic sleigh bells shaking on every beat (stronger on 1 & 3)
      for (let b = 0; b < beatsPerBar; b++) {
        const accent = b === 0 || b === 2 ? 1.15 : 0.72;
        this.playSleighBell(ctx, this.xmasBus, start + b * beat, accent);
      }

      // Bright joyful glockenspiel + warm piano melody
      bar.notes.forEach(([midi, startBeat, durBeats]) => {
        const nt = start + startBeat * beat;
        const nd = durBeats * beat;
        this.playFeltPiano(ctx, this.xmasBus, midi - 12, nt, nd, 0.085);
        this.playGlockenspiel(ctx, this.xmasBus, midi, nt, nd, 0.11);
      });
    });

    const totalMs = (bars.length * barLen + 0.4) * 1000;
    this.xmasTimer = setTimeout(() => {
      this.scheduleNextXmasSong(sessionId);
    }, totalMs);
  }

  stopChristmas(fadeMs = 450) {
    this.xmasSessionId += 1;
    if (this.xmasTimer) {
      clearTimeout(this.xmasTimer);
      this.xmasTimer = null;
    }
    if (this.xmasAudioEl) {
      if (this.xmasFadeTimer) {
        clearInterval(this.xmasFadeTimer);
        this.xmasFadeTimer = null;
      }
      if (this.mutedPrimedEl === this.xmasAudioEl) {
        this.mutedPrimedEl = null;
      }
      const el = this.xmasAudioEl;
      el.muted = false;
      if (!el.paused && fadeMs > 0 && el.volume > 0.02) {
        this.fadeVolume(
          el,
          el.volume,
          0,
          fadeMs,
          () => {
            el.pause();
            el.volume = 0;
          },
          "xmasFadeTimer"
        );
      } else {
        el.pause();
        el.volume = 0;
      }
    }
    if (this.xmasBus && this.ctx) {
      const bus = this.xmasBus;
      this.xmasBus = null;
      const now = this.ctx.currentTime;
      try {
        bus.gain.cancelScheduledValues(now);
        bus.gain.setValueAtTime(Math.max(0.0001, bus.gain.value), now);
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

  beginChristmasPlayback() {
    if (this.playing && this.phase === "christmas") return true;
    const sessionId = ++this.xmasSessionId;
    this.playing = true;
    this.awaitingGesture = false;
    this.scheduleNextXmasSong(sessionId);
    this.emit();
    return true;
  }

  playTrackFrom(el, startSec, targetVol, fadeMs, fadeKey, startVol = 0.18) {
    if (!el) return Promise.resolve(false);

    // Prevent pointerdown/click burst from aborting an in-flight play() call
    if (this.pendingPlayEl === el && this.pendingPlayPromise) {
      return this.pendingPlayPromise;
    }

    const applySeek = () => {
      if (startSec <= 0) return;
      try {
        const max = Number.isFinite(el.duration) ? Math.max(0, el.duration - 1) : startSec;
        el.currentTime = Math.min(startSec, max);
      } catch {
        // ignore
      }
    };

    // Instant zero-latency unmute if audio was pre-primed silently under strict autoplay policy
    if (this.mutedPrimedEl === el && !el.paused) {
      el.muted = false;
      applySeek();
      this.fadeVolume(el, startVol, targetVol, fadeMs, null, fadeKey);
      this.mutedPrimedEl = null;
      this.playing = true;
      this.awaitingGesture = false;
      this.emit();
      return Promise.resolve(true);
    }

    el.muted = false;
    if (startSec > 0) {
      if (el.readyState >= 1) {
        applySeek();
      } else {
        el.addEventListener("loadedmetadata", applySeek, { once: true });
      }
    }

    // IMPORTANT: invoke play() synchronously to keep user-gesture activation on Safari/iOS/Chrome!
    const p = el
      .play()
      .then(() => {
        if (el.readyState >= 1 && startSec > 0 && el.currentTime < startSec - 0.5) {
          applySeek();
        }
        this.fadeVolume(el, startVol, targetVol, fadeMs, null, fadeKey);
        this.mutedPrimedEl = null;
        this.playing = true;
        this.awaitingGesture = false;
        this.emit();
        return true;
      })
      .catch((err) => {
        if (err && err.name === "AbortError") {
          return false;
        }
        if (err && err.name === "NotAllowedError") {
          this.playing = false;
          this.awaitingGesture = true;
          this.emit();
          // Silently pre-prime media pipeline so the very first tap/click unmutes instantaneously
          try {
            el.muted = true;
            const prime = el.play();
            if (prime && typeof prime.then === "function") {
              prime
                .then(() => {
                  if (!this.playing) this.mutedPrimedEl = el;
                })
                .catch(() => {
                  el.muted = false;
                });
            }
          } catch {
            el.muted = false;
          }
          return false;
        }
        this.playing = false;
        this.emit();
        return false;
      })
      .finally(() => {
        if (this.pendingPlayEl === el && this.pendingPlayPromise === p) {
          this.pendingPlayEl = null;
          this.pendingPlayPromise = null;
        }
      });

    this.pendingPlayEl = el;
    this.pendingPlayPromise = p;
    return p;
  }

  startChristmas(forceRestart = false) {
    if (forceRestart) {
      this.stopChristmas(180);
    } else if (this.playing && this.phase === "christmas") {
      return Promise.resolve(true);
    }

    this.phase = "christmas";

    if (this.nyFadeTimer) {
      clearInterval(this.nyFadeTimer);
      this.nyFadeTimer = null;
    }
    if (this.nyAudioEl) {
      if (this.mutedPrimedEl === this.nyAudioEl) this.mutedPrimedEl = null;
      this.nyAudioEl.pause();
      this.nyAudioEl.volume = 0;
      this.nyAudioEl.muted = false;
    }

    if (this.xmasAudioEl && !this.xmasAudioFailed) {
      this.resumeSFXContext();
      return this.playTrackFrom(
        this.xmasAudioEl,
        this.xmasStartSec,
        0.72,
        280,
        "xmasFadeTimer",
        0.18
      );
    }

    // IMPORTANT: call ensureContext() + ctx.resume() synchronously inside user gesture
    const ctx = this.ensureContext();
    if (!ctx) return Promise.resolve(false);

    if (ctx.state === "running") {
      return Promise.resolve(this.beginChristmasPlayback());
    }

    const resumePromise = ctx.resume();
    if (resumePromise && typeof resumePromise.then === "function") {
      return resumePromise
        .then(() => {
          if (ctx.state === "running") {
            return this.beginChristmasPlayback();
          }
          this.playing = false;
          this.awaitingGesture = true;
          this.emit();
          return false;
        })
        .catch(() => {
          this.playing = false;
          this.awaitingGesture = true;
          this.emit();
          return false;
        });
    }

    this.playing = false;
    this.awaitingGesture = true;
    this.emit();
    return Promise.resolve(false);
  }

  switchToNewYear() {
    this.phase = "newyear";
    this.stopChristmas(700);

    if (this.nyAudioEl && !this.nyAudioFailed) {
      this.resumeSFXContext();
      return this.playTrackFrom(
        this.nyAudioEl,
        this.nyStartSec,
        0.88,
        320,
        "nyFadeTimer",
        0.22
      );
    }

    this.playing = false;
    this.emit();
    return Promise.resolve(false);
  }

  tryAutoplay() {
    if (this.phase === "newyear") return this.switchToNewYear();
    return this.startChristmas(false);
  }

  unlockFromGesture() {
    const sfxPromise = this.resumeSFXContext();
    if (this.playing && !this.awaitingGesture) {
      return sfxPromise.then(() => !this.ctx || this.ctx.state === "running");
    }
    return Promise.all([this.tryAutoplay(), sfxPromise]).then(
      ([started]) => Boolean(started) && (!this.ctx || this.ctx.state === "running")
    );
  }

  /* UI + Ritual Paper Rip + Cinema Firework SFX */
  playTick() {
    if (this.muted || !this.ctx || this.ctx.state !== "running" || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = 1750;
    f.Q.value = 2;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.024, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
    src.connect(f);
    f.connect(g);
    g.connect(this.ctx.destination);
    src.start(now, Math.random() * 0.4, 0.04);
  }

  playPenTick(checked) {
    if (this.muted || !this.ctx || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(checked ? 660 : 390, now);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.03, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  playPaperRip() {
    if (this.muted || !this.ctx || this.ctx.state !== "running" || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(950, now);
    bp.frequency.linearRampToValueAtTime(2800, now + 0.25);
    bp.frequency.linearRampToValueAtTime(1400, now + 0.56);
    bp.Q.value = 1.4;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.09, now + 0.05);
    g.gain.setValueAtTime(0.075, now + 0.16);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.58);

    src.connect(bp);
    bp.connect(g);
    g.connect(this.ctx.destination);
    src.start(now, 0, 0.62);
  }

  playLaunch() {
    if (this.muted || !this.ctx || this.ctx.state !== "running" || !this.noiseBuffer) return;
    const perfNow = performance.now();
    if (perfNow - this.lastLaunchAt < 90) return;
    this.lastLaunchAt = perfNow;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.setValueAtTime(480, now);
    f.frequency.exponentialRampToValueAtTime(2300, now + 0.42);
    f.Q.value = 3.2;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.015, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.44);
    src.connect(f);
    f.connect(g);
    g.connect(this.ctx.destination);
    src.start(now, Math.random() * 0.4, 0.46);
  }

  playBoom(intensity = 1) {
    if (this.muted || !this.ctx || this.ctx.state !== "running" || !this.noiseBuffer) return;
    const perfNow = performance.now();
    if (perfNow - this.lastBoomAt < 75) return;
    this.lastBoomAt = perfNow;
    const now = this.ctx.currentTime;
    const vol = Math.min(1, Math.max(0.45, intensity));

    // Sub-bass sky thump
    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(104 * (0.9 + Math.random() * 0.2), now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.52);
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(0.0001, now);
    og.gain.linearRampToValueAtTime(0.095 * vol, now + 0.01);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    osc.connect(og);
    og.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.64);

    // Wide low air burst
    const b = this.ctx.createBufferSource();
    b.buffer = this.noiseBuffer;
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(420, now);
    lp.frequency.exponentialRampToValueAtTime(150, now + 0.65);
    const bg = this.ctx.createGain();
    bg.gain.setValueAtTime(0.0001, now);
    bg.gain.linearRampToValueAtTime(0.07 * vol, now + 0.01);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.68);
    b.connect(lp);
    lp.connect(bg);
    bg.connect(this.ctx.destination);
    b.start(now, Math.random() * 0.2, 0.7);
  }
}

/* ==========================================================================
   Optimized 60 FPS Dual-Layer 3D Volumetric Snowfall Engine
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
    this.lastFrame = 0;
    this.resizeTimer = null;
    this.isMobile = window.innerWidth < 680;
    this.dpr = this.isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
    this.maxCrystal = this.isMobile ? 22 : 30;
    this.bgSoft = [];
    this.bgCrystals = [];
    this.fgBokeh = [];

    this.crystalSprite = this.createCrystalSprite(48);
    this.bokehSprite = this.createBokehSprite(64);
    this.softSprite = this.createSoftSprite(24);

    this.resize(true);
    this.seedFlakes();
    window.addEventListener(
      "resize",
      () => {
        clearTimeout(this.resizeTimer);
        this.resizeTimer = setTimeout(() => this.resize(false), 120);
      },
      { passive: true }
    );

    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener(
        "pointermove",
        (e) => {
          this.targetPointerX = (e.clientX / Math.max(1, this.width) - 0.5) * 2;
        },
        { passive: true }
      );
    }

    requestAnimationFrame((t) => this.loop(t));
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
      ctx.lineWidth = size * 0.038;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.stroke();
      ctx.lineWidth = size * 0.024;
      for (const [frac, armFrac] of [
        [0.44, 0.28],
        [0.72, 0.19],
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
    return c;
  }

  createBokehSprite(size) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    const r = size / 2;
    const grad = ctx.createRadialGradient(r, r, 0, r, r, r);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.66)");
    grad.addColorStop(0.5, "rgba(232, 242, 255, 0.28)");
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
    grad.addColorStop(0.55, "rgba(230, 242, 255, 0.4)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(r, r, r, 0, Math.PI * 2);
    ctx.fill();
    return c;
  }

  resize(force = false) {
    const newW = window.innerWidth;
    const newH = window.innerHeight;
    const nextMobile = newW < 680;
    // Ignore minor mobile address-bar height-only changes to eliminate scroll flicker/jank
    if (!force && nextMobile && newW === this.width && Math.abs(newH - this.height) < 120) {
      return;
    }
    this.isMobile = nextMobile;
    this.dpr = nextMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
    this.maxCrystal = nextMobile ? 22 : 30;
    this.width = newW;
    this.height = newH;
    const cw = Math.floor(newW * this.dpr);
    const ch = Math.floor(newH * this.dpr);
    [
      [this.bgCanvas, this.bgCtx],
      [this.fgCanvas, this.fgCtx],
    ].forEach(([canvas, ctx]) => {
      if (!canvas || !ctx) return;
      canvas.width = cw;
      canvas.height = ch;
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    });
  }

  seedFlakes() {
    const count = this.isMobile ? 95 : 165;
    const fgCount = this.isMobile ? 14 : 24;
    this.bgSoft = [];
    this.bgCrystals = [];
    this.fgBokeh = [];

    for (let i = 0; i < count; i++) {
      const isForeground = i < fgCount;
      const z = isForeground ? 0.24 + Math.random() * 0.28 : 0.52 + Math.random() * 1.85;
      const isCrystal = !isForeground && z < 1.24 && Math.random() < 0.42;
      const flake = {
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        z,
        phase: Math.random() * Math.PI * 2,
        swaySpeed: 0.65 + Math.random() * 1.0,
        swayAmp: (20 + Math.random() * 34) / z,
        fallBase: (58 + Math.random() * 44) / z,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.032,
        tumble: Math.random() * Math.PI * 2,
        tumbleSpeed: 0.012 + Math.random() * 0.024,
        size: isForeground
          ? (17 / z) * 0.58
          : isCrystal
          ? Math.min(this.maxCrystal, (11 / z) * 1.45)
          : Math.max(3.0, 9.2 / z),
        alpha: isForeground
          ? 0.28 + Math.random() * 0.26
          : isCrystal
          ? Math.min(0.95, 0.42 + (1 / z) * 0.36) * (this.isMobile ? 0.78 : 0.9)
          : Math.min(0.95, 0.42 + (1 / z) * 0.36),
        parallax: 28 / z,
        windMul: 42 / z,
      };
      if (isForeground) this.fgBokeh.push(flake);
      else if (isCrystal) this.bgCrystals.push(flake);
      else this.bgSoft.push(flake);
    }
  }

  loop(now = 0) {
    requestAnimationFrame((t) => this.loop(t));
    if (document.hidden || !this.bgCtx || !this.fgCtx) return;

    // 60fps cap so 120Hz/144Hz monitors don't double CPU/GPU work or double snow speed
    if (this.lastFrame && now - this.lastFrame < 15.2) return;
    const dt = this.lastFrame ? now - this.lastFrame : 16.6667;
    this.lastFrame = now;
    const step = Math.min(2, dt / 16.6667);

    const w = this.width;
    const h = this.height;
    const dpr = this.dpr;
    const bgCtx = this.bgCtx;
    const fgCtx = this.fgCtx;
    const reduce = this.reduceMotion;

    this.time += 0.018 * step;
    const t = this.time;
    this.pointerX += (this.targetPointerX - this.pointerX) * 0.05;
    const pX = this.pointerX;
    // Livelier winter wind sweep
    const wind = 0.95 + Math.sin(t * 0.45) * 0.85 + Math.sin(t * 0.16) * 0.55;
    const fallStep = 0.028 * step;
    const driftStep = 0.018 * step;

    bgCtx.clearRect(0, 0, w, h);
    fgCtx.clearRect(0, 0, w, h);

    // 1. Background soft snow (branch-free, zero save/restore)
    const soft = this.bgSoft;
    const softSprite = this.softSprite;
    for (let i = 0; i < soft.length; i++) {
      const f = soft[i];
      if (!reduce) {
        f.y += f.fallBase * fallStep;
        f.x += (wind * f.windMul + Math.sin(t * f.swaySpeed + f.phase) * f.swayAmp * 0.42) * driftStep;
        if (f.y > h + 44) { f.y = -34; f.x = Math.random() * (w + 120) - 80; }
        if (f.x > w + 52) f.x = -40;
        if (f.x < -90) f.x = w + 40;
      }
      bgCtx.globalAlpha = f.alpha;
      const half = f.size * 0.5;
      bgCtx.drawImage(softSprite, f.x - pX * f.parallax - half, f.y - half, f.size, f.size);
    }

    // 2. Background 3D crystals (direct setTransform = zero save/restore overhead)
    const crystals = this.bgCrystals;
    const crystalSprite = this.crystalSprite;
    for (let i = 0; i < crystals.length; i++) {
      const f = crystals[i];
      if (!reduce) {
        f.y += f.fallBase * fallStep;
        f.x += (wind * f.windMul + Math.sin(t * f.swaySpeed + f.phase) * f.swayAmp * 0.42) * driftStep;
        f.rot += f.rotSpeed * step;
        f.tumble += f.tumbleSpeed * step;
        if (f.y > h + 44) { f.y = -34; f.x = Math.random() * (w + 120) - 80; }
        if (f.x > w + 52) f.x = -40;
        if (f.x < -90) f.x = w + 40;
      }
      const px = f.x - pX * f.parallax;
      const cos = Math.cos(f.rot);
      const sin = Math.sin(f.rot);
      const sx = Math.max(0.3, Math.abs(Math.cos(f.tumble)));
      bgCtx.globalAlpha = f.alpha;
      bgCtx.setTransform(cos * sx * dpr, sin * sx * dpr, -sin * dpr, cos * dpr, px * dpr, f.y * dpr);
      const half = f.size * 0.5;
      bgCtx.drawImage(crystalSprite, -half, -half, f.size, f.size);
    }
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bgCtx.globalAlpha = 1;

    // 3. Foreground bokeh snow (branch-free, zero save/restore)
    const bokeh = this.fgBokeh;
    const bokehSprite = this.bokehSprite;
    for (let i = 0; i < bokeh.length; i++) {
      const f = bokeh[i];
      if (!reduce) {
        f.y += f.fallBase * fallStep;
        f.x += (wind * f.windMul + Math.sin(t * f.swaySpeed + f.phase) * f.swayAmp * 0.42) * driftStep;
        if (f.y > h + 44) { f.y = -34; f.x = Math.random() * (w + 120) - 80; }
        if (f.x > w + 52) f.x = -40;
        if (f.x < -90) f.x = w + 40;
      }
      fgCtx.globalAlpha = f.alpha;
      const half = f.size * 0.5;
      fgCtx.drawImage(bokehSprite, f.x - pX * f.parallax - half, f.y - half, f.size, f.size);
    }
    fgCtx.globalAlpha = 1;
  }
}

/* ==========================================================================
   Zero-Lag 60 FPS Grand Cinema-Grade Fireworks Engine
   Uses destination-out trail persistence + 1 stroke/spark + pre-rendered glow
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
    this.showActive = false;
    this.showTimers = [];
    this.periodicInterval = null;
    this.isMobile = window.innerWidth < 680;
    this.dpr = this.isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
    this.maxSparks = this.isMobile ? 460 : 820;
    this.idleFrames = 0;
    this.rafId = null;
    this.lastFrame = 0;
    this.resizeTimer = null;
    this.bucketCache = new Map();

    this.flashSprite = this.createGlowSprite(256, [255, 224, 152]);
    this.resize(true);
    window.addEventListener(
      "resize",
      () => {
        clearTimeout(this.resizeTimer);
        this.resizeTimer = setTimeout(() => this.resize(false), 120);
      },
      { passive: true }
    );
  }

  ensureLoop() {
    if (this.rafId !== null) return;
    this.lastFrame = 0;
    this.idleFrames = 0;
    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }

  getColorBuckets(c1, c2) {
    const key = `${c1[0]},${c1[1]},${c1[2]}|${c2[0]},${c2[1]},${c2[2]}`;
    let buckets = this.bucketCache.get(key);
    if (buckets) return buckets;
    buckets = [];
    const steps = 4;
    for (let i = 0; i < steps; i++) {
      const prog = (i + 0.5) / steps;
      const alpha = Math.max(0.14, 1 - prog * prog);
      const r = (c1[0] + (c2[0] - c1[0]) * prog) | 0;
      const g = (c1[1] + (c2[1] - c1[1]) * prog) | 0;
      const b = (c1[2] + (c2[2] - c1[2]) * prog) | 0;
      buckets.push(`rgba(${r},${g},${b},${alpha.toFixed(2)})`);
    }
    this.bucketCache.set(key, buckets);
    return buckets;
  }

  createGlowSprite(size, [r, g, b]) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.55)`);
    grad.addColorStop(0.35, `rgba(${r}, ${g}, ${b}, 0.18)`);
    grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return c;
  }

  resize(force = false) {
    if (!this.canvas || !this.ctx) return;
    const newW = window.innerWidth;
    const newH = window.innerHeight;
    const nextMobile = newW < 680;
    if (!force && nextMobile && newW === this.width && Math.abs(newH - this.height) < 120) {
      return;
    }
    this.isMobile = nextMobile;
    this.dpr = nextMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
    this.maxSparks = nextMobile ? 460 : 820;
    this.width = newW;
    this.height = newH;
    this.canvas.width = Math.floor(newW * this.dpr);
    this.canvas.height = Math.floor(newH * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  pickPalette(type) {
    const map = {
      kamuroWillow: [
        [255, 232, 162],
        [251, 172, 58],
      ],
      doublePeony: [
        [255, 118, 134],
        [255, 238, 172],
      ],
      sapphireHalo: [
        [120, 214, 255],
        [255, 240, 190],
      ],
      goldenPalm: [
        [255, 224, 132],
        [244, 130, 48],
      ],
      ring: [
        [246, 196, 226],
        [255, 236, 176],
      ],
      crossetteStrobe: [
        [255, 250, 226],
        [146, 240, 224],
      ],
    };
    return map[type] || map.kamuroWillow;
  }

  launchShell(txNorm = null, tyNorm = null, shellType = null, scale = 1.1) {
    if (!this.ctx) return;
    const pool = [
      "kamuroWillow",
      "doublePeony",
      "sapphireHalo",
      "goldenPalm",
      "ring",
      "crossetteStrobe",
    ];
    const type = shellType || pool[Math.floor(Math.random() * pool.length)];
    const tx = (txNorm !== null ? txNorm : 0.14 + Math.random() * 0.72) * this.width;
    const ty = (tyNorm !== null ? tyNorm : 0.13 + Math.random() * 0.32) * this.height;
    const sx = tx + (Math.random() - 0.5) * 120;
    const sy = this.height + 16;

    const flightFrames = 38 + Math.random() * 12;
    const gravity = 0.125;
    const vx = (tx - sx) / flightFrames;
    const vy = (ty - sy - 0.5 * gravity * flightFrames * flightFrames) / flightFrames;

    this.rockets.push({
      x: sx,
      y: sy,
      px: sx,
      py: sy,
      vx,
      vy,
      gravity,
      age: 0,
      maxAge: flightFrames,
      type,
      scale,
    });
    this.audio.playLaunch();
    this.ensureLoop();
  }

  launchFanSalvo(count = 3, centerY = 0.22) {
    const spread = Math.min(0.7, 0.22 * count);
    const startX = 0.5 - spread / 2;
    const types = ["kamuroWillow", "doublePeony", "sapphireHalo", "goldenPalm", "ring"];
    for (let i = 0; i < count; i++) {
      const x = count === 1 ? 0.5 : startX + (spread * i) / (count - 1);
      const y = centerY + Math.abs(i - (count - 1) / 2) * 0.04;
      setTimeout(() => {
        this.launchShell(x, y, types[i % types.length], i === Math.floor(count / 2) ? 1.32 : 1.08);
      }, i * 115);
    }
  }

  explode(x, y, type, scale = 1.1) {
    const [primary, secondary] = this.pickPalette(type);
    const minDim = Math.min(this.width, this.height);
    const sizeScale = (minDim / 780) * scale;
    const speedFactor = Math.max(0.85, Math.min(1.55, sizeScale * 1.18));

    // Wide instant sky bloom flash (pre-rendered sprite = zero lag)
    const ctx = this.ctx;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.42;
    const fs = 360 * scale;
    ctx.drawImage(this.flashSprite, x - fs / 2, y - fs / 2, fs, fs);
    ctx.restore();

    this.audio.playBoom(scale >= 1.15 ? 1.0 : 0.8);

    const addSpark = (s) => {
      if (this.sparks.length >= this.maxSparks) return;
      s.buckets = this.getColorBuckets(s.c1, s.c2);
      this.sparks.push(s);
    };

    if (type === "goldenPalm") {
      const fronds = 18;
      for (let i = 0; i < fronds; i++) {
        const ang = (Math.PI * 2 * i) / fronds + (Math.random() - 0.5) * 0.14;
        const spd = (6.6 + Math.random() * 1.6) * speedFactor;
        addSpark({
          x, y, px: x, py: y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.6,
          c1: primary,
          c2: secondary,
          drag: 0.958,
          gravity: 0.11,
          life: 0,
          maxLife: 88 + Math.random() * 22,
          size: 3.4,
          strobe: false,
          splitAt: 0,
        });
      }
      for (let i = 0; i < 36; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (1.6 + Math.random() * 2.5) * speedFactor;
        addSpark({
          x, y, px: x, py: y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          c1: [255, 252, 236],
          c2: secondary,
          drag: 0.96,
          gravity: 0.06,
          life: 0,
          maxLife: 52 + Math.random() * 16,
          size: 2.0,
          strobe: true,
          splitAt: 0,
        });
      }
      return;
    }

    if (type === "ring") {
      const tilt = (Math.random() - 0.5) * 0.72;
      const ringN = 64;
      for (let i = 0; i < ringN; i++) {
        const ang = (Math.PI * 2 * i) / ringN;
        const spd = 6.2 * speedFactor;
        const rx = Math.cos(ang) * spd;
        const ry = Math.sin(ang) * spd * 0.36;
        addSpark({
          x, y, px: x, py: y,
          vx: rx * Math.cos(tilt) - ry * Math.sin(tilt),
          vy: rx * Math.sin(tilt) + ry * Math.cos(tilt),
          c1: primary,
          c2: secondary,
          drag: 0.966,
          gravity: 0.048,
          life: 0,
          maxLife: 72 + Math.random() * 14,
          size: 2.8,
          strobe: false,
          splitAt: 0,
        });
      }
      for (let i = 0; i < 36; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (1.8 + Math.random() * 2.4) * speedFactor;
        addSpark({
          x, y, px: x, py: y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          c1: [255, 250, 232],
          c2: secondary,
          drag: 0.962,
          gravity: 0.05,
          life: 0,
          maxLife: 58 + Math.random() * 16,
          size: 2.2,
          strobe: i % 3 === 0,
          splitAt: 0,
        });
      }
      return;
    }

    if (type === "crossetteStrobe") {
      const comets = 14;
      for (let i = 0; i < comets; i++) {
        const ang = (Math.PI * 2 * i) / comets + (Math.random() - 0.5) * 0.2;
        const spd = (5.8 + Math.random() * 1.4) * speedFactor;
        addSpark({
          x, y, px: x, py: y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          c1: primary,
          c2: secondary,
          drag: 0.97,
          gravity: 0.06,
          life: 0,
          maxLife: 48,
          size: 3.1,
          strobe: false,
          splitAt: 24 + Math.floor(Math.random() * 8),
        });
      }
      return;
    }

    const isWillow = type === "kamuroWillow";
    const outerN = isWillow ? 112 : 96;
    for (let i = 0; i < outerN; i++) {
      // Uniform 3D sphere projection
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const base = (isWillow ? 6.4 + Math.random() * 1.9 : 5.6 + Math.random() * 1.6) * speedFactor;
      const sinP = Math.sin(phi);
      const depth = 0.72 + (sinP * Math.sin(theta) + 1) * 0.28;
      addSpark({
        x, y, px: x, py: y,
        vx: sinP * Math.cos(theta) * base * depth,
        vy: (Math.cos(phi) * base - 0.35) * depth,
        c1: primary,
        c2: isWillow ? [232, 118, 42] : [255, 166, 98],
        drag: isWillow ? 0.962 : 0.968,
        gravity: isWillow ? 0.095 : 0.062,
        life: 0,
        maxLife: isWillow ? 104 + Math.random() * 28 : 74 + Math.random() * 18,
        size: (isWillow ? 2.6 : 2.8) * depth,
        strobe: !isWillow && i % 6 === 0,
        splitAt: 0,
      });
    }

    if (!isWillow) {
      for (let i = 0; i < 34; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (2.1 + Math.random() * 1.8) * speedFactor;
        addSpark({
          x, y, px: x, py: y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          c1: secondary,
          c2: primary,
          drag: 0.962,
          gravity: 0.055,
          life: 0,
          maxLife: 56 + Math.random() * 14,
          size: 2.2,
          strobe: true,
          splitAt: 0,
        });
      }
    }
  }

  startShow() {
    this.stopShow();
    this.showActive = true;

    this.launchFanSalvo(3, 0.22);

    const cues = [
      [1500, () => this.launchShell(0.22, 0.22, "kamuroWillow", 1.3)],
      [1900, () => this.launchShell(0.78, 0.24, "kamuroWillow", 1.26)],
      [3100, () => this.launchShell(0.5, 0.16, "goldenPalm", 1.32)],
      [4400, () => this.launchShell(0.32, 0.24, "ring", 1.18)],
      [4850, () => this.launchShell(0.68, 0.23, "crossetteStrobe", 1.18)],
      [6200, () => this.launchFanSalvo(4, 0.21)],
      [8200, () => this.launchShell(0.5, 0.17, "kamuroWillow", 1.35)],
      [9700, () => this.launchShell(0.26, 0.22, "sapphireHalo", 1.22)],
      [10100, () => this.launchShell(0.74, 0.22, "doublePeony", 1.22)],
      [11800, () => this.launchFanSalvo(5, 0.2)],
      [14600, () => this.launchShell(0.3, 0.22, "kamuroWillow", 1.28)],
      [15100, () => this.launchShell(0.7, 0.22, "goldenPalm", 1.28)],
    ];

    cues.forEach(([ms, fn]) => {
      this.showTimers.push(
        setTimeout(() => {
          if (!this.showActive || document.hidden) return;
          fn();
        }, ms)
      );
    });

    this.periodicInterval = setInterval(() => {
      if (!this.showActive || document.hidden) return;
      if (Math.random() < 0.3) {
        this.launchFanSalvo(3, 0.2 + Math.random() * 0.08);
      } else {
        this.launchShell(null, null, null, 1.08 + Math.random() * 0.24);
      }
    }, 2200);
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

  loop(now = 0) {
    if (document.hidden || !this.ctx) {
      this.rafId = requestAnimationFrame((t) => this.loop(t));
      return;
    }

    // 60fps cap for consistent speed & lower GPU cost on 120Hz/144Hz screens
    if (this.lastFrame && now - this.lastFrame < 15.2) {
      this.rafId = requestAnimationFrame((t) => this.loop(t));
      return;
    }
    const dt = this.lastFrame ? now - this.lastFrame : 16.6667;
    this.lastFrame = now;
    const step = Math.min(2, dt / 16.6667);

    const ctx = this.ctx;
    const active = this.rockets.length > 0 || this.sparks.length > 0;

    if (!active) {
      if (this.idleFrames < 40) {
        // Let remaining glowing trails fade naturally to fully transparent
        ctx.save();
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
        ctx.fillRect(0, 0, this.width, this.height);
        ctx.restore();
        this.idleFrames += 1;
        this.rafId = requestAnimationFrame((t) => this.loop(t));
      } else {
        ctx.clearRect(0, 0, this.width, this.height);
        // Demand-driven stop: 0% CPU/GPU when no fireworks are active!
        this.rafId = null;
      }
      return;
    }

    this.idleFrames = 0;

    // Silky transparent motion trails (10x faster than storing history arrays!)
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0, 0, 0, 0.17)";
    ctx.fillRect(0, 0, this.width, this.height);
    ctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";

    // Batch all rockets into one stroke call (O(1) swap-pop on detonation)
    const rockets = this.rockets;
    if (rockets.length > 0) {
      ctx.strokeStyle = "rgba(255, 224, 152, 0.9)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = rockets.length - 1; i >= 0; i--) {
        const rk = rockets[i];
        rk.px = rk.x;
        rk.py = rk.y;
        rk.x += rk.vx * step;
        rk.y += rk.vy * step;
        rk.vy += rk.gravity * step;
        rk.age += step;

        ctx.moveTo(rk.px, rk.py);
        ctx.lineTo(rk.x, rk.y);

        if (rk.age >= rk.maxAge) {
          this.explode(rk.x, rk.y, rk.type, rk.scale);
          rockets[i] = rockets[rockets.length - 1];
          rockets.pop();
        }
      }
      ctx.stroke();
    }

    // Sparks (O(1) swap-pop + precomputed color buckets = zero rgba() allocations/frame!)
    const sparks = this.sparks;
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.px = sp.x;
      sp.py = sp.y;
      sp.x += sp.vx * step;
      sp.y += sp.vy * step;
      const dragPow = step === 1 ? sp.drag : Math.pow(sp.drag, step);
      sp.vx *= dragPow;
      sp.vy = sp.vy * dragPow + sp.gravity * step;
      sp.life += step;

      if (sp.splitAt > 0 && sp.life >= sp.splitAt) {
        const subBuckets = this.getColorBuckets(sp.c2, [255, 168, 98]);
        for (let k = 0; k < 8; k++) {
          if (sparks.length >= this.maxSparks) break;
          const a = (Math.PI * 2 * k) / 8 + (Math.random() - 0.5) * 0.2;
          const spd = 2.0 + Math.random() * 1.4;
          sparks.push({
            x: sp.x, y: sp.y, px: sp.x, py: sp.y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            c1: sp.c2,
            c2: [255, 168, 98],
            buckets: subBuckets,
            drag: 0.94,
            gravity: 0.08,
            life: 0,
            maxLife: 38 + Math.random() * 14,
            size: 2.0,
            strobe: true,
            splitAt: 0,
          });
        }
        sparks[i] = sparks[sparks.length - 1];
        sparks.pop();
        continue;
      }

      const prog = sp.life / sp.maxLife;
      if (prog >= 1) {
        sparks[i] = sparks[sparks.length - 1];
        sparks.pop();
        continue;
      }

      if (sp.strobe && Math.random() < 0.28) continue;

      const bIdx = Math.min(3, (prog * 4) | 0);
      ctx.strokeStyle = sp.buckets[bIdx];
      ctx.lineWidth = Math.max(1.0, sp.size * (1 - prog * 0.45));
      ctx.beginPath();
      ctx.moveTo(sp.px, sp.py);
      ctx.lineTo(sp.x, sp.y);
      ctx.stroke();
    }

    ctx.restore();
    this.rafId = requestAnimationFrame((t) => this.loop(t));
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
  const fine = window.matchMedia("(pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduced) return;
  const el = document.getElementById("heroInner");
  if (!el) return;

  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;
  let rafId = null;

  function step() {
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    el.style.transform = `rotateX(${cx.toFixed(2)}deg) rotateY(${cy.toFixed(2)}deg)`;
    if (Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02) {
      rafId = requestAnimationFrame(step);
    } else {
      rafId = null;
    }
  }

  function schedule() {
    if (!rafId) rafId = requestAnimationFrame(step);
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      tx = -ny * 3.2;
      ty = nx * 4.2;
      schedule();
    },
    { passive: true }
  );

  window.addEventListener("pointerleave", () => {
    tx = 0;
    ty = 0;
    schedule();
  });
}

/* ==========================================================================
   Canvas 2D PNG Exporters (Cohesive Midnight-Winter Gold Theme)
   ========================================================================== */
function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = t;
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
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#060512");
  bg.addColorStop(0.56, "#141028");
  bg.addColorStop(1, "#090714");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const halo = ctx.createRadialGradient(W / 2, H * 0.44, 40, W / 2, H * 0.44, 540);
  halo.addColorStop(0, "rgba(245, 210, 135, 0.24)");
  halo.addColorStop(1, "rgba(245, 210, 135, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 84; i++) {
    ctx.fillStyle = `rgba(255,255,255,${(0.18 + Math.random() * 0.55).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(Math.random() * W, Math.random() * H, 1 + Math.random() * 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "rgba(245, 210, 135, 0.34)";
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

  ctx.fillStyle = "#f5d287";
  ctx.font = 'italic 600 164px "Cormorant Garamond", serif';
  ctx.fillText("2027", W / 2, 650);

  ctx.fillStyle = "rgba(247, 244, 236, 0.88)";
  ctx.font = '400 32px "Be Vietnam Pro", sans-serif';
  wrapText(ctx, personalizeText(APP.message), W - 260).forEach((ln, idx) => {
    ctx.fillText(ln, W / 2, 790 + idx * 52);
  });

  ctx.fillStyle = "rgba(245, 210, 135, 0.72)";
  ctx.font = '600 20px "Space Grotesk", sans-serif';
  ctx.fillText("01 . 01 . 2027", W / 2, H - 130);

  downloadCanvasPNG(c, "happy-new-year-2027.png", "Đã lưu thiệp happy-new-year-2027.png");
}

/* ==========================================================================
   State, DOM & Midnight Ritual Controller
   ========================================================================== */
const urlParams = parseUrlParams();
const IS_PREVIEW_ROUTE = document.documentElement.dataset.route === "preview";

const APP = {
  toName: urlParams.to || CONFIG.toName,
  message: urlParams.msg || CONFIG.message,
  targetMs: Date.parse(CONFIG.targetISO),
  mode: "live", // "live" | "preview"
  previewTargetMs: 0,
  arrived: false,
  celebrateStartedAt: 0,
  nameGateOpen: false,
  nameGateMode: "first", // "first" | "edit"
  pendingRitual: false,
  lastDateText: "",
  lastRenderedSec: -1,
  tickInterval: null,
  ritualTimers: [],
  wishIdx: 0,
  wishAnimating: false,
  recapChecked: new Set(safeGetStorage(STORAGE_KEY_RECAP, [])),
  recapTorn: Boolean(safeGetStorage(STORAGE_KEY_TORN, false)),
  toastTimer: null,
};

const els = {
  editNameBtn: document.getElementById("editNameBtn"),
  navNameText: document.getElementById("navNameText"),
  heroEyebrow: document.getElementById("heroEyebrow"),
  heroTitle: document.getElementById("heroTitle"),
  clockDeck: document.getElementById("clockDeck"),
  heroSub: document.getElementById("heroSub"),
  heroSurprise: document.getElementById("heroSurprise"),
  heroMessage: document.getElementById("heroMessage"),
  celebrateActions: document.getElementById("celebrateActions"),
  fireworkBurstBtn: document.getElementById("fireworkBurstBtn"),
  replayWishesBtn: document.getElementById("replayWishesBtn"),
  downloadCardBtn: document.getElementById("downloadCardBtn"),
  scrollCue: document.getElementById("scrollCue"),
  daysWrap: document.getElementById("flap-days-wrap"),
  colonDays: document.getElementById("colon-days"),
  recapSection: document.getElementById("recapSection"),
  recapBadge: document.getElementById("recapBadge"),
  recapProgressFill: document.getElementById("recapProgressFill"),
  recapScore: document.getElementById("recapScore"),
  recapGrid: document.getElementById("recapGrid"),
  recapMood: document.getElementById("recapMood"),
  recapSurprise: document.getElementById("recapSurprise"),
  saveRecapBtn: document.getElementById("saveRecapBtn"),
  resetRecapBtn: document.getElementById("resetRecapBtn"),
  ritualOverlay: document.getElementById("ritualOverlay"),
  tearStage: document.getElementById("tearStage"),
  tearHalfLeft: document.getElementById("tearHalfLeft"),
  tearHalfRight: document.getElementById("tearHalfRight"),
  wishDeck: document.getElementById("wishDeck"),
  wishCard: document.getElementById("wishCard"),
  wishStep: document.getElementById("wishStep"),
  wishTag: document.getElementById("wishTag"),
  wishHeadline: document.getElementById("wishHeadline"),
  wishText: document.getElementById("wishText"),
  wishDots: document.getElementById("wishDots"),
  wishNextBtn: document.getElementById("wishNextBtn"),
  wishFinalActions: document.getElementById("wishFinalActions"),
  wishWatchBtn: document.getElementById("wishWatchBtn"),
  wishSaveBtn: document.getElementById("wishSaveBtn"),
  wishRestartBtn: document.getElementById("wishRestartBtn"),
  nameGate: document.getElementById("nameGate"),
  nameGateTitle: document.getElementById("nameGateTitle"),
  nameGateSub: document.getElementById("nameGateSub"),
  nameForm: document.getElementById("nameForm"),
  nameInput: document.getElementById("nameInput"),
  nameSubmitBtn: document.getElementById("nameSubmitBtn"),
  nameSkipBtn: document.getElementById("nameSkipBtn"),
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

const audio = new AudioDirector();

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
  if (count <= 10) return "Một năm dịu nhẹ — quan trọng là giữ được năng lượng đẹp sang 2027.";
  if (count <= 22) return "Khá nhiều trải nghiệm đáng nhớ rồi đó, tick tiếp xem còn thiếu gì không.";
  if (count <= 34) return "Một năm 2026 nhiều cung bậc thật sự — lưu lại làm kỷ niệm thôi nào.";
  return "Trải nghiệm dày đặc cỡ này thì 2027 chắc chắn còn đáng nhớ hơn nữa.";
}

function updateRecapStats() {
  const total = CONFIG.recapItems.length;
  const done = APP.recapChecked.size;
  els.recapScore.textContent = `${done}/${total}`;
  els.recapProgressFill.style.width = `${Math.round((done / total) * 100)}%`;
  els.recapMood.textContent = getRecapMood(done);
}

function renderRecapChecklist() {
  els.recapBadge.textContent = CONFIG.recapBadge;
  els.recapGrid.innerHTML = "";

  const col1 = document.createElement("div");
  col1.className = "recap-col";
  const col2 = document.createElement("div");
  col2.className = "recap-col";
  const col3 = document.createElement("div");
  col3.className = "recap-col";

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

    if (idx < 15) col1.appendChild(btn);
    else if (idx < 30) col2.appendChild(btn);
    else col3.appendChild(btn);
  });

  els.recapGrid.append(col1, col2, col3);
  updateRecapStats();
}

/* ==========================================================================
   Midnight 00:00 Ritual: Pull Up -> Tear 2026 Card -> Next-Gated Wishes Deck
   ========================================================================== */
function clearRitualTimers() {
  APP.ritualTimers.forEach((id) => clearTimeout(id));
  APP.ritualTimers = [];
}

function buildSnapshotHTML() {
  const checkedIndices = Array.from(APP.recapChecked).sort((a, b) => a - b);
  const done = checkedIndices.length;
  const total = CONFIG.recapItems.length;
  const previewItems = checkedIndices.slice(0, 4).map((i) => CONFIG.recapItems[i]);
  const listHTML =
    previewItems.length > 0
      ? previewItems.map((t) => `<div class="snapshot-pill">✦ ${t}</div>`).join("")
      : `<div class="snapshot-pill">✦ Một năm 2026 vừa khép lại</div>`;

  return `
    <div class="snapshot-card">
      <div>
        <span class="snapshot-kicker">KHÉP LẠI 2026</span>
        <h3 class="snapshot-title">Năm 2026 tớ đã...</h3>
      </div>
      <div>
        <div class="snapshot-count">${done}/${total}</div>
        <p class="snapshot-sub">kỷ niệm đã được giữ lại</p>
      </div>
      <div class="snapshot-list">${listHTML}</div>
      <span class="snapshot-foot">Tạm biệt 2026 • Sang trang mới</span>
    </div>
  `;
}

function renderWishSlide(idx, animate = true) {
  const total = CONFIG.wishes.length;
  const safeIdx = Math.max(0, Math.min(total - 1, idx));
  APP.wishIdx = safeIdx;
  const item = CONFIG.wishes[safeIdx];

  els.wishStep.textContent = `${pad2(safeIdx + 1)} / ${pad2(total)}`;
  els.wishTag.textContent = personalizeText(item.tag);
  els.wishHeadline.textContent = personalizeText(item.headline);
  els.wishText.textContent = personalizeText(item.text);

  // Progress dots
  els.wishDots.innerHTML = "";
  for (let i = 0; i < total; i++) {
    const dot = document.createElement("span");
    dot.className = "wish-dot";
    if (i < safeIdx) dot.classList.add("is-done");
    else if (i === safeIdx) dot.classList.add("is-active");
    els.wishDots.appendChild(dot);
  }

  const isLast = safeIdx === total - 1;
  els.wishNextBtn.classList.toggle("is-hidden", isLast);
  els.wishFinalActions.classList.toggle("is-hidden", !isLast);

  // Subtle stack depth feedback: fewer back cards as you reach the end
  const remaining = total - 1 - safeIdx;
  const back1 = els.wishDeck?.querySelector(".wish-stack-back--1");
  const back2 = els.wishDeck?.querySelector(".wish-stack-back--2");
  if (back1) back1.style.opacity = remaining >= 1 ? "0.78" : "0";
  if (back2) back2.style.opacity = remaining >= 2 ? "0.48" : "0";

  if (animate) {
    els.wishCard.classList.remove("is-leaving", "is-entering");
    void els.wishCard.offsetWidth;
    els.wishCard.classList.add("is-entering");
  }
}

function advanceWishSlide(targetIdx) {
  if (APP.wishAnimating) return;
  APP.wishAnimating = true;
  audio.playPenTick(true);

  els.wishCard.classList.remove("is-entering");
  void els.wishCard.offsetWidth;
  els.wishCard.classList.add("is-leaving");

  APP.ritualTimers.push(
    setTimeout(() => {
      renderWishSlide(targetIdx, true);
      APP.ritualTimers.push(
        setTimeout(() => {
          APP.wishAnimating = false;
        }, 420)
      );
    }, 260)
  );
}

function closeRitualOverlay() {
  clearRitualTimers();
  APP.wishAnimating = false;
  els.ritualOverlay.classList.add("is-hidden");
  els.tearStage.classList.add("is-hidden");
  els.tearStage.classList.remove("is-ripping");
  els.wishDeck.classList.add("is-hidden");
  els.wishCard.classList.remove("is-leaving", "is-entering");
}

function openWishesOnly() {
  clearRitualTimers();
  els.ritualOverlay.classList.remove("is-hidden");
  els.tearStage.classList.add("is-hidden");
  els.wishDeck.classList.remove("is-hidden");
  renderWishSlide(0, true);
}

function applyErasedState(erased) {
  els.recapSection?.classList.toggle("is-erased", erased);
  els.scrollCue?.classList.toggle("is-erased", erased);
}

function buildClonedRecapCard(scale) {
  const originalCard = els.recapSection?.querySelector(".recap-card");
  if (!originalCard) return null;
  const clone = originalCard.cloneNode(true);
  clone.classList.add("tear-card-clone");
  // Remove duplicate IDs from clone so document IDs stay unique
  clone.removeAttribute("id");
  clone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  clone.style.transform = `scale(${scale.toFixed(3)})`;
  return clone;
}

function startMidnightRitual() {
  clearRitualTimers();

  const stageW = Math.min(620, window.innerWidth * 0.94);
  const scale = stageW / 820;

  els.tearHalfLeft.innerHTML = "";
  els.tearHalfRight.innerHTML = "";

  const leftClone = buildClonedRecapCard(scale);
  const rightClone = buildClonedRecapCard(scale);
  if (leftClone && rightClone) {
    els.tearHalfLeft.appendChild(leftClone);
    els.tearHalfRight.appendChild(rightClone);
  } else {
    const snapHTML = buildSnapshotHTML();
    els.tearHalfLeft.innerHTML = snapHTML;
    els.tearHalfRight.innerHTML = snapHTML;
  }

  els.ritualOverlay.classList.remove("is-hidden");
  els.wishDeck.classList.add("is-hidden");
  els.tearStage.classList.remove("is-ripping");
  els.tearStage.classList.remove("is-hidden");

  // Phase 1: hold lifted card briefly, then rip cleanly down the jagged center seam
  APP.ritualTimers.push(
    setTimeout(() => {
      audio.playPaperRip();
      els.tearStage.classList.add("is-ripping");
      // Only persist the erased state on the real main route AFTER real midnight!
      if (!IS_PREVIEW_ROUTE && APP.mode === "live" && Date.now() >= APP.targetMs) {
        APP.recapTorn = true;
        safeSetStorage(STORAGE_KEY_TORN, true);
      }
      applyErasedState(true);
    }, 1150)
  );

  // Phase 2: fade out torn halves and rise the wishes card deck (user must press Next)
  APP.ritualTimers.push(
    setTimeout(() => {
      els.tearStage.classList.add("is-hidden");
      els.tearStage.classList.remove("is-ripping");
      els.wishDeck.classList.remove("is-hidden");
      renderWishSlide(0, true);
    }, 2200)
  );
}

/* ==========================================================================
   Countdown & Celebration Controller
   ========================================================================== */
function applyPersonalization() {
  const cleanName = (APP.toName || "").trim();
  if (els.navNameText) {
    els.navNameText.textContent = cleanName || "Nhập tên";
  }
  els.editNameBtn?.setAttribute(
    "aria-label",
    cleanName ? `Đổi tên (${cleanName})` : "Nhập tên của bạn"
  );
  els.recapBadge.textContent = cleanName
    ? `${CONFIG.recapBadge} • ${cleanName.toUpperCase()}`
    : CONFIG.recapBadge;

  if (APP.arrived) {
    els.heroEyebrow.textContent = cleanName
      ? `GỬI ${cleanName.toUpperCase()}`
      : "CHÀO NĂM MỚI";
    els.heroMessage.textContent = personalizeText(APP.message);
  } else {
    els.heroEyebrow.textContent = cleanName
      ? `CHÀO ${cleanName.toUpperCase()}`
      : "ĐẾM NGƯỢC SANG NĂM MỚI";
  }

  if (els.recapSurprise) {
    els.recapSurprise.textContent = personalizeText(
      "Tick xong nhớ lưu lại, rồi đợi đến 00:00 sẽ có bất ngờ nhỏ dành cho {name} nhé."
    );
  }

  if (!els.wishDeck.classList.contains("is-hidden")) {
    renderWishSlide(APP.wishIdx, false);
  }
}

function openNameGate(isEdit = false) {
  if (!els.nameGate) return;
  APP.nameGateOpen = true;
  APP.nameGateMode = isEdit ? "edit" : "first";

  if (els.nameGateTitle) {
    els.nameGateTitle.textContent = isEdit ? "Đổi tên hiển thị," : "Trước khi bắt đầu,";
  }
  if (els.nameGateSub) {
    els.nameGateSub.textContent = isEdit
      ? "lời chúc sẽ tự cập nhật theo tên mới"
      : "cho tớ biết tên bạn nha";
  }
  if (els.nameSubmitBtn) {
    els.nameSubmitBtn.textContent = isEdit ? "Lưu tên →" : "Bắt đầu →";
  }
  if (els.nameSkipBtn) {
    els.nameSkipBtn.textContent = isEdit ? "Đóng" : "Bỏ qua";
  }

  els.nameGate.classList.remove("is-closing", "is-hidden");
  if (els.nameInput) {
    els.nameInput.value = APP.toName || "";
    setTimeout(() => {
      try {
        els.nameInput.focus();
        if (isEdit && els.nameInput.value) els.nameInput.select();
      } catch {
        // ignore on mobile
      }
    }, 180);
  }
}

function closeNameGate() {
  if (!els.nameGate) return;
  els.nameGate.classList.add("is-closing");
  setTimeout(() => {
    els.nameGate.classList.add("is-hidden");
    els.nameGate.classList.remove("is-closing");
  }, 320);
}

function finishNameGateAndContinue() {
  APP.nameGateOpen = false;
  closeNameGate();
  audio.unlockFromGesture();
  if (APP.arrived && APP.pendingRitual) {
    APP.pendingRitual = false;
    fireworks.startShow();
    APP.ritualTimers.push(
      setTimeout(() => {
        startMidnightRitual();
      }, 450)
    );
  }
}

function getCurrent2027Date() {
  const nowMs = Date.now();
  if (nowMs >= APP.targetMs) {
    return new Date(nowMs);
  }
  const elapsed = Math.max(0, nowMs - (APP.celebrateStartedAt || nowMs));
  return new Date(APP.targetMs + elapsed);
}

function updateLive2027Clock(animate = true) {
  const d = getCurrent2027Date();
  const secKey = Math.floor(d.getTime() / 1000);
  if (animate && secKey === APP.lastRenderedSec) return;
  APP.lastRenderedSec = secKey;
  els.daysWrap?.classList.add("is-hidden");
  els.colonDays?.classList.add("is-hidden");
  flapHours.setValue(pad2(d.getHours()), animate);
  flapMinutes.setValue(pad2(d.getMinutes()), animate);
  flapSeconds.setValue(pad2(d.getSeconds()), animate);
  const dateText = formatVietnameseDate(d);
  if (els.heroSub && dateText !== APP.lastDateText) {
    APP.lastDateText = dateText;
    els.heroSub.textContent = dateText;
  }
}

function setCelebrateUI(active) {
  document.documentElement.setAttribute("data-celebrate", String(active));
  if (active) {
    els.heroEyebrow.textContent = APP.toName
      ? `GỬI ${APP.toName.toUpperCase()}`
      : "CHÀO NĂM MỚI";
    els.heroTitle.innerHTML = "Happy New Year <em>2027</em>";
    els.heroSub.classList.remove("is-hidden");
    els.heroSub.classList.add("is-live-date");
    els.heroSurprise?.classList.add("is-hidden");
    els.heroMessage.textContent = personalizeText(APP.message);
    els.heroMessage.classList.remove("is-hidden");
    els.celebrateActions.classList.remove("is-hidden");
    els.clockDeck?.classList.add("is-celebrating");
  } else {
    els.heroEyebrow.textContent = APP.toName
      ? `CHÀO ${APP.toName.toUpperCase()}`
      : "ĐẾM NGƯỢC SANG NĂM MỚI";
    els.heroTitle.innerHTML = "Chờ khoảnh khắc <em>2027</em>";
    els.heroSub.classList.remove("is-hidden", "is-live-date");
    APP.lastDateText = "";
    els.heroSurprise?.classList.remove("is-hidden");
    els.heroMessage.classList.add("is-hidden");
    els.celebrateActions.classList.add("is-hidden");
    els.clockDeck?.classList.remove("is-celebrating");
  }
}

function triggerNewYear(instant = false) {
  if (APP.arrived) return;
  APP.arrived = true;
  APP.celebrateStartedAt = Date.now();
  APP.lastRenderedSec = -1;
  if (APP.tickInterval) {
    clearInterval(APP.tickInterval);
    APP.tickInterval = null;
  }

  const alreadyTorn = !IS_PREVIEW_ROUTE && Date.now() >= APP.targetMs && APP.recapTorn;
  setCelebrateUI(true);

  if (instant) {
    // Entering directly after 00:00 (or preview "Xem 00:00 ngay"): show live 2027 time immediately
    updateLive2027Clock(false);
  } else {
    // Live midnight strike from countdown: land cleanly on 00:00:00, then tick into 00:00:01...
    els.daysWrap?.classList.add("is-hidden");
    els.colonDays?.classList.add("is-hidden");
    flapDays.setValue("00", true);
    flapHours.setValue("00", true);
    flapMinutes.setValue("00", true);
    flapSeconds.setValue("00", true);
    const d0 = getCurrent2027Date();
    const dt = formatVietnameseDate(d0);
    APP.lastDateText = dt;
    if (els.heroSub) els.heroSub.textContent = dt;
  }

  APP.tickInterval = setInterval(() => updateLive2027Clock(true), 250);

  fireworks.startShow();
  audio.switchToNewYear();

  if (alreadyTorn) {
    APP.pendingRitual = false;
    applyErasedState(true);
    return;
  }

  // If first-visit Name Gate is currently open, defer the card pull-up & tear ritual
  // until the user finishes entering/skipping their name so they see & hear the full show!
  if (APP.nameGateOpen) {
    APP.pendingRitual = true;
    return;
  }

  APP.ritualTimers.push(
    setTimeout(() => {
      startMidnightRitual();
    }, instant ? 650 : 1200)
  );
}

function updateClock() {
  const target = APP.mode === "preview" ? APP.previewTargetMs : APP.targetMs;
  const remaining = Math.max(0, target - Date.now());

  if (remaining <= 0) {
    if (!APP.arrived) triggerNewYear(false);
    return;
  }

  const totalSec = Math.ceil(remaining / 1000);
  if (totalSec === APP.lastRenderedSec) return;
  APP.lastRenderedSec = totalSec;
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
  APP.pendingRitual = false;
  APP.lastDateText = "";
  APP.lastRenderedSec = -1;
  if (APP.tickInterval) clearInterval(APP.tickInterval);
  closeRitualOverlay();
  fireworks.stopShow();
  setCelebrateUI(false);

  if (nextMode === "preview") {
    APP.previewTargetMs = Date.now() + previewSec * 1000;
    els.heroSub.textContent = `Xem trước ${previewSec} giây cuối`;
    audio.startChristmas();
    updateClock();
    APP.tickInterval = setInterval(updateClock, 200);
  } else {
    els.heroSub.textContent = "00:00 • 01/01/2027";
    if (Date.now() >= APP.targetMs) {
      triggerNewYear(true);
    } else {
      // Before real midnight, always keep the 2026 recap card visible (clear any stale preview flag)
      if (APP.recapTorn) {
        APP.recapTorn = false;
        safeSetStorage(STORAGE_KEY_TORN, false);
      }
      applyErasedState(false);
      audio.startChristmas();
      updateClock();
      APP.tickInterval = setInterval(updateClock, 200);
    }
  }
}

/* ==========================================================================
   Preview Dock Wiring (ONLY runs on /preview/index.html)
   ========================================================================== */
function wirePreviewDock() {
  if (!IS_PREVIEW_ROUTE) return;
  const byId = (id) => document.getElementById(id);

  byId("btnTest5s")?.addEventListener("click", () => {
    audio.unlockFromGesture();
    setMode("preview", 5);
  });

  byId("btnTestNow")?.addEventListener("click", () => {
    audio.unlockFromGesture();
    if (APP.tickInterval) clearInterval(APP.tickInterval);
    APP.arrived = false;
    closeRitualOverlay();
    triggerNewYear(true);
  });

  byId("btnTestXmas")?.addEventListener("click", () => {
    audio.muted = false;
    audio.startChristmas(true);
    showToast("Đang phát nhạc nền Piano");
  });

  byId("btnTestAbba")?.addEventListener("click", () => {
    audio.muted = false;
    audio.switchToNewYear();
    showToast("Đang phát điệp khúc Happy New Year");
  });

  byId("btnTestFirework")?.addEventListener("click", () => {
    audio.unlockFromGesture();
    fireworks.launchFanSalvo(3, 0.22);
  });

  byId("btnTestReset")?.addEventListener("click", () => {
    APP.recapTorn = false;
    APP.toName = "";
    APP.pendingRitual = false;
    APP.nameGateOpen = true;
    safeSetStorage(STORAGE_KEY_TORN, false);
    safeSetStorage(STORAGE_KEY_NAME, "");
    safeSetStorage(STORAGE_KEY_NAME_SKIPPED, false);
    applyErasedState(false);
    applyPersonalization();
    setMode("live");
    openNameGate();
    showToast("Đã reset tên, thẻ & quay về đếm ngược thật");
  });
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
function init() {
  initStars();
  initHeroTilt();
  renderRecapChecklist();
  wirePreviewDock();

  // Resolve persisted visitor name before booting UI
  const savedName = String(safeGetStorage(STORAGE_KEY_NAME, "") || "").trim();
  const wasSkipped = Boolean(safeGetStorage(STORAGE_KEY_NAME_SKIPPED, false));
  let shouldAskName = false;

  if (urlParams.to) {
    APP.toName = urlParams.to;
    safeSetStorage(STORAGE_KEY_NAME, urlParams.to);
    safeSetStorage(STORAGE_KEY_NAME_SKIPPED, false);
  } else if (savedName) {
    APP.toName = savedName;
  } else if (CONFIG.toName) {
    APP.toName = CONFIG.toName;
  } else if (!wasSkipped) {
    shouldAskName = true;
  }

  // Name entry & edit-name handlers (also unlock autoplay music seamlessly!)
  els.editNameBtn?.addEventListener("click", () => {
    audio.playPenTick(true);
    openNameGate(true);
  });

  els.nameForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = (els.nameInput?.value || "").trim().replace(/\s+/g, " ").slice(0, 24);
    if (!entered) {
      els.nameInput?.focus();
      return;
    }
    const wasEdit = APP.nameGateMode === "edit";
    APP.toName = entered;
    safeSetStorage(STORAGE_KEY_NAME, entered);
    safeSetStorage(STORAGE_KEY_NAME_SKIPPED, false);
    applyPersonalization();
    finishNameGateAndContinue();
    if (wasEdit) {
      showToast(`Đã đổi tên thành ${entered}`);
    }
  });

  els.nameSkipBtn?.addEventListener("click", () => {
    if (APP.nameGateMode === "first") {
      safeSetStorage(STORAGE_KEY_NAME_SKIPPED, true);
    }
    finishNameGateAndContinue();
  });

  els.nameGate?.addEventListener("click", (e) => {
    if (e.target === els.nameGate && APP.nameGateMode === "edit") {
      finishNameGateAndContinue();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      APP.nameGateOpen &&
      APP.nameGateMode === "edit"
    ) {
      finishNameGateAndContinue();
    }
  });

  // Persistent gesture unlock listeners: keep listening until playback actually succeeds
  const gestureEvents = ["pointerdown", "touchend", "click", "keydown"];
  const tryUnlock = () => {
    const result = audio.unlockFromGesture();
    if (result && typeof result.then === "function") {
      result.then((started) => {
        if (started) cleanupUnlock();
      });
    }
  };
  const cleanupUnlock = () => {
    gestureEvents.forEach((evt) =>
      window.removeEventListener(evt, tryUnlock, true)
    );
  };
  gestureEvents.forEach((evt) => {
    window.addEventListener(evt, tryUnlock, { passive: true, capture: true });
  });

  // Auto-resume audio whenever the user returns to the tab
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !audio.playing) {
      audio.tryAutoplay();
    }
  });

  els.fireworkBurstBtn?.addEventListener("click", () => {
    audio.unlockFromGesture();
    fireworks.launchFanSalvo(3, 0.22);
  });

  els.replayWishesBtn?.addEventListener("click", () => {
    openWishesOnly();
  });

  els.downloadCardBtn?.addEventListener("click", () => {
    exportGreetingCardPNG();
  });

  // Wishes deck controls (3D fly-off + spring-in transition)
  els.wishNextBtn?.addEventListener("click", () => {
    if (APP.wishIdx < CONFIG.wishes.length - 1) {
      advanceWishSlide(APP.wishIdx + 1);
    }
  });

  els.wishWatchBtn?.addEventListener("click", () => {
    closeRitualOverlay();
    fireworks.launchFanSalvo(4, 0.21);
  });

  els.wishSaveBtn?.addEventListener("click", () => {
    exportGreetingCardPNG();
  });

  els.wishRestartBtn?.addEventListener("click", () => {
    advanceWishSlide(0);
  });

  // Tap empty night sky after 00:00 to launch extra grand fireworks
  document.addEventListener("pointerdown", (e) => {
    if (!APP.arrived) return;
    if (els.ritualOverlay && !els.ritualOverlay.classList.contains("is-hidden")) return;
    if (els.nameGate && !els.nameGate.classList.contains("is-hidden")) return;
    if (e.target.closest("button, a, .recap-card, .preview-dock")) return;
    const nx = e.clientX / Math.max(1, window.innerWidth);
    const ny = Math.max(0.1, Math.min(0.4, e.clientY / Math.max(1, window.innerHeight)));
    fireworks.launchShell(nx, ny, null, 1.25);
  });

  els.saveRecapBtn?.addEventListener("click", () => {
    audio.playPenTick(true);
    safeSetStorage(STORAGE_KEY_RECAP, Array.from(APP.recapChecked));
    showToast("Đã lưu bảng Năm 2026 tớ đã...!");
  });

  els.resetRecapBtn?.addEventListener("click", () => {
    APP.recapChecked.clear();
    safeSetStorage(STORAGE_KEY_RECAP, []);
    renderRecapChecklist();
    showToast("Đã xóa toàn bộ dấu tick");
  });

  // Never hide the 2026 recap card before real midnight (clears stale preview localStorage leak)
  if (Date.now() < APP.targetMs) {
    APP.recapTorn = false;
    safeSetStorage(STORAGE_KEY_TORN, false);
    applyErasedState(false);
  } else if (!IS_PREVIEW_ROUTE && APP.recapTorn) {
    applyErasedState(true);
  }

  // Set nameGateOpen BEFORE setMode so post-00:00 direct entry defers the tear ritual cleanly
  APP.nameGateOpen = shouldAskName;

  // Run setMode BEFORE autoplay so revisiting after 00:00 goes straight to Happy New Year music!
  setMode("live");
  applyPersonalization();

  if (shouldAskName) {
    openNameGate();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
