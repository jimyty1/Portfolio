import { useCallback, useEffect, useRef } from 'react';
import '../css/eye.css';

function EyeButton({ fillColor, onCycleFillColor, className = '' }) {
  const pupilContainerRef = useRef(null);
  const eyeRef = useRef(null);

  const blink = useCallback(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const eye = eyeRef.current;
    if (!eye || typeof eye.animate !== 'function') return;

    eye.getAnimations?.().forEach((animation) => animation.cancel());
    eye.animate(
      [
        { transform: 'scaleY(1)' },
        { transform: 'scaleY(0.12)', offset: 0.42 },
        { transform: 'scaleY(1)' },
      ],
      { duration: 280 + Math.random() * 100, easing: 'ease-in-out' }
    );
  }, []);

  useEffect(() => {
    function followPointer(event) {
      const pupilContainer = pupilContainerRef.current;
      if (!pupilContainer) return;

      const bounds = pupilContainer.getBoundingClientRect();
      const eyeX = bounds.left + bounds.width / 2;
      const eyeY = bounds.top + bounds.height / 2;
      const angle = Math.atan2(event.clientX - eyeX, event.clientY - eyeY) * (-180 / Math.PI) + 180;
      pupilContainer.style.transform = `rotate(${angle}deg)`;
    }

    window.addEventListener('pointermove', followPointer);
    return () => window.removeEventListener('pointermove', followPointer);
  }, []);

  useEffect(() => {
    let blinkTimer;
    let secondBlinkTimer;
    const eye = eyeRef.current;

    function scheduleBlink() {
      blinkTimer = window.setTimeout(() => {
        blink();
        if (Math.random() < 0.18) {
          secondBlinkTimer = window.setTimeout(blink, 400 + Math.random() * 140);
        }
        scheduleBlink();
      }, 3200 + Math.random() * 5500);
    }

    scheduleBlink();
    return () => {
      window.clearTimeout(blinkTimer);
      window.clearTimeout(secondBlinkTimer);
      eye?.getAnimations?.().forEach((animation) => animation.cancel());
    };
  }, [blink]);

  function handleClick() {
    blink();
    onCycleFillColor();
  }

  return (
    <button
      className={`eye-position ${className}`.trim()}
      type="button"
      aria-label={`Change grid fill color. Current color ${fillColor}`}
      title="Click to change grid fill color"
      onClick={handleClick}
    >
      <div className="eye-outline" style={{ backgroundColor: fillColor }}>
        <div className="eye" ref={eyeRef}>
          <div className="pupil-container" ref={pupilContainerRef}>
            <div className="pupil" />
          </div>
        </div>
      </div>
    </button>
  );
}

export default EyeButton;
