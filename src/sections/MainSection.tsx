import { useRef } from "react";
import { Circle } from "../components/Circles";
import  {CutCornerButton} from "../components/CutCornerButton"
import { Hexagon } from "../components/Hexagon";
import { motion , useScroll, useTransform} from "framer-motion";

export const MainSection = () => {
      const icosahedronRef = useRef(null);
      const cubeRef = useRef(null); 
      const torusRef = useRef(null); 
      const cuboidRef = useRef(null); 

      const {scrollYProgress: cuboidScrollYProgress} = useScroll({
        target: cuboidRef, 
        offset: [ "start end" , "end start"],
      })

      const {scrollYProgress: torusScrollYProgress} = useScroll({
        target: torusRef, 
        offset: [ "start end" , "end start"],
      }); 

      const {scrollYProgress: cubeScrollYProgress} = useScroll ({
        target: cubeRef, 
        offset: ["start end" , 'end start']
      })

      const {scrollYProgress} =  useScroll({
        target: icosahedronRef, 
        offset: ['start end' , 'end start']
      }); 
      

      const icosahedronRotate = useTransform(scrollYProgress , [0,1] , [30,-45]); 
      const cubeRotate = useTransform(cubeScrollYProgress, [0 , 1 ] , [100 , -45 ])
      const torusRotate = useTransform(torusScrollYProgress , [0, 1] , [20 , -20 ] )
      const cuboidRotate = useTransform(cuboidScrollYProgress , [0 , 1] , [20 , -20])

      return <section className="py-24 md:py-52 overflow-x-clip">
        <div className="container">
         <p className="uppercase font-extrabold text-center text-zinc-500">We fuel brand growth online</p>       
         <h1 className="font-heading font-black text-5xl text-center mt-f md:text-6xl lg:text-7xl max-w-3xl mx-auto ">Elevating brands through digital expertise.</h1>
         <p className="text-center text-xl md:text-2xl mt-6 text-zinc-400 max-w-xl mx-auto">
           Weblab is a web design and digital marketing agency dedicated to helping brands grow online. We craft effective brand strategies, custom websites, and tailored marketing solutions that drive engagement and conversions. By collaborating closely with our clients, we ensure every project aligns with their brand identity and business goals. Our team combines creative, technical, and marketing expertise to deliver results that last
        </p>
        <div className="flex justify-center mt-10 relative z-10">
          <a href="/contact">
        <CutCornerButton className="cursor-pointer" >Get in touch</CutCornerButton>
        </a>
        </div>
        <div className="flex justify-center mt-24 ">
        <div className="inline-flex  z-0 relative ">
            <div 
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <Hexagon  className="size-[1100px] " size={1100}/>
            </div>
            <div 
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
           <Hexagon size={1800} className="size-[1800px]" reverse duration={60}  />            </div>
            <div 
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
             <Circle className="    absolute left-[300px] -top-[800px]" animate>
            <motion.img style={{rotate: cubeRotate}} className="size-[140px]" src="/assets/images/cube.png" alt="cube image" ref={cubeRef}/>
            </Circle>
            </div>          
            <div 
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <Circle className="absolute left-[270px] top-[210px]" animate >
              <motion.img className="size-[140px]" 
              src="/assets/images/cuboid.png"
              alt="Cuboid 3D image"
              ref={cuboidRef} 
              style={{
                rotate: cuboidRotate
              }}
               />
               </Circle>
            </div>
            <div 
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <Circle className="absolute -left-[600px] -top-[80px] ">
              <motion.img className="size-[140px]" 
                src="/assets/images/torus.png"
                alt="Torus 3D image"
                style={{
                  rotate: torusRotate , 
                }}
                ref={torusRef}
               />
               </Circle>
            </div>
            <motion.div className="inline-flex" style={{
              rotate: icosahedronRotate
            }} ref={icosahedronRef}>
        <img 
        src="/assets/images/icosahedron.png" 
        alt=""
        className="absolute w-[calc(100%+100px)] 
        max-w-none -z-10 top-1/2 left-1/2 
        -translate-x-1/2 -translate-y-1/2
        saturate-[10%] brightness-[4%]
        hue-rotate-[240deg]
        "
         />
         <img
        src="/assets/images/icosahedron.png" 
        alt=""
        className="sizew-[500px]"
         />
         </motion.div>
        </div>  
        </div>
        <div className="flex justify-center flex-col items-center mt-40 md:mt-80 gap-4">
          <div className="h-10 w-5 outline outline-[6px] outline-fuchsia-500/10
          inline-flex justify-center pt-2 rounded-full">
            <motion.div 
            animate={{
             translateY: 12 , 
             opacity:0.2 ,
            }}
            transition={{
              duration : 2 , 
              ease: "linear" , 
              repeat: Infinity,
              repeatType: "loop"
            }}
            className="h-3 w-1 bg-fuchsia-500 rounded-full"></motion.div>
             </div>
            <p className="uppercase text-zinc-500 font-extrabold tracking-wider">Scroll to learn more </p>
          </div>
        </div>
    </section>;

}