// Zero-dependency Web Audio API sound effects & birthday melody (SBA + Minecraft SFX)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock() {
    this.ensureContext();
  }

  isEnabled() {
    return this.enabled;
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
    if (this.enabled) this.ensureContext();
  }

  playTone(freq, duration, type = "triangle", volume = 0.13, delay = 0) {
    const audio = this.ensureContext();
    if (!audio) return;

    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);

    osc.start(now);
    osc.stop(now + duration + 0.025);
  }

  tap() {
    this.playTone(620, 0.06, "sine", 0.08, 0);
  }

  coin() {
    this.playTone(987.77, 0.075, "square", 0.08, 0);
    this.playTone(1318.51, 0.17, "square", 0.08, 0.065);
  }

  honey() {
    this.playTone(587.33, 0.08, "triangle", 0.13, 0);
    this.playTone(880, 0.09, "triangle", 0.13, 0.07);
    this.playTone(1174.66, 0.18, "triangle", 0.13, 0.14);
  }

  jump() {
    const audio = this.ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.14);
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  doubleJump() {
    const audio = this.ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.14);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  stomp() {
    this.playTone(210, 0.07, "sawtooth", 0.12, 0);
    this.playTone(135, 0.12, "sawtooth", 0.12, 0.05);
  }

  pound() {
    this.playTone(145, 0.09, "square", 0.14, 0);
    this.playTone(90, 0.16, "triangle", 0.16, 0.05);
  }

  hurt() {
    this.playTone(260, 0.1, "sawtooth", 0.11, 0);
    this.playTone(160, 0.18, "sawtooth", 0.11, 0.09);
  }

  // Minecraft-style SFX
  mineTap() {
    this.playTone(190, 0.05, "square", 0.1, 0);
    this.playTone(130, 0.05, "triangle", 0.1, 0.025);
  }

  blockBreak() {
    this.playTone(170, 0.07, "square", 0.12, 0);
    this.playTone(110, 0.09, "sawtooth", 0.11, 0.04);
    this.playTone(720, 0.08, "sine", 0.08, 0.07);
  }

  xpOrb() {
    this.playTone(1046.5, 0.07, "sine", 0.1, 0);
    this.playTone(1396.9, 0.11, "sine", 0.1, 0.055);
  }

  creeperHiss() {
    this.playTone(440, 0.09, "sawtooth", 0.07, 0);
    this.playTone(580, 0.12, "sawtooth", 0.07, 0.06);
  }

  explode() {
    this.playTone(110, 0.16, "sawtooth", 0.16, 0);
    this.playTone(70, 0.24, "square", 0.15, 0.06);
  }

  craftSuccess() {
    this.playTone(523.25, 0.08, "square", 0.09, 0);
    this.playTone(659.25, 0.08, "square", 0.09, 0.07);
    this.playTone(1046.5, 0.18, "square", 0.1, 0.14);
  }

  // Ben 10 Omnitrix SFX
  omniDial() {
    this.playTone(520, 0.05, "sine", 0.1, 0);
    this.playTone(780, 0.07, "triangle", 0.1, 0.04);
  }

  omniTransform() {
    this.playTone(330, 0.08, "sawtooth", 0.1, 0);
    this.playTone(523.25, 0.1, "triangle", 0.12, 0.06);
    this.playTone(880, 0.18, "sine", 0.13, 0.12);
    this.playTone(1174.66, 0.22, "sine", 0.1, 0.2);
  }

  omniBlast() {
    const audio = this.ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.16);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  candleBlow() {
    this.playTone(520, 0.08, "sine", 0.1, 0);
    this.playTone(760, 0.12, "sine", 0.09, 0.05);
  }

  rescue() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => this.playTone(n, 0.16, "triangle", 0.15, idx * 0.08));
  }

  fanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
    const times = [0, 0.1, 0.2, 0.32, 0.48, 0.6];
    const durs = [0.1, 0.1, 0.12, 0.16, 0.1, 0.4];
    notes.forEach((n, idx) => this.playTone(n, durs[idx], "triangle", 0.16, times[idx]));
  }

  happyBirthday() {
    const melody = [
      [261.63, 0.25], [261.63, 0.15], [293.66, 0.35], [261.63, 0.35], [349.23, 0.35], [329.63, 0.58],
      [261.63, 0.25], [261.63, 0.15], [293.66, 0.35], [261.63, 0.35], [392.0, 0.35], [349.23, 0.58],
      [261.63, 0.25], [261.63, 0.15], [523.25, 0.35], [440.0, 0.35], [349.23, 0.35], [329.63, 0.35], [293.66, 0.55],
      [466.16, 0.25], [466.16, 0.15], [440.0, 0.35], [349.23, 0.35], [392.0, 0.35], [349.23, 0.7]
    ];
    let offset = 0.05;
    melody.forEach(([freq, dur]) => {
      this.playTone(freq, dur * 0.9, "triangle", 0.16, offset);
      offset += dur + 0.04;
    });
  }
}

export const soundFx = new SoundEngine();
