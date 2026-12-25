"use client";

import {
  createContext,
  use,
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
} from "react";
import type { ReactNode } from "react";

/** The sounds and vibrations that Bloopy components can play. */
export type FeedbackCue =
  | "press"
  | "toggle-on"
  | "toggle-off"
  | "tick"
  | "pop"
  | "success"
  | "error"
  | "reward"
  | "level-up";

export interface Feedback {
  /** Plays the sound and the vibration for a cue, when each one is turned on. */
  play: (cue: FeedbackCue) => void;
  sound: boolean;
  haptics: boolean;
}

const silent: Feedback = {
  haptics: false,
  play: () => {
    // Components are silent without a FeedbackProvider.
  },
  sound: false,
};

const FeedbackContext = createContext<Feedback>(silent);

/* Vibration patterns in milliseconds. Short, so they feel like taps and not like alarms. */
const vibrations: Record<FeedbackCue, number | number[]> = {
  error: [24, 50, 24],
  "level-up": [14, 40, 14, 40, 36],
  pop: 10,
  press: 8,
  reward: [10, 30, 16],
  success: [12, 40, 18],
  tick: 4,
  "toggle-off": 8,
  "toggle-on": 12,
};

interface Tone {
  type?: OscillatorType;
  /** Start and end pitch in hertz. The pitch glides from one to the other. */
  from: number;
  to?: number;
  /** Seconds after the cue starts. */
  at?: number;
  /** Length in seconds. */
  length: number;
  gain?: number;
}

/* Every sound is synthesized, so Bloopy ships no audio files. */
const tones: Record<FeedbackCue, Tone[]> = {
  error: [
    { from: 260, gain: 0.35, length: 0.12, to: 220, type: "triangle" },
    {
      at: 0.13,
      from: 200,
      gain: 0.35,
      length: 0.18,
      to: 150,
      type: "triangle",
    },
  ],
  "level-up": [
    { from: 523, length: 0.12, type: "triangle" },
    { at: 0.09, from: 659, length: 0.12, type: "triangle" },
    { at: 0.18, from: 784, length: 0.12, type: "triangle" },
    { at: 0.27, from: 1047, length: 0.35, type: "triangle" },
    { at: 0.3, from: 2093, gain: 0.12, length: 0.3, to: 2637 },
  ],
  pop: [{ from: 380, gain: 0.5, length: 0.1, to: 1100 }],
  press: [
    { from: 240, gain: 0.55, length: 0.09, to: 520 },
    { from: 140, gain: 0.25, length: 0.06, to: 90, type: "triangle" },
  ],
  reward: [
    { from: 988, length: 0.09, type: "triangle" },
    { at: 0.08, from: 1319, length: 0.28, type: "triangle" },
  ],
  success: [
    { from: 523, length: 0.12, type: "triangle" },
    { at: 0.08, from: 659, length: 0.12, type: "triangle" },
    { at: 0.16, from: 784, length: 0.26, type: "triangle" },
  ],
  tick: [{ from: 1500, gain: 0.12, length: 0.025, type: "triangle" }],
  "toggle-off": [
    { from: 660, gain: 0.35, length: 0.07, to: 600 },
    { at: 0.06, from: 440, gain: 0.35, length: 0.09, to: 400 },
  ],
  "toggle-on": [
    { from: 440, gain: 0.35, length: 0.07, to: 480 },
    { at: 0.06, from: 660, gain: 0.35, length: 0.09, to: 720 },
  ],
};

let audio: AudioContext | undefined;

/* The browser allows audio only after a user gesture. Cues play from press handlers, so this is the first gesture. */
const getAudio = () => {
  if (typeof window !== "undefined" && window.AudioContext !== undefined) {
    audio ??= new window.AudioContext();

    if (audio.state === "suspended") {
      void audio.resume();
    }
  }

  return audio;
};

const playTones = (cue: FeedbackCue, volume: number) => {
  const context = getAudio();

  if (!context) {
    return;
  }

  const now = context.currentTime;

  for (const tone of tones[cue]) {
    const start = now + (tone.at ?? 0);
    const end = start + tone.length;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = tone.type ?? "sine";
    oscillator.frequency.setValueAtTime(tone.from, start);

    if (tone.to !== undefined) {
      oscillator.frequency.exponentialRampToValueAtTime(tone.to, end);
    }

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(
      (tone.gain ?? 0.3) * volume,
      start + 0.005
    );
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(end + 0.02);
  }
};

const vibrate = (cue: FeedbackCue) => {
  // Safari on iOS has no Vibration API. There the cue is silent, which is the safe fallback.
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(vibrations[cue]);
  }
};

export interface FeedbackProviderProps {
  /** Plays synthesized sounds. Off by default. */
  sound?: boolean;
  /** Vibrates on devices that support it. Off by default. */
  haptics?: boolean;
  /** Sound volume from 0 to 1. */
  volume?: number;
  children?: ReactNode;
}

/**
 * Turns on sound and haptics for the Bloopy components inside it. Both are off by default, and
 * components are silent without this provider. Let people turn them on in your settings.
 */
export const FeedbackProvider = ({
  sound = false,
  haptics = false,
  volume = 0.6,
  children,
}: FeedbackProviderProps) => {
  const settings = useRef({ haptics, sound, volume });

  // A layout effect runs before the effects that play a cue, so they hear the new settings.
  useLayoutEffect(() => {
    settings.current = { haptics, sound, volume };
  }, [haptics, sound, volume]);

  // `play` stays the same function when a setting changes. An effect that plays a cue depends on
  // it, and would play the cue again.
  const play = useCallback((cue: FeedbackCue) => {
    const { current } = settings;

    if (current.sound) {
      playTones(cue, Math.min(1, Math.max(0, current.volume)));
    }

    if (current.haptics) {
      vibrate(cue);
    }
  }, []);

  const value = useMemo<Feedback>(
    () => ({ haptics, play, sound }),
    [haptics, play, sound]
  );

  return <FeedbackContext value={value}>{children}</FeedbackContext>;
};

/** Returns the feedback settings and `play`, which plays a cue. */
export const useFeedback = () => use(FeedbackContext);
