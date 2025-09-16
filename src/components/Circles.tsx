import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";
import {motion } from "framer-motion";

export const Circle = (props: ComponentPropsWithoutRef<'div'> & {animate?: boolean} ) => {
  const { className, children, animate = false , ...rest } = props;

  return (
    <div
      {...rest}
      className={twMerge(
        "bg-zinc-900 size-[240px] inline-flex items-center justify-center rounded-full relative",
        className
      )}
    >
      {/* Base circle with light fuchsia border */}
      <div className="absolute inset-0 rounded-full border-[6px] border-fuchsia-500/10 pointer-events-none" />

      {/* Top arc overlay with solid fuchsia */}
      <motion.div
        animate={animate &&{
          rotate: 360 , 
        }}
      transition={{
        ease:'linear' , 
        duration: 15, 
        repeat: Infinity, 
      }}
      className={twMerge(
        "absolute inset-0 rounded-full border-[6px] border-transparent  pointer-events-none" ,
        animate && 'border-t-fuchsia-500/30'
        )} />

      {children}
    </div>
  );
};
