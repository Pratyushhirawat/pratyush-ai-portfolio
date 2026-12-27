import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = ref.current;
      if (!el || e.pointerType !== "mouse") return;
      el.style.opacity = "1";
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* top right wala fixed glow */}
      <div className="absolute -top-72 -right-72 h-225 w-225 rounded-full bg-[radial-gradient(closest-side,rgba(43,85,196,0.28),transparent)]" />
      {/* cursor ke saath chalne wala halka glow */}
      <div
        ref={ref}
        className="absolute top-0 left-0 opacity-0 transition-[transform,opacity] duration-300 ease-out"
      >
        <div className="h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(43,85,196,0.10),transparent)]" />
      </div>
    </div>
  );
}