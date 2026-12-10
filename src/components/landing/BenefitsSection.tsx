
"use client";

import {
  Building2,
  Clock3,
  Database,
  ShieldCheck,
  TrendingUp,
  Users,
  Award,
  Check,
  type LucideIcon,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import SectionHeader from "@/components/ui/SectionHeader";

const benefits: {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Building2,
    title: "Centralized management",
    description:
      "Manage your school's daily activities from one organized platform.",
  },
  {
    icon: Clock3,
    title: "Less repetitive work",
    description:
      "Simplify routine administration and reduce scattered paperwork.",
  },
  {
    icon: Database,
    title: "Organized records",
    description:
      "Keep student, teacher, academic and financial records accessible.",
  },
  {
    icon: ShieldCheck,
    title: "Role-based access",
    description:
      "Separate administrator responsibilities with SUPER_ADMIN and ADMIN roles.",
  },
  {
    icon: Users,
    title: "Clear staff information",
    description:
      "Maintain teacher, official and staff information in a consistent workflow.",
  },
  {
    icon: TrendingUp,
    title: "Better visibility",
    description:
      "Review attendance, examinations, fee collection and expenses with clarity.",
  },
];

const promises = [
  "One centralized platform",
  "Clear administrator roles",
  "Organized school records",
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const promiseVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function BenefitsSection() {
  const shouldReduceMotion = useReducedMotion();

  const cardAnimation = shouldReduceMotion
    ? {
        hidden: { opacity: 1, y: 0, scale: 1 },
        visible: { opacity: 1, y: 0, scale: 1 },
      }
    : cardVariants;

  return (
    <section
      id="benefits"
      className="section-shell relative isolate overflow-hidden bg-[#0b1323] px-6 py-20 sm:px-10 sm:py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, 35, 0],
                  y: [0, -25, 0],
                  scale: [1, 1.15, 1],
                }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-400/[0.07] blur-[100px]"
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, -30, 0],
                  y: [0, 30, 0],
                }
          }
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/[0.08] blur-[110px]"
        />

        <div className="absolute inset-0 bg-[radial-gradient(rgba(148,163,184,0.10)_1px,transparent_1px)] [background-size:32px_32px] opacity-30" />
      </div>

      <div className="section-container relative">
        {/* Section heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={
            shouldReduceMotion
              ? undefined
              : { opacity: 1, y: 0 }
          }
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
        >
          <SectionHeader
            eyebrow="Benefits"
            icon={Award}
            title={
              <>
                Make everyday administration{" "}
                <span className="gradient-text">
                  feel simpler
                </span>
              </>
            }
            description="Spend less time navigating scattered information and more time focusing on the people and work that matter."
          />
        </motion.div>

        {/* Benefit cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.12,
          }}
          className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                variants={cardAnimation}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -9,
                        scale: 1.015,
                        transition: {
                          duration: 0.3,
                          ease: "easeOut",
                        },
                      }
                }
                className="group relative h-full"
              >
                {/* Hover glow */}
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-cyan-300/0 via-blue-400/0 to-cyan-300/0 opacity-0 blur-sm transition duration-500 group-hover:from-cyan-300/30 group-hover:via-blue-400/20 group-hover:to-cyan-300/20 group-hover:opacity-100" />

                <div className="relative flex h-full gap-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111c30]/90 p-6 backdrop-blur-xl transition-colors duration-300 group-hover:border-cyan-200/30 group-hover:bg-[#15243b]">
                  {/* Decorative corner */}
                  <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-300/[0.04] blur-2xl transition duration-500 group-hover:bg-cyan-300/[0.12]" />

                  {/* Icon */}
                  <motion.span
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : {
                            y: [0, -3, 0],
                          }
                    }
                    transition={{
                      duration: 3 + index * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-200/10 bg-cyan-300/[0.09] text-cyan-200 transition-all duration-300 group-hover:border-cyan-200/30 group-hover:bg-cyan-300/15 group-hover:text-cyan-100"
                  >
                    <Icon size={22} strokeWidth={1.8} />
                  </motion.span>

                  {/* Text */}
                  <div className="relative">
                    <h3 className="font-extrabold text-white transition-colors duration-300 group-hover:text-cyan-100">
                      {benefit.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
                      {benefit.description}
                    </p>
                  </div>

                  {/* Bottom accent */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.35 + index * 0.08,
                      duration: 0.6,
                    }}
                    className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-cyan-300/70 via-blue-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom trust strip */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.5,
          }}
          className="relative mt-12 overflow-hidden rounded-2xl border border-emerald-300/15 bg-emerald-300/[0.04] px-6 py-6"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-emerald-300/[0.04] via-transparent to-cyan-300/[0.04]" />

          <div className="relative flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
            {promises.map((item, index) => (
              <motion.div
                key={item}
                variants={
                  shouldReduceMotion
                    ? undefined
                    : promiseVariants
                }
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200"
              >
                <motion.span
                  initial={
                    shouldReduceMotion
                      ? false
                      : { scale: 0, rotate: -45 }
                  }
                  whileInView={
                    shouldReduceMotion
                      ? undefined
                      : { scale: 1, rotate: 0 }
                  }
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.25 + index * 0.12,
                    type: "spring",
                    stiffness: 220,
                    damping: 12,
                  }}
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-300/10 text-emerald-300"
                >
                  <Check size={14} strokeWidth={3} />
                </motion.span>

                {item}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
