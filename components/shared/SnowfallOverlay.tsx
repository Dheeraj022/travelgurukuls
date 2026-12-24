const FLAKES = [
  { left: "2%", size: 5, delay: "0s", duration: "11s", opacity: 0.7, drift: "22px" },
  { left: "6%", size: 3, delay: "3.2s", duration: "14s", opacity: 0.55, drift: "-18px" },
  { left: "10%", size: 6, delay: "1.4s", duration: "12.5s", opacity: 0.75, drift: "26px" },
  { left: "14%", size: 4, delay: "5.1s", duration: "15s", opacity: 0.6, drift: "-20px" },
  { left: "18%", size: 3, delay: "2.3s", duration: "10.5s", opacity: 0.5, drift: "15px" },
  { left: "22%", size: 7, delay: "0.8s", duration: "13.5s", opacity: 0.8, drift: "-28px" },
  { left: "26%", size: 4, delay: "4.6s", duration: "11.5s", opacity: 0.65, drift: "18px" },
  { left: "30%", size: 5, delay: "6.2s", duration: "16s", opacity: 0.7, drift: "-22px" },
  { left: "34%", size: 3, delay: "1.9s", duration: "12s", opacity: 0.55, drift: "16px" },
  { left: "38%", size: 6, delay: "3.7s", duration: "13s", opacity: 0.75, drift: "-24px" },
  { left: "42%", size: 4, delay: "0.3s", duration: "10.8s", opacity: 0.6, drift: "20px" },
  { left: "46%", size: 5, delay: "5.8s", duration: "14.5s", opacity: 0.7, drift: "-18px" },
  { left: "50%", size: 3, delay: "2.6s", duration: "11.2s", opacity: 0.5, drift: "24px" },
  { left: "54%", size: 7, delay: "4.1s", duration: "15.5s", opacity: 0.78, drift: "-26px" },
  { left: "58%", size: 4, delay: "1.1s", duration: "12.2s", opacity: 0.6, drift: "16px" },
  { left: "62%", size: 5, delay: "6.7s", duration: "13.8s", opacity: 0.72, drift: "-20px" },
  { left: "66%", size: 3, delay: "3.4s", duration: "10.6s", opacity: 0.55, drift: "22px" },
  { left: "70%", size: 6, delay: "0.5s", duration: "14.2s", opacity: 0.75, drift: "-24px" },
  { left: "74%", size: 4, delay: "4.9s", duration: "12.8s", opacity: 0.6, drift: "18px" },
  { left: "78%", size: 5, delay: "2.1s", duration: "11.8s", opacity: 0.68, drift: "-16px" },
  { left: "82%", size: 3, delay: "5.4s", duration: "15.2s", opacity: 0.5, drift: "20px" },
  { left: "86%", size: 6, delay: "1.6s", duration: "13.2s", opacity: 0.76, drift: "-22px" },
  { left: "90%", size: 4, delay: "3.9s", duration: "11.4s", opacity: 0.62, drift: "24px" },
  { left: "94%", size: 5, delay: "0.9s", duration: "14.8s", opacity: 0.7, drift: "-18px" },
  { left: "97%", size: 3, delay: "4.4s", duration: "12.6s", opacity: 0.55, drift: "15px" },
  { left: "8%", size: 4, delay: "7.1s", duration: "13.4s", opacity: 0.6, drift: "20px" },
  { left: "28%", size: 5, delay: "7.8s", duration: "12.4s", opacity: 0.65, drift: "-24px" },
  { left: "48%", size: 4, delay: "6.4s", duration: "15.6s", opacity: 0.62, drift: "18px" },
  { left: "68%", size: 5, delay: "7.5s", duration: "11.6s", opacity: 0.68, drift: "-20px" },
  { left: "88%", size: 4, delay: "6.9s", duration: "14.4s", opacity: 0.6, drift: "22px" },
];

export function SnowfallOverlay() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none overflow-hidden"
    >
      {FLAKES.map((flake, idx) => (
        <span
          key={idx}
          className="site-snowflake"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            ["--snow-drift" as string]: flake.drift,
          }}
        />
      ))}
    </div>
  );
}
