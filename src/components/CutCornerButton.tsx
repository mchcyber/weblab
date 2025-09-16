import type { ComponentPropsWithRef } from "react";
import { twMerge } from "tailwind-merge";

export const CutCornerButton = (props: ComponentPropsWithRef <'button'>) =>{
    const {className , children} = props ; 
    return       <button 
                className={twMerge("bg-fuchsia-500/20 px-4 py-2 font-extrabold uppercase font-heading text-sm tracking-wide relative ",
                className)}>
                    <div className="absolute inset-0 outline outline-2 -outline-offset-2 outline-fuchsia-500 [mask-image:linear-gradient(225deg,transparent,transparent_10px,black_10px)]"></div>
                    <img className=" pointer-events-none absolute top-0 right-0 text-fuchsia-500" src="/public/assets/images/cut-corner.svg"></img>
                    <span className="leading-6 z-10">{children} </span> 
                    </button>
}