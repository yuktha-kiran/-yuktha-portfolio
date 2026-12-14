import { useEffect, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

export function ContextualCursor() {
  const reducedMotion = useReducedMotion();
  const [label, setLabel] = useState<string | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: -100, y: -100 });
  const [isFinePointer, setIsFinePointer] = useState<boolean>(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(pointer: fine)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(pointer: fine)");
    const onChange = () => setIsFinePointer(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!isFinePointer || reducedMotion) return;

    const handleMove = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor-label]"
      ) as HTMLElement | null;
      setLabel(target?.dataset.cursorLabel ?? null);
    };

    const clearLabel = () => setLabel(null);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("hashchange", clearLabel);
    window.addEventListener("pointerdown", clearLabel);
    document.addEventListener("mouseleave", clearLabel);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("hashchange", clearLabel);
      window.removeEventListener("pointerdown", clearLabel);
      document.removeEventListener("mouseleave", clearLabel);
    };
  }, [isFinePointer, reducedMotion]);

  if (!isFinePointer || reducedMotion || !label) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        transform: `translate3d(${pos.x + 14}px, ${pos.y + 14}px, 0)`,
        pointerEvents: "none",
        zIndex: 120,
        padding: "5px 10px",
        borderRadius: "999px",
        background: "#0D47A1",
        color: "#F8FBFE",
        border: "1px solid rgba(144, 202, 249, 0.45)",
        fontFamily: "var(--font-mono)",
        fontSize: "0.69rem",
        letterSpacing: "0.04em",
        boxShadow: "0 6px 18px rgba(22, 22, 20, 0.16)",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
}
