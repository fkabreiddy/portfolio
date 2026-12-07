import { memo } from "react";

const RINGS = 20;
const SIZE = 700;

/**
 * Decorative background. Animated with pure CSS (transform only), so it runs
 * on the compositor thread and doesn't need a JS animation library.
 */
export const OrbitBackground = memo(function OrbitBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -top-[400px] flex justify-center overflow-hidden max-md:fixed"
    >
      <div
        className="relative flex items-center justify-center rounded-full bg-gradient-to-t from-neutral-950/20 to-red-950/20"
        style={{ width: SIZE, height: SIZE }}
      >
        {Array.from({ length: RINGS }, (_, i) => (
          <div
            key={i}
            className="orbit-ring absolute rounded-full border border-neutral-900"
            style={{
              height: SIZE - i * 40,
              width: SIZE - i * 20,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
});
