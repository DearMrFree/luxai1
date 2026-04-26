"use client";
import { useEffect, useRef, useState } from "react";

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  duration = 2000,
}: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <div ref={ref} className="font-serif text-5xl lg:text-6xl text-[var(--foreground)]">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </div>
  );
}

const stats = [
  {
    end: 2500,
    suffix: "+",
    label: "Satisfied Clients",
    description: "Homeowners and businesses served",
  },
  {
    end: 98,
    suffix: "%",
    label: "Client Retention",
    description: "Clients who return year after year",
  },
  {
    end: 15,
    prefix: "$",
    suffix: "M+",
    label: "Property Value Handled",
    description: "In belongings safely moved",
  },
  {
    end: 24,
    suffix: "hr",
    label: "Response Time",
    description: "Average quote delivery",
  },
];

export function StatsSection() {
  return (
    <section className="py-24 bg-[var(--card)] border-y border-[var(--border)]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
            The Numbers
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl mt-4 text-[var(--foreground)]">
            A Track Record of Excellence
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center space-y-2">
              <AnimatedCounter
                end={stat.end}
                suffix={stat.suffix}
                prefix={stat.prefix}
              />
              <p className="text-sm font-medium text-[var(--foreground)] tracking-wide uppercase">
                {stat.label}
              </p>
              <p className="text-xs text-[var(--muted-foreground)]">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
