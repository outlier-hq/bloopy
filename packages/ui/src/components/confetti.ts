"use client";

export interface ConfettiOptions {
  /** Where the burst starts, as fractions of the viewport. The default is the center. */
  origin?: { x: number; y: number };
  /** Starts the burst from the center of this element instead. */
  from?: Element | null;
  /** How many pieces. */
  count?: number;
  /** The spread of the burst in degrees. */
  spread?: number;
  /** CSS colors. The default is the candy palette from the Bloopy tokens. */
  colors?: string[];
}

interface Piece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  spin: number;
  width: number;
  height: number;
  color: string;
  round: boolean;
  wobble: number;
}

const candy = [
  "--grape",
  "--bubblegum",
  "--tangerine",
  "--lemon",
  "--mint",
  "--sky",
];

const readColors = () => {
  const style = getComputedStyle(document.documentElement);

  const colors = candy.flatMap((name) => {
    const value = style.getPropertyValue(name).trim();

    return value === "" ? [] : [value];
  });

  return colors.length > 0
    ? colors
    : ["#8b5cf6", "#f472b6", "#fb923c", "#facc15", "#34d399"];
};

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Bursts candy confetti over the page. It draws on a temporary canvas that ignores the pointer
 * and removes itself when the pieces fall away. It does nothing when the person prefers reduced
 * motion.
 */
export const confetti = ({
  origin = { x: 0.5, y: 0.5 },
  from,
  count = 90,
  spread = 70,
  colors,
}: ConfettiOptions = {}) => {
  if (typeof window === "undefined" || prefersReducedMotion()) {
    return;
  }

  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  if (context === null) {
    return;
  }

  const ratio = window.devicePixelRatio || 1;
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    height: `${height}px`,
    inset: "0",
    pointerEvents: "none",
    position: "fixed",
    width: `${width}px`,
    zIndex: "100",
  });
  document.body.append(canvas);
  context.scale(ratio, ratio);

  let startX = origin.x * width;
  let startY = origin.y * height;

  if (from) {
    const rect = from.getBoundingClientRect();
    startX = rect.left + rect.width / 2;
    startY = rect.top + rect.height / 2;
  }

  const palette = colors ?? readColors();

  const pieces: Piece[] = Array.from({ length: count }, (_, index) => {
    const angle = ((-90 + (Math.random() - 0.5) * spread) * Math.PI) / 180;
    const speed = 9 + Math.random() * 9;

    return {
      color: palette[index % palette.length] ?? "#8b5cf6",
      height: 6 + Math.random() * 6,
      round: Math.random() < 0.3,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.3,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      wobble: Math.random() * Math.PI * 2,
      width: 8 + Math.random() * 6,
      x: startX,
      y: startY,
    };
  });

  const start = performance.now();
  const duration = 2600;

  const frame = (now: number) => {
    const elapsed = now - start;
    context.clearRect(0, 0, width, height);
    context.globalAlpha = Math.max(
      0,
      1 - Math.max(0, elapsed - duration + 600) / 600
    );

    for (const piece of pieces) {
      piece.vx *= 0.985;
      piece.vy = piece.vy * 0.985 + 0.32;
      piece.wobble += 0.12;
      piece.x += piece.vx + Math.sin(piece.wobble) * 0.6;
      piece.y += piece.vy;
      piece.rotation += piece.spin;

      context.save();
      context.translate(piece.x, piece.y);
      context.rotate(piece.rotation);
      context.fillStyle = piece.color;
      context.beginPath();

      if (piece.round) {
        context.arc(0, 0, piece.width / 2, 0, Math.PI * 2);
      } else {
        // Flip the height with the wobble, so each piece seems to turn in the air.
        context.roundRect(
          -piece.width / 2,
          -piece.height / 2,
          piece.width,
          Math.max(1, Math.abs(piece.height * Math.cos(piece.wobble))),
          3
        );
      }

      context.fill();
      context.restore();
    }

    if (elapsed < duration) {
      requestAnimationFrame(frame);
    } else {
      canvas.remove();
    }
  };

  requestAnimationFrame(frame);
};
