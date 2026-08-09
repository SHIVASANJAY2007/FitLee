import confetti from 'canvas-confetti';

const BRAND_COLORS = ['#F97316', '#FB923C', '#22C55E', '#FBBF24', '#F8FAFC'];

/**
 * Brand-colored confetti burst. Used for celebrations like earning
 * NFT rewards or completing a purchase. Zero-dependency on UI framework —
 * canvas-confetti renders its own overlay canvas.
 */
export function fireConfetti(options?: confetti.Options) {
  confetti({
    zIndex: 9999,
    colors: BRAND_COLORS,
    particleCount: 90,
    spread: 75,
    startVelocity: 32,
    scalar: 0.9,
    ticks: 220,
    ...options,
  });
}

/**
 * Celebration for the NFT reward popup — bursts from the center-bottom.
 */
export function fireRewardConfetti() {
  fireConfetti({
    particleCount: 140,
    spread: 100,
    origin: { x: 0.5, y: 0.6 },
  });
  // Short delayed second wave for a fuller feel
  setTimeout(() => {
    fireConfetti({
      particleCount: 60,
      spread: 60,
      startVelocity: 24,
      origin: { x: 0.5, y: 0.55 },
    });
  }, 250);
}
