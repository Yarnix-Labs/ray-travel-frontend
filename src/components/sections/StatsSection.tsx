import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

interface StatItem {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
}

const Counter = ({ value, suffix, prefix = "" }: { value: number; suffix: string; prefix?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 2,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, value, count]);

  return (
    <div ref={ref} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-1 sm:mb-2 md:mb-3">
      <motion.span>{prefix}</motion.span>
      <motion.span>{rounded}</motion.span>
      <motion.span>{suffix}</motion.span>
    </div>
  );
};

export const StatsSection = () => {
  const stats: StatItem[] = [
    { label: "HAPPY CUSTOMERS", value: 499, suffix: "+", prefix: "" },
    { label: "DESTINATIONS", value: 149, suffix: "+", prefix: "" },
    { label: "TOURS COMPLETED", value: 19, suffix: "K+", prefix: "" },
    { label: "SATISFACTION RATE", value: 97, suffix: "%", prefix: "" }
  ];

  return (
    <section className="py-10 sm:py-12 md:py-16 bg-[#3db4c6]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 text-center text-white">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="py-5 sm:py-6 px-4 rounded-xl sm:rounded-xl md:rounded-none md:py-0 md:px-0 bg-white/10 md:bg-transparent min-h-[88px] sm:min-h-[100px] md:min-h-0 flex flex-col items-center justify-center"
            >
              <Counter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              <div className="text-xs sm:text-sm md:text-base font-medium tracking-wide leading-tight">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
