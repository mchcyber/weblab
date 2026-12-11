import { translator, localizedPath, type Locale } from "../i18n";
import { CutCornerButton } from "../components/CutCornerButton";
import { Hexagon } from "../components/Hexagon";
import { Circle } from "../components/Circles";
import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import { motion } from "framer-motion";

export const CallToAction = ({ lang = "en" }: { lang?: Locale }) => {
  const t = translator(lang);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [45, -45]);

  return (
    <section className="py-60 overflow-hidden relative" ref={sectionRef}>
      <div className="container">
        {/* Shapes, forced behind */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 0 }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Hexagon size={700} />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Hexagon size={1100} reverse duration={50} />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Circle className="absolute left-10 -top-[400px]" animate>
              <motion.img
                src="/assets/images/cuboid.png"
                alt="decorative cuboid"
                className="w-[140px] h-[140px] object-contain"
                style={{ rotate }}
              />
            </Circle>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Circle className="absolute -left-[600px] -top-[70px]" animate>
              <motion.img
                src="/assets/images/cylinder.png"
                alt="decorative cylinder"
                className="w-[140px] h-[140px] object-contain"
                style={{ rotate }}
              />
            </Circle>
          </div>
        </div>

        {/* Text & CTA, centered and above */}
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl mt-20">{t("Let’s Build Your")}<span className="block">{t("Next Step")}</span>
          </h2>
          <p className="text-xl lg:text-2xl text-zinc-400 mt-8">{t("Tell us about your business and what you want to create or improve. We’ll help you choose the right services and define a clear project.")}</p>
          <div className="flex justify-center mt-12"> 
            <a href={localizedPath(lang, "/contact")}>
            <CutCornerButton>{t("Start your project")}</CutCornerButton>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
