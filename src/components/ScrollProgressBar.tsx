import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

type JQueryCollection = {
  on: (events: string, handler: () => void) => JQueryCollection;
  off: (events: string, handler: () => void) => JQueryCollection;
};

type JQueryStatic = (target: Window | Document | Element) => JQueryCollection;

declare global {
  interface Window {
    jQuery?: JQueryStatic;
  }
}

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const barEl = barRef.current;
    if (!barEl) return;

    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const scrollable = Math.max(0, docHeight - winHeight);
      const percent =
        scrollable > 0
          ? Math.min(100, Math.max(0, (scrollTop / scrollable) * 100))
          : 0;

      barEl.style.width = `${percent.toFixed(2)}%`;
      barEl.setAttribute('aria-valuenow', String(Math.round(percent)));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    const $ = window.jQuery;
    if (typeof $ === 'function') {
      $(window).on('scroll.caseStudyProgress resize.caseStudyProgress load.caseStudyProgress', scheduleUpdate);
    } else {
      window.addEventListener('scroll', scheduleUpdate, { passive: true });
      window.addEventListener('resize', scheduleUpdate, { passive: true });
      window.addEventListener('load', scheduleUpdate);
    }

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver === 'function') {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(document.documentElement);
    }

    updateProgress();

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (typeof $ === 'function') {
        $(window).off('scroll.caseStudyProgress resize.caseStudyProgress load.caseStudyProgress', scheduleUpdate);
      } else {
        window.removeEventListener('scroll', scheduleUpdate);
        window.removeEventListener('resize', scheduleUpdate);
        window.removeEventListener('load', scheduleUpdate);
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [pathname]);

  return (
    <div className="scroll-progress">
      <div
        ref={barRef}
        id="scroll-progress-bar"
        className="scroll-progress-bar"
        role="progressbar"
        aria-label="Case study reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
      />
    </div>
  );
}
