
"use client";

import { useRef } from "react";
import {
  ArrowRight,
  Check,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";

import LiveDemoButton from "@/components/ui/LiveDemoButton";
import Button from "@/components/ui/Button";
import DashboardMock from "./DashboardMock";

const highlights = [
  "Student & staff records",
  "Daily attendance",
  "Fees & finance",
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

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const dashboardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.94,
    rotateX: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      duration: 1.1,
      delay: 0.3,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const dashboardY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, shouldReduceMotion ? 0 : 65]
  );

  const dashboardOpacity = useTransform(
    scrollYProgress,
    [0, 0.8],
    [1, 0.4]
  );

  const motionSettings = shouldReduceMotion
    ? {
        initial: false as const,
        whileInView: undefined,
        animate: undefined,
      }
    : {};

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate overflow-hidden bg-[#080e1c] px-6 text-white sm:px-10"
    >
      {/* Background effects */}
      <div
        aria-hidden="true"
        className="grid-glow pointer-events-none absolute inset-0 opacity-70"
      />

      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 45, 0],
                y: [0, 30, 0],
                scale: [1, 1.12, 1],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-blue-600/30 blur-[110px]"
      />

      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -35, 0],
                y: [0, 35, 0],
                scale: [1, 1.15, 1],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-40 top-24 h-[32rem] w-[32rem] rounded-full bg-cyan-400/15 blur-[110px]"
      />

      {/* Hero content */}
      <div className="section-container grid items-center gap-14 pb-20 pt-16 sm:pb-24 sm:pt-20 lg:grid-cols-[.92fr_1.08fr] lg:gap-12 lg:pb-32 lg:pt-24">

        {/* Left content */}
        <motion.div
          variants={containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          className="relative z-10"
        >
          {/* Eyebrow */}
          <motion.div
            variants={fadeUp}
            className="eyebrow w-fit"
          >
            <motion.span
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      opacity: [1, 0.45, 1],
                      scale: [1, 1.3, 1],
                    }
              }
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="flex h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,.9)]"
            />
            <Sparkles size={13} />
            Smarter school administration
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="mt-7 max-w-2xl text-[2.65rem] font-black leading-[1.04] tracking-[-.045em] text-white sm:text-6xl lg:text-[4.35rem]"
          >
            Run your school{" "}
            <span className="gradient-text">
              with clarity
            </span>{" "}
            and confidence.
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg"
          >
            Bring student information, staff records, attendance,
            examinations and financial activities into one organized
            school management system.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -3 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="w-full sm:w-auto"
            >
              <LiveDemoButton className="w-full sm:w-auto" />
            </motion.div>

            <motion.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -3 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="w-full sm:w-auto"
            >
              <Button
                href="#features"
                variant="onDark"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore features
                <ArrowRight size={17} />
              </Button>
            </motion.div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6"
          >
            {highlights.map((item, index) => (
              <motion.span
                key={item}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : 0.8 + index * 0.12,
                }}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 sm:text-sm"
              >
                <Check size={15} className="text-emerald-300" />
                {item}
              </motion.span>
            ))}
          </motion.div>

          {/* Security note */}
          <motion.div
            variants={fadeUp}
            className="mt-7 flex items-center gap-2 text-xs font-medium text-slate-400"
          >
            <ShieldCheck size={15} className="text-cyan-300" />
            Role-based administrator access
          </motion.div>
        </motion.div>

        {/* Right dashboard preview */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={dashboardVariants}
          style={{
            y: shouldReduceMotion ? 0 : dashboardY,
            opacity: shouldReduceMotion ? 1 : dashboardOpacity,
          }}
          className="relative mx-auto w-full max-w-[720px] lg:ml-auto"
        >
          {/* Dashboard glow */}
          <div
            aria-hidden="true"
            className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-cyan-300/10 to-violet-500/20 blur-2xl"
          />

          {/* Dashboard card */}
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    y: [0, -10, 0],
                  }
            }
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={
              shouldReduceMotion
                ? undefined
                : {
                    rotateY: -2,
                    rotateX: 2,
                  }
            }
            className="relative rounded-[1.55rem] border border-cyan-200/20 bg-[#101a2d] p-2 shadow-[0_30px_100px_rgba(0,0,0,.55)] sm:p-3"
            style={{ transformPerspective: 1200 }}
          >
            <DashboardMock variant="dashboard" />
          </motion.div>

          {/* Floating information card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -30, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{
              duration: 0.8,
              delay: shouldReduceMotion ? 0 : 1.1,
            }}
            className="absolute -bottom-6 -left-3 hidden items-center gap-3 rounded-2xl border border-white/15 bg-[#101b2e] px-4 py-3 shadow-2xl shadow-black/40 sm:flex lg:-left-9"
          >
            <motion.span
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      scale: [1, 1.08, 1],
                    }
              }
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300"
            >
              <ShieldCheck size={20} />
            </motion.span>

            <span>
              <span className="block text-xs font-bold text-white">
                Organized in one place
              </span>
              <span className="mt-1 block text-[11px] text-slate-400">
                A clearer admin workflow
              </span>
            </span>
          </motion.div>

          {/* Caption */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: shouldReduceMotion ? 0 : 1.3 }}
            className="mt-5 text-center text-[11px] text-slate-500"
          >
            Illustrative interface preview · Sample data
          </motion.p>
        </motion.div>
      </div>

      {/* Bottom accent */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent" />
    </section>
  );
}
