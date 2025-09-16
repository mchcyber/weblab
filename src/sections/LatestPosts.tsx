import type { CollectionEntry } from "astro:content";
import { Card } from "../components/Card";
import { Tag } from "../components/tag";
import { getPostColorFromCategory } from "../utils/postUtils";
import { CutCornerButton } from "../components/CutCornerButton";
import { twMerge } from "tailwind-merge";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

export const LatestPosts = (props: { latestPosts: CollectionEntry<"blog">[] }) => {
  const { latestPosts } = props;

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
          <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl">
            Elevating brands through digital expertise
          </h2>
          <p className="text-xl lg:text-2xl text-zinc-400 mt-8">
            Discover how our team crafts custom websites designed to deliver real results. Whether you’re a growing
            startup or an established brand, we build tailored sites that combine creativity, strategy, and performance
            — giving your business a strong digital edge.
          </p>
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
                  <Tag color={color}>{category}</Tag>
                  <h3 className="font-heading font-black text-3xl mt-3">{title}</h3>
                  <p className="text-lg text-zinc-400 mt-6">{description}</p>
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
                  <Tag color={color}>{category}</Tag>
                  <h3 className="font-heading font-black text-3xl mt-3">{title}</h3>
                  <p className="text-lg text-zinc-400 mt-6">{description}</p>
                </Card>
              );
            })}
          </motion.div>
        </div>

        <div className="flex justify-center mt-48 md:mt-32">
          <a href="/contact">
          <CutCornerButton>Reach out today</CutCornerButton>
          </a>
        </div>
      </div>
    </section>
  );
};
