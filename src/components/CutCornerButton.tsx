import type { ComponentPropsWithRef } from "react";
import { twMerge } from "tailwind-merge";

export const CutCornerButton = (props: ComponentPropsWithRef<'button'>) => {
  const { className, children, ...rest } = props;

  return (
    <button
      {...rest}
      className={twMerge(
        "bg-fuchsia-500/20 px-4 py-2 font-extrabold uppercase font-heading text-sm tracking-wide relative",
        className
      )}
    >
      <div
        className="absolute inset-0 outline outline-2 -outline-offset-2 outline-fuchsia-500 
        [mask-image:linear-gradient(225deg,transparent,transparent_10px,black_10px)]"
      ></div>

      {/* Correct path — MUST NOT include /public */}
      <img
        src="/assets/images/cut-corner.svg"
        alt="cut corner decoration"
        className="pointer-events-none absolute top-0 right-0 z-10"
      />

      <span className="leading-6 z-20 relative">{children}</span>
    </button>
  );
};
