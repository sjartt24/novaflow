import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

export function AnimatedNumber({ value, duration = 2, suffix = "", prefix = "" }: AnimatedNumberProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const totalFrames = Math.round(duration * 60);
      let currentFrame = 0;

      const easeOutExpo = (t: number): number => {
        return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      };

      const timer = setInterval(() => {
        currentFrame++;
        const progress = easeOutExpo(currentFrame / totalFrames);
        start = end * progress;
        
        if (currentFrame === totalFrames) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(start);
        }
      }, 1000 / 60);

      return () => clearInterval(timer);
    }

    return undefined;
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-mono font-bold tracking-tight">
      {prefix}
      {Math.round(count).toLocaleString()}
      {suffix}
    </span>
  );
}
