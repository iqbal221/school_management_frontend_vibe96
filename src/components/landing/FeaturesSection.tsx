
"use client";

import {
  BookOpen,
  CalendarCheck,
  ClipboardList,
  GraduationCap,
  Users,
  Wallet,
  TrendingUp,
  UserCog,
  Sparkles,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import SectionHeader from "@/components/ui/SectionHeader";

const features: {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tint: string;
  glow: string;
}[] = [
  {
    number: "01",
    title: "Student Management",
    description:
      "Maintain student profiles, admission details, contact information and academic records in one organized place.",
    icon: Users,
    tint: "bg-blue-400/15 text-blue-200",
    glow: "group-hover:border-blue-300/40",
  },
  {
    number: "02",
    title: "Teacher Management",
    description:
      "Organize teacher profiles, professional information and related school records efficiently.",
    icon: GraduationCap,
    tint: "bg-violet-400/15 text-violet-200",
    glow: "group-hover:border-violet-300/40",
  },
  {
    number: "03",
    title: "Academic Management",
    description:
      "Manage classes, academic sessions and essential academic information through a centralized system.",
    icon: BookOpen,
    tint: "bg-indigo-400/15 text-indigo-200",
    glow: "group-hover:border-indigo-300/40",
  },
  {
    number: "04",
    title: "Attendance Management",
    description:
      "Record daily student attendance manually using simple Present and Absent statuses.",
    icon: CalendarCheck,
    tint: "bg-emerald-400/15 text-emerald-200",
    glow: "group-hover:border-emerald-300/40",
  },
  {
    number: "05",
    title: "Examination Management",
    description:
      "Organize examination information, student results and academic performance records.",
    icon: ClipboardList,
    tint: "bg-amber-400/15 text-amber-200",
    glow: "group-hover:border-amber-300/40",
  },
  {
    number: "06",
    title: "Fee Management",
    description:
      "Maintain student fee records, entry fees and payment-related information in an organized workflow.",
    icon: Wallet,
    tint: "bg-pink-400/15 text-pink-200",
    glow: "group-hover:border-pink-300/40",
  },
  {
    number: "07",
    title: "Financial Management",
    description:
      "Keep track of school revenue and expenses to support better financial record management.",
    icon: TrendingUp,
    tint: "bg-cyan-400/15 text-cyan-200",
    glow: "group-hover:border-cyan-300/40",
  },
  {
    number: "08",
    title: "Official & Staff Records",
    description:
      "Maintain official and staff information to keep important school records accessible.",
    icon: UserCog,
    tint: "bg-orange-400/15 text-orange-200",
    glow: "group-hover:border-orange-300/40",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function FeaturesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="features"
      className="section-shell relative isolate overflow-hidden bg-[#0b1323] px-6 py-24 sm:px-10 lg:py-28"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, 45, -25, 0],
                  y: [0, -35, 25, 0],
                  scale: [1, 1.15, 0.95, 1],
                }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]"
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, -40, 30, 0],
                  y: [0, 35, -25, 0],
                  scale: [1, 0.9, 1.15, 1],
                }
          }
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-500/10 blur-[120px]"
        />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:65px_65px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      </div>

      <div className="section-container relative z-10">
        {/* Section heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={
            shouldReduceMotion
              ? undefined
              : { opacity: 1, y: 0 }
          }
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SectionHeader
            eyebrow="Everything in one place"
            icon={Sparkles}
            title={
              <>
                The essential tools to{" "}
                <span className="gradient-text">
                  run your school
                </span>
              </>
            }
            description="A connected workspace for the everyday academic and administrative work that keeps your institution moving."
          />
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={shouldReduceMotion ? undefined : containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={{
            once: true,
            amount: 0.12,
          }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.number}
                variants={shouldReduceMotion ? undefined : cardVariants}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -9,
                        scale: 1.025,
                        transition: {
                          duration: 0.25,
                          ease: "easeOut",
                        },
                      }
                }
                whileTap={
                  shouldReduceMotion
                    ? undefined
                    : { scale: 0.98 }
                }
                className={`group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-[#111c30]/90 p-6 shadow-lg shadow-black/5 backdrop-blur-xl transition-colors duration-300 hover:bg-[#15223a] hover:shadow-2xl hover:shadow-blue-950/30 ${feature.glow}`}
              >
                {/* Hover gradient */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.055] via-transparent to-blue-400/[0.04] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Top highlight */}
                <div className="absolute left-6 right-6 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent transition-transform duration-500 group-hover:scale-x-100" />

                <div className="relative z-10">
                  {/* Icon and number */}
                  <div className="flex items-center justify-between">
                    <motion.div
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : {
                              rotate: [0, -8, 8, 0],
                              scale: 1.12,
                            }
                      }
                      transition={{ duration: 0.4 }}
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${feature.tint}`}
                    >
                      <Icon size={23} strokeWidth={1.9} />
                    </motion.div>

                    <span className="font-mono text-xs font-bold tracking-widest text-slate-500 transition-colors duration-300 group-hover:text-cyan-200">
                      {feature.number}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="mt-6 text-lg font-extrabold text-white transition-colors duration-300 group-hover:text-cyan-100">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {feature.description}
                  </p>

                  {/* Explore link */}
                  <div className="mt-5 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-xs font-bold text-cyan-200">
                      Explore module
                      <motion.span
                        animate={
                          shouldReduceMotion
                            ? undefined
                            : { x: [0, 4, 0] }
                        }
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <ArrowUpRight size={14} />
                      </motion.span>
                    </span>

                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-600 transition-colors group-hover:text-slate-400">
                      SchoolERP
                    </span>
                  </div>
                </div>

                {/* Bottom glow */}
                <div className="pointer-events-none absolute -bottom-16 -right-16 h-32 w-32 rounded-full bg-cyan-400/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
