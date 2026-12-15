import { act, fireEvent, render, screen } from '@testing-library/react';
import EyeButton from './EyeButton';

test('blinks on click and after a varied pause, then clears its timer', () => {
  jest.useFakeTimers();
  const random = jest.spyOn(Math, 'random').mockReturnValue(0.5);
  const originalAnimate = HTMLElement.prototype.animate;
  const originalGetAnimations = HTMLElement.prototype.getAnimations;
  const animate = jest.fn();
  HTMLElement.prototype.animate = animate;
  HTMLElement.prototype.getAnimations = jest.fn().mockReturnValue([]);

  try {
    const onCycleFillColor = jest.fn();
    const { unmount } = render(
      <EyeButton fillColor="#7f7f7f" onCycleFillColor={onCycleFillColor} />
    );

    fireEvent.click(screen.getByRole('button', { name: /change grid fill color/i }));
    expect(onCycleFillColor).toHaveBeenCalledTimes(1);
    expect(animate).toHaveBeenCalledTimes(1);

    act(() => jest.advanceTimersByTime(5950));
    expect(animate).toHaveBeenCalledTimes(2);

    unmount();
    act(() => jest.advanceTimersByTime(10000));
    expect(animate).toHaveBeenCalledTimes(2);
  } finally {
    random.mockRestore();
    if (originalAnimate) HTMLElement.prototype.animate = originalAnimate;
    else delete HTMLElement.prototype.animate;
    if (originalGetAnimations) HTMLElement.prototype.getAnimations = originalGetAnimations;
    else delete HTMLElement.prototype.getAnimations;
    jest.useRealTimers();
  }
});
