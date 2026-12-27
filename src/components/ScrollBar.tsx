import { useEffect, useRef, useState, type PointerEvent } from "react";

const HEIGHT = 110; // bar ki height (px)

export default function ScrollBar() {
  const bar = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; scroll: number } | null>(null);
  const [visible, setVisible] = useState(false);

  // page kitna scroll ho sakta hai, aur bar kitna chal sakta hai
  const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
  const room = () => window.innerHeight - HEIGHT;

  useEffect(() => {
    const update = () => {
      const max = maxScroll();
      setVisible(max > 0);
      const progress = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `translateY(${progress * room()}px)`;
    };
    const observer = new ResizeObserver(update); // page badalne par
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const start = (e: PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { y: e.clientY, scroll: window.scrollY };
  };

  const move = (e: PointerEvent) => {
    if (!drag.current) return;
    const moved = ((e.clientY - drag.current.y) / room()) * maxScroll();
    window.scrollTo({ top: drag.current.scroll + moved, behavior: "instant" });
  };

  const stop = () => {
    drag.current = null;
  };

  return (
    <div
      ref={bar}
      aria-hidden
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={stop}
      onPointerCancel={stop}
      style={{ height: HEIGHT }}
      className={`fixed top-0 right-0 z-90 w-1.5 touch-none rounded-full bg-blue-700 active:bg-blue-400 dark:bg-blue-400 dark:active:bg-blue-300 ${
        visible ? "" : "hidden"
      }`}
    />
  );
}
