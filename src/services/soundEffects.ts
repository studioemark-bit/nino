// Web Audio API Studio Chimes and Audio Effects for Caly & Magic Generation
class StudioAudioEngine {
  private ctx: AudioContext | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  // Play high-tech soft harmonic chime
  playChime(type: 'wake' | 'magic' | 'success' | 'close' | 'tap' = 'wake') {
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const masterGain = ctx.createGain();
      masterGain.connect(ctx.destination);

      if (type === 'wake') {
        // High-tech AI wake ping (dual harmonic tone)
        masterGain.gain.setValueAtTime(0.08, now);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

        const osc1 = ctx.createOscillator();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(587.33, now); // D5
        osc1.frequency.exponentialRampToValueAtTime(880, now + 0.15); // A5

        const osc2 = ctx.createOscillator();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(880, now);
        osc2.frequency.exponentialRampToValueAtTime(1174.66, now + 0.25); // D6

        osc1.connect(masterGain);
        osc2.connect(masterGain);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.45);
        osc2.stop(now + 0.45);
      } else if (type === 'magic') {
        // Ethereal magic generation sparkle chord
        masterGain.gain.setValueAtTime(0.1, now);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);

        const freqs = [523.25, 659.25, 783.99, 1046.5]; // C Major 7th
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.06);
          osc.connect(masterGain);
          osc.start(now + idx * 0.06);
          osc.stop(now + 0.8);
        });
      } else if (type === 'success') {
        // Crisp success tone
        masterGain.gain.setValueAtTime(0.09, now);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(880, now + 0.12);
        osc.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.5);
      } else if (type === 'tap') {
        // Subtle micro-click
        masterGain.gain.setValueAtTime(0.04, now);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1200, now);
        osc.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.08);
      }
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }
}

export const studioAudio = new StudioAudioEngine();

// Highest clarity voice selector for Caly
export function selectBestClearVoice(
  voices: SpeechSynthesisVoice[],
  preferredVoice?: string
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  // If user selected a specific voice
  if (preferredVoice) {
    const directMatch = voices.find(
      (v) => v.name.toLowerCase() === preferredVoice.toLowerCase()
    );
    if (directMatch) return directMatch;
  }

  // Scoring heuristic to pick top natural neural voice
  const scored = voices
    .filter((v) => v.lang.startsWith('en'))
    .map((v) => {
      let score = 0;
      const name = v.name.toLowerCase();

      // Top tier natural / neural voices
      if (name.includes('natural')) score += 100;
      if (name.includes('online')) score += 90;
      if (name.includes('neural')) score += 90;
      if (name.includes('google')) score += 80;
      if (name.includes('samantha')) score += 75;
      if (name.includes('jenny')) score += 75;
      if (name.includes('aria')) score += 75;
      if (name.includes('ava')) score += 70;
      if (name.includes('siri')) score += 70;
      if (name.includes('karen') || name.includes('victoria')) score += 65;
      if (v.lang === 'en-US') score += 20;
      if (v.lang === 'en-GB') score += 15;

      // Penalize legacy robotic voices
      if (name.includes('espeak') || name.includes('whisper') || name.includes('robotic')) {
        score -= 50;
      }

      return { voice: v, score };
    });

  scored.sort((a, b) => b.score - a.score);

  return scored.length > 0 ? scored[0].voice : voices[0];
}
