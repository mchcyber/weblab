import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";
import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export const Hexagon = (props: ComponentPropsWithoutRef<'svg'> & { size?: number ; reverse?:boolean ; duration?:number  }) => {
  const { className, size = 1100 , reverse = false , duration = 30 } = props;
  const pathRef = useRef<SVGPathElement>(null);
  const [totalPathLength, setTotalPathLength] = useState<number>();

  useLayoutEffect(() => {
    if (!pathRef.current) return;
    const length = pathRef.current.getTotalLength();
    setTotalPathLength(length);
  }, []);

  return (
    <div className="inline-flex relative">
      <svg
        viewBox="0 0 120 104"
        xmlns="http://www.w3.org/2000/svg"
        className={twMerge(
          "absolute text-fuchsia-500/10 -rotate-6 left-1/2 top-1/2",
          className
        )}
        style={{ transform: "translate(-50%, -50%) rotate(30deg)" }}
        fill="none"
        stroke="currentColor"
        strokeWidth={0.5}
        height={size}
        width={size}
      >
        <path
          d="
            M30,2
            A4,4 0 0 1 34,0
            L86,0
            A4,4 0 0 1 90,2
            L116,50
            A4,4 0 0 1 116,54
            L90,102
            A4,4 0 0 1 86,104
            L34,104
            A4,4 0 0 1 30,102
            L4,54
            A4,4 0 0 1 4,50
            Z
          "
          ref={pathRef}
        />
      </svg>

      {totalPathLength && (
        <motion.svg
          viewBox="0 0 120 104"
          xmlns="http://www.w3.org/2000/svg"
          className={twMerge(
            "absolute text-fuchsia-500/10 -rotate-6 left-1/2 top-1/2",
            className
          )}
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: reverse ? totalPathLength:  -totalPathLength }}
          transition={{
            repeat: Infinity,
            duration,
            ease: "linear",
          }}
          style={{
            transform: "translate(-50%, -50%) rotate(30deg)",
            strokeDasharray: totalPathLength,
            height: size,
            width: size,
          }}
          fill="none"
          stroke="currentColor"
          strokeWidth={0.5}
        >
          <path
            d="
              M30,2
              A4,4 0 0 1 34,0
              L86,0
              A4,4 0 0 1 90,2
              L116,50
              A4,4 0 0 1 116,54
              L90,102
              A4,4 0 0 1 86,104
              L34,104
              A4,4 0 0 1 30,102
              L4,54
              A4,4 0 0 1 4,50
              Z
            "
          />
        </motion.svg>
      )}
    </div>
  );
};
