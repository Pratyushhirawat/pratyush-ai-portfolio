import { useEffect } from "react";
import { motion } from "framer-motion";
import { personal } from "../data/resume";

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1800);
    return () => clearTimeout(timer);
    // sirf pehli baar chalana hai
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-paper dark:bg-ink">
      <div className="navy-glow absolute inset-0" />
      <div className="relative flex flex-col items-center gap-7 px-5 text-center">
        <img src="/favicon.png" alt="" className="h-24 w-24" />
        <p className="font-display text-3xl font-bold text-indigo">
          {personal.name}
        </p>
        <div className="h-0.5 w-64 overflow-hidden rounded-full bg-indigo/15">
          <motion.div
            className="h-full origin-left bg-linear-to-r from-blue-800 to-blue-400"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.7, ease: "easeInOut" }}
          />
        </div>
        <p className="text-sm text-slate-500 tracking-widest">Initializing platform…</p>
      </div>
    </div>
  );
}
