"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { IconType } from "react-icons";
import {
  HiBolt,
  HiGlobeAlt,
  HiHomeModern,
  HiShieldCheck,
  HiSparkles,
  HiWrenchScrewdriver,
} from "react-icons/hi2";

interface Stat {
  value?: number;
  label: string;
  icon: IconType;
  prefix?: string;
  suffix?: string;
  displayValue?: string;
  subline: string;
  accent: string;
}

const stats: Stat[] = [
  {
    value: 2,
    suffix: "GWh+",
    label: "Annual Production Capacity",
    subline: "Automated output for global-scale delivery",
    icon: HiBolt,
    accent: "from-[#f8a14b] to-[#f18336]",
  },
  {
    displayValue: "One-Stop",
    label: "Custom Solution Service",
    subline: "Battery, inverter, enclosure, and OEM support",
    icon: HiWrenchScrewdriver,
    accent: "from-[#79b9ff] to-[#4d8fe8]",
  },
  {
    value: 30,
    suffix: "+",
    label: "Countries Exported To",
    subline: "Established delivery experience across key markets",
    icon: HiGlobeAlt,
    accent: "from-[#4fcf9f] to-[#1aa772]",
  },
  {
    value: 150,
    suffix: "+",
    label: "Professional Team Members",
    subline: "Engineering, production, QC, and sales specialists",
    icon: HiSparkles,
    accent: "from-[#8b8cff] to-[#5e62e8]",
  },
  {
    value: 50000,
    suffix: "+",
    label: "Units Installed Worldwide",
    subline: "Residential and commercial storage deployments",
    icon: HiHomeModern,
    accent: "from-[#ffa49c] to-[#ef6a5b]",
  },
  {
    value: 100,
    suffix: "%",
    label: "Quality Inspection Rate",
    subline: "Every battery pack passes full inspection before shipment",
    icon: HiShieldCheck,
    accent: "from-[#58d2c2] to-[#22b5a3]",
  },
];

function AnimatedValue({
  value,
  prefix = "",
  suffix = "",
  inView,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  inView: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) {
      return;
    }

    let frameId = 0;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(value * eased));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [inView, value]);

  const formattedValue = useMemo(() => {
    if (value >= 1000) {
      return displayValue.toLocaleString("en-US");
    }

    return `${displayValue}`;
  }, [displayValue, value]);

  return (
    <span>
      {prefix}
      {formattedValue}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-20% 0px" });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[linear-gradient(180deg,#f7fbff_0%,#eef5fb_100%)] py-16 md:py-20"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f18336]/40 to-transparent" />
      <div className="absolute left-1/2 top-10 h-56 w-56 -translate-x-1/2 rounded-full bg-[#f18336]/10 blur-3xl" />
      <div className="absolute right-8 top-16 hidden h-32 w-32 rounded-full border border-white/60 md:block" />
      <div className="absolute left-6 top-24 hidden h-24 w-24 rounded-full border border-[#f18336]/20 md:block" />

      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-[#f18336]/20 bg-white/80 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.24em] text-[#f18336] shadow-sm">
            YIMU In Numbers
          </span>
          <h2 className="mt-5 font-heading text-[28px] font-bold text-[#141617] md:text-[38px]">
            Performance metrics with a stronger sense of motion
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-7 text-[#46494a] md:text-[16px]">
            A live-style stats wall that introduces YIMU with animated counters,
            staggered reveal, and richer visual rhythm on both desktop and mobile.
          </p>
        </motion.div>

        <div className="relative mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-white/70 bg-white/75 p-6 shadow-[0_16px_50px_rgba(20,22,23,0.07)] backdrop-blur"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#f18336] to-transparent opacity-80" />
                <motion.div
                  animate={isInView ? { x: ["-15%", "115%"] } : {}}
                  transition={{ duration: 2.8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="absolute top-0 h-full w-24 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[13px] font-medium uppercase tracking-[0.18em] text-[#8b95a1]">
                      Core Metric
                    </div>
                    <div className="mt-4 font-heading text-[32px] font-bold leading-none text-[#141617] md:text-[38px]">
                      {stat.displayValue ? (
                        stat.displayValue
                      ) : (
                        <AnimatedValue
                          value={stat.value || 0}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                          inView={isInView}
                        />
                      )}
                    </div>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.accent} text-white shadow-lg shadow-[#141617]/10`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="text-[16px] font-semibold text-[#1c2936]">
                    {stat.label}
                  </h3>
                  <p className="mt-2 max-w-[28rem] text-[14px] leading-6 text-[#5d6976]">
                    {stat.subline}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#ebf1f6]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: "100%" } : {}}
                      transition={{ duration: 1.1, delay: index * 0.08 + 0.2 }}
                      className={`h-full rounded-full bg-gradient-to-r ${stat.accent}`}
                    />
                  </div>
                  <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#96a0ab]">
                    Live
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
