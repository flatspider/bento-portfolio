import { useRef, useState, useEffect, type ReactNode } from "react";
import { generateSquirclePath } from "./squircle";

interface SquircleCardProps {
  children: ReactNode;
  className?: string;
  radius?: number;
  smoothing?: number;
}

export default function SquircleCard({
  children,
  className = "",
  radius = 24,
  smoothing = 0.6,
}: SquircleCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [path, setPath] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width > 0 && height > 0) {
        setPath(generateSquirclePath(width, height, radius, smoothing));
      }
    };

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [radius, smoothing]);

  return (
    <div className={`squircle-wrapper ${className}`}>
      <div
        ref={ref}
        className="squircle-card"
        style={
          path
            ? { clipPath: `path('${path}')` }
            : { borderRadius: `${radius}px` }
        }
      >
        {children}
      </div>
    </div>
  );
}
