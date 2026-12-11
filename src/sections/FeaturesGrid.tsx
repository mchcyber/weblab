import { translator, localizedPath, type Locale } from "../i18n";
import { CutCornerButton } from "../components/CutCornerButton";
import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const listItems = [
  "Ecommerce Stores & Payment Setup",
  "Business Websites",
  "Campaign Landing Pages",
  "Booking & Enquiry Integrations",
  "Website Redesigns",
];

export const FeaturesGrid = ({ lang = "en" }: { lang?: Locale }) => {
  const t = translator(lang);
  // Refs for scroll targets
  const torusWrapperRef = useRef(null);
  const firstHemisphereRef = useRef(null);
  const coneRef = useRef(null);
  const secondHemisphereRef = useRef(null);

  // Scroll animations for torusWrapperRef
  const { scrollYProgress: torusScrollY } = useScroll({
    target: torusWrapperRef,
    offset: ["start end", "end start"],
  });
  const torusY = useTransform(torusScrollY, [0, 1], [100, -100]);
  const torusRotate = useTransform(torusScrollY, [0, 1], [30, -30]);

  // Scroll animations for firstHemisphereRef
  const { scrollYProgress: firstHemisphereScrollY } = useScroll({
    target: firstHemisphereRef,
    offset: ["start end", "end start"],
  });
  const firstHemisphereTranslateY = useTransform(firstHemisphereScrollY, [0, 1], [50, -50]);
  const firstHemisphereRotate = useTransform(firstHemisphereScrollY, [0, 1], [-20, -50]);

  // Scroll animations for coneRef
  const { scrollYProgress: coneScrollY } = useScroll({
    target: coneRef,
    offset: ["start end", "end start"],
  });
  const coneTranslateY = useTransform(coneScrollY, [0, 1], [100, -10]);
  const coneRotate = useTransform(coneScrollY, [0, 1], [12, 45]);

  // Scroll animations for secondHemisphereRef
  const { scrollYProgress: secondHemisphereScrollY } = useScroll({
    target: secondHemisphereRef,
    offset: ["start end", "end start"],
  });
  const secondHemisphereTranslateY = useTransform(secondHemisphereScrollY, [0, 1], [50, -50]);
  const secondHemisphereRotate = useTransform(secondHemisphereScrollY, [0, 1], [-20, 10]);

  return (
    <section className="py-24 overflow-x-clip">
      <div className="container">
        <div className="flex flex-col gap-56 md:gap-48 lg:gap-80">
          {/* Top Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Text Column */}
            <div className="col-span-2">
              <h2 className="font-heading font-black text-4xl md:text-5xl">{t("Websites That Work for Your Business.")}</h2>
              <p className="text-xl lg:text-2xl text-zinc-400 mt-8">{t("Give customers a clear picture of your business and an easy way to take the next step. We design business websites, ecommerce stores, and landing pages, with mobile-friendly layouts and the features your project needs.")}</p>

              <ul className="flex flex-col gap-8 mt-12">
                {listItems.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="inline-flex flex-shrink-0 justify-center items-center size-8 outline outline-4 -outline-offset-4 outline-fuchsia-500/10 rounded-full">
                      <div className="size-1.5 bg-fuchsia-500 rounded-full"></div>
                    </div>
                    <span className="text-xl font-bold">{t(item)}</span>
                  </li>
                ))}
              </ul>

              <div className="flex gap-8 mt-12">
                <a href={localizedPath(lang, "/contact")}>
                  <CutCornerButton>{t("Contact us")}</CutCornerButton>
                </a>
              </div>
            </div>

            {/* Animated Torus Image */}
            <div className="hidden md:block" style={{ height: "384px" /* 96 * 4px */, position: "relative" }}>
              <div
                ref={torusWrapperRef}
                className="relative inline-flex z-0"
                style={{ width: "384px", height: "384px", overflow: "visible" }}
              >
                <motion.img
                  src="/assets/images/torus-knot.png"
                  alt="Torus Knot"
                  className="size-96 max-w-none rotate-12"
                  style={{
                    y: torusY,
                    rotate: torusRotate,
                  }}
                />
                <motion.img
                  ref={firstHemisphereRef}
                  src="/assets/images/hemisphere.png"
                  alt="Hemisphere"
                  className="absolute size-96 top-3/4 -z-10 scale-x-[-1]"
                  style={{
                    y: firstHemisphereTranslateY,
                    rotate: firstHemisphereRotate,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left-side Images */}
            <div className="relative hidden md:block" style={{ height: "384px" }}>
              <div className="absolute right-0 z-0" style={{ width: "384px", height: "384px" }}>
                <motion.img
                  src="/assets/images/cone.png"
                  alt="Cone 3D Shape"
                  className="size-96 max-w-none"
                  ref={coneRef}
                  style={{
                    y: coneTranslateY,
                    rotate: coneRotate,
                  }}
                />
                <motion.img
                  src="/assets/images/hemisphere.png"
                  alt="Hemisphere 3D shape"
                  className="absolute top-3/4 -z-10 right-0"
                  ref={secondHemisphereRef}
                  style={{
                    y: secondHemisphereTranslateY,
                    rotate: secondHemisphereRotate,
                  }}
                />
              </div>
            </div>

            {/* Right Text Column */}
            <div className="col-span-2">
              <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl">{t("Put Your Business in Front of the Right People")}</h2>

              <div className="flex flex-col text-xl text-zinc-400 mt-6 gap-6">
                <p>{t("Bring your brand and advertising together around a clear offer. We create consistent brand identities and focused digital campaigns, with creative, tracking, and reporting aligned to your goals. Campaign scope and advertising spend are agreed before work begins.")}</p>

                <div className="flex gap-8 mt-12 text-white">
                  <a href={localizedPath(lang, "/contact")}>
                    <CutCornerButton>{t("Contact us")}</CutCornerButton>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
