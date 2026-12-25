/**
 * Scroll-driven light-to-dark cinematic transition with golden light-beam sweep.
 * Smoothly shifts the chapter backdrop from #F5F5F7 -> #101010 while expanding
 * the prism photograph from a rounded inset frame to fullscreen edge-to-edge.
 */
import { prefersReducedMotion } from './core.js';

const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.max(0, Math.min(1, v));

export function initCinemaTransition() {
  const chapter = document.querySelector('[data-cinema-chapter]');
  const stage = document.querySelector('[data-cinema-stage]');
  const frame = document.querySelector('[data-cinema-frame]');
  const sweep = document.querySelector('[data-cinema-sweep]');
  const overlay = document.querySelector('[data-cinema-overlay]');
  const introLabel = document.querySelector('[data-cinema-intro]');
  if (!chapter || !stage || !frame) return;

  if (prefersReducedMotion) {
    chapter.style.setProperty('--cinema-p', '1');
    chapter.style.backgroundColor = '#101010';
    frame.style.transform = 'none';
    frame.style.borderRadius = '24px';
    if (overlay) overlay.style.opacity = '1';
    if (introLabel) introLabel.style.opacity = '0';
    return;
  }

  let ticking = false;

  const update = () => {
    const rect = stage.getBoundingClientRect();
    const total = Math.max(1, rect.height - window.innerHeight);
    // Progress 0 as stage top arrives near viewport top, 1 when sticky finishes
    const raw = clamp01((-rect.top + window.innerHeight * 0.25) / (total + window.innerHeight * 0.1));
    // Smoothstep easing for cinematic Apple feel
    const p = raw * raw * (3 - 2 * raw);

    chapter.style.setProperty('--cinema-p', p.toFixed(4));

    // Background RGB interpolation: #F5F5F7 (245,245,247) -> #101010 (16,16,16)
    const bgP = clamp01(raw * 1.45);
    const r = Math.round(lerp(245, 16, bgP));
    const g = Math.round(lerp(245, 16, bgP));
    const b = Math.round(lerp(247, 16, bgP));
    chapter.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

    // Frame expands cleanly from inset rounded card -> fullscreen edge-to-edge
    const isDesktop = window.innerWidth > 768;
    const targetScaleX = isDesktop ? lerp(0.76, Math.max(1, window.innerWidth / Math.min(1120, window.innerWidth - 64)), p) : lerp(0.92, 1.06, p);
    const targetScaleY = isDesktop ? lerp(0.72, Math.max(1, (window.innerHeight - 72) / (window.innerHeight * 0.76)), p) : lerp(0.84, 1.06, p);
    const radius = lerp(28, 0, clamp01((raw - 0.15) / 0.7));
    frame.style.transform = `scale(${targetScaleX.toFixed(3)}, ${targetScaleY.toFixed(3)})`;
    frame.style.borderRadius = `${radius.toFixed(1)}px`;

    // Diagonal golden light beam sweeps across prism frame during mid-transition
    if (sweep) {
      const beamX = lerp(-120, 120, clamp01((raw - 0.1) / 0.78));
      sweep.style.transform = `translateX(${beamX.toFixed(1)}%)`;
    }

    // Intro light label fades out cleanly as dark stage takes over
    if (introLabel) {
      const introOp = clamp01(1 - raw * 3.2);
      introLabel.style.opacity = introOp.toFixed(3);
      introLabel.style.transform = `translateY(${(-raw * 28).toFixed(1)}px)`;
    }

    // Overlay caption glides in once prism expands
    if (overlay) {
      const ovOp = clamp01((raw - 0.42) / 0.36);
      overlay.style.opacity = ovOp.toFixed(3);
      overlay.style.transform = `translateY(${lerp(26, 0, ovOp).toFixed(1)}px)`;
    }

    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}
