import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import "./UI/HotelsFunnel.css";

// An interactive walkthrough of the Hotels booking funnel: the phone plays
// through real screens of the SDK, visitors can jump to any step, and the
// apps that run the SDK light up in turn.

const HOST_APPS = ["Flights", "Trains", "ConfirmTkt", "AbhiBus"];
const STEP_MS = 2800;

const STEPS = [
  { label: "Home", image: "/work/hotels/01-home.webp" },
  { label: "Search results", image: "/work/hotels/02-search-results.webp" },
  { label: "Map view", image: "/work/hotels/03-map.webp" },
  { label: "Hotel detail", image: "/work/hotels/04-hotel-detail.webp" },
  { label: "Room selection", image: "/work/hotels/05-room-selection.webp" },
  { label: "Booking review", image: "/work/hotels/06-booking-review.webp" },
  { label: "Confirmation", image: "/work/hotels/07-confirmation.webp" },
];

const HotelsFunnel = () => {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const playing = !paused && onScreen && !reducedMotion;

  // Only animate while the card is on screen
  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => setStep((current) => (current + 1) % STEPS.length),
      STEP_MS,
    );
    return () => window.clearTimeout(timer);
  }, [playing, step]);

  return (
    <div
      ref={rootRef}
      className={`funnel${playing ? " funnel--playing" : ""}`}
      style={{ "--step-ms": `${STEP_MS}ms` } as CSSProperties}
      // Pause while a mouse is over it or a keyboard user is in it
      onPointerEnter={(event) => event.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setPaused(false)}
      onFocus={(event) => event.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="phone phone--flat">
        <div className="phone-screen fs-screen">
          <span className="phone-island" aria-hidden="true" />
          {STEPS.map((item, i) => (
            <img
              key={item.image}
              src={item.image}
              alt={i === step ? `Hotels SDK screen: ${item.label}` : ""}
              aria-hidden={i === step ? undefined : true}
              className={i === step ? "fs-shot fs-shot--on" : "fs-shot"}
              width={460}
              height={1000}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </div>

      <div className="funnel-side">
        <p className="funnel-label">The booking funnel I built</p>
        <ol className="funnel-steps">
          {STEPS.map((item, i) => (
            <li key={item.label}>
              <button
                type="button"
                aria-label={`Step ${i + 1}: ${item.label}`}
                className={`funnel-step${i === step ? " funnel-step--on" : ""}${i < step ? " funnel-step--done" : ""}`}
                aria-current={i === step ? "step" : undefined}
                onClick={() => setStep(i)}
              >
                <span className="funnel-step-num">{i + 1}</span>
                <span className="funnel-step-text">{item.label}</span>
                {i === step && <span className="funnel-step-timer" key={step} />}
              </button>
            </li>
          ))}
        </ol>
        <p className="funnel-current" aria-hidden="true">
          {step + 1} / {STEPS.length} · {STEPS[step].label}
        </p>
        <p className="funnel-label">Live in</p>
        <div className="funnel-apps">
          {HOST_APPS.map((app, i) => (
            <span
              key={app}
              className={`funnel-app${i === step % HOST_APPS.length ? " funnel-app--on" : ""}`}
            >
              {app}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HotelsFunnel;
