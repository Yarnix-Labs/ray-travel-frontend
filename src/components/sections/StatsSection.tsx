import { motion } from "framer-motion";

interface StatItem {
  label: string;
  count: string;
  sub: string;
}

interface StatsSectionProps {
  title: string;
  description: string;
  stats: StatItem[];
  className?: string;
}

export const StatsSection = ({
  title = "Our Statistics",
  description = "We take pride in our service and these numbers prove our commitment to excellence.",
  stats = [
    { label: "Happy Travelers", count: "10K+", sub: "Satisfied clients" },
    { label: "Total Tours", count: "250+", sub: "Unique packages" },
    { label: "Local Guides", count: "50+", sub: "Expert knowledge" },
    { label: "Destinations", count: "15+", sub: "Places to stay" }
  ],
  className = ""
}: StatsSectionProps) => {
  return (
    <section className={`py-24 bg-muted/30 ${className}`}>
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8">{title}</h2>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            {description}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="p-6 rounded-2xl bg-background shadow-lg text-center">
                <div className="text-3xl font-bold text-primary mb-1">{stat.count}</div>
                <div className="text-sm font-semibold mb-1">{stat.label}</div>
                <div className="text-xs text-muted-foreground">{stat.sub}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
