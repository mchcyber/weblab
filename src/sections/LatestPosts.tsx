import { translator, localizedPath, type Locale } from "../i18n";
import type { CollectionEntry } from "astro:content";
import { Card } from "../components/Card";
import { Tag } from "../components/tag";
import { getPostColorFromCategory } from "../utils/postUtils";
import { CutCornerButton } from "../components/CutCornerButton";
import { twMerge } from "tailwind-merge";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

export const LatestPosts = (props: { latestPosts: CollectionEntry<"blog">[]; lang?: Locale }) => {
  const { latestPosts, lang = "en" } = props;
  const t = translator(lang);

  const targetRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "start center"],
  });

  const marginTop = useTransform(scrollYProgress, [0, 1], [0, 64]);

  return (
    <section className="py-60">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl">{t("From Your First Idea to Launch")}</h2>
          <p className="text-xl lg:text-2xl text-zinc-400 mt-8">{t("A clear process keeps your project moving. We agree on the goals, deliverables, timeline, and cost, then work with you through design, development, and launch.")}</p>
        </div>

        <div className="mt-16 md:mt-28 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column (mobile + some desktop) */}
          <div className="flex flex-col gap-8">
            {latestPosts.map(({ data: { title, description, category } }, postIndex) => {
              const color = getPostColorFromCategory(category);

              return (
                <Card
                  key={postIndex}
                  buttonText="Read More"
                  color={color}
                  className={twMerge((postIndex === 1 || postIndex === 3) && "md:hidden")}
                >
                  <Tag color={color}>{t(category)}</Tag>
                  <h3 className="font-heading font-black text-3xl mt-3">{t(title)}</h3>
                  <p className="text-lg text-zinc-400 mt-6">{t(description)}</p>
                </Card>
              );
            })}
          </div>

         
          <motion.div
            className="hidden md:flex flex-col gap-8 mt-16"
            style={{ marginTop }}
            ref={targetRef}
          >
            {latestPosts.map(({ data: { title, description, category } }, postIndex) => {
              const color = getPostColorFromCategory(category);

              return (
                <Card
                  key={postIndex}
                  buttonText="Read More"
                  color={color}
                  className={twMerge((postIndex === 0 || postIndex === 2) && "md:hidden")}
                >
                  <Tag color={color}>{t(category)}</Tag>
                  <h3 className="font-heading font-black text-3xl mt-3">{t(title)}</h3>
                  <p className="text-lg text-zinc-400 mt-6">{t(description)}</p>
                </Card>
              );
            })}
          </motion.div>
        </div>

        <div className="flex justify-center mt-48 md:mt-32">
          <a href={localizedPath(lang, "/contact")}>
          <CutCornerButton>{t("Reach out today")}</CutCornerButton>
          </a>
        </div>
      </div>
    </section>
  );
};
