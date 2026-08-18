// Web Audio API ambient chime and meditation frequency generator
class SoundSanctuary {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private timer: number | null = null;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.ctx = new AudioCtxClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play a soft Tibetan singing bowl tone (528Hz - Love/Miracle frequency & harmonics)
  public playChime(freq = 528, duration = 3.5) {
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      // slight shimmer detune
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 1.503, now);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.18, now + 0.08);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc1.connect(gainNode);
      osc2.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration);
      osc2.stop(now + duration);
    } catch {
      // Audio playback fails gracefully if browser blocks autoplay
    }
  }

  // Gentle cyclical meditation chimes
  public toggleAmbientDrone(onStateChange?: (playing: boolean) => void) {
    this.initCtx();
    if (this.isPlaying) {
      if (this.timer) {
        window.clearInterval(this.timer);
        this.timer = null;
      }
      this.isPlaying = false;
      onStateChange?.(false);
    } else {
      this.isPlaying = true;
      this.playChime(432, 4); // 432Hz grounding frequency
      onStateChange?.(true);

      const notes = [432, 528, 639, 396, 528];
      let idx = 0;
      this.timer = window.setInterval(() => {
        idx = (idx + 1) % notes.length;
        this.playChime(notes[idx], 4.5);
      }, 5500);
    }
    return this.isPlaying;
  }

  public getIsPlaying() {
    return this.isPlaying;
  }
}

export const soundSanctuary = new SoundSanctuary();
