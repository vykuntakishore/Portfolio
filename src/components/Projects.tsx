import Link from "next/link";

import {
  ArrowUpRight,
  Database,
  Workflow,
  LineChart,
  Layers3,
  BookOpenCheck,
} from "lucide-react";

import { FaGithub } from "react-icons/fa6";

import Reveal from "@/components/Reveal";

import {
  StaggerContainer,
  StaggerItem,
} from "@/components/Stagger";

const mergerProjectSkills = [
  "Databricks",
  "Unity Catalog",
  "PySpark",
  "Delta Lake",
  "Delta MERGE",
  "Lakeflow Jobs",
  "Medallion Architecture",
  "AI/BI Dashboard",
  "Databricks Genie",
  "AWS S3",
];

const stockProjectSkills = [
  "Azure Databricks",
  "Python",
  "PySpark",
  "Spark SQL",
  "Delta Lake",
  "Medallion Architecture",
  "yfinance API",
  "Data Quality",
  "Window Functions",
  "Matplotlib",
];

const prepProjectSkills = [
  "Python",
  "SQL",
  "Apache Spark",
  "PySpark",
  "Airflow",
  "AWS",
  "Azure",
  "GCP",
  "Kafka",
  "Docker",
  "CI/CD",
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="portfolio-section relative w-full max-w-full overflow-x-hidden px-6 py-20 md:px-12 md:py-24 lg:px-20"
    >
      <Reveal className="mx-auto w-full min-w-0 max-w-7xl">

        {/* Header */}
        <div className="max-w-3xl">

          <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
            Featured Projects
          </p>

          <h2 className="mt-6 text-3xl font-bold text-white md:text-5xl">
            Selected Work
          </h2>

          <p className="mt-6 text-base leading-8 text-zinc-400 md:text-lg">
            Hands-on Data Engineering projects focused on lakehouse
            architecture, Databricks, PySpark, Delta Lake, incremental
            processing, analytics, cloud platforms, and production-ready
            engineering practices.
          </p>

        </div>

        {/* Project Cards */}
        <StaggerContainer className="mt-14 grid gap-7 lg:grid-cols-2">

          {/* PROJECT 01 */}
          <StaggerItem>

            <article className="group relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#080b11]/85 p-7 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/25 hover:shadow-[0_20px_70px_rgba(34,211,238,0.08)] md:p-8">

              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-400/[0.06] blur-3xl transition duration-500 group-hover:bg-cyan-400/[0.10]" />

              <div className="relative z-10 flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300">
                    <Layers3 size={22} />
                  </div>

                  <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">
                    Project 01
                  </p>

                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-500 transition duration-300 group-hover:border-cyan-400/30 group-hover:text-cyan-300">
                  <ArrowUpRight size={19} />
                </div>

              </div>

              <h3 className="relative z-10 mt-8 text-2xl font-semibold leading-tight text-white md:text-3xl">
                FMCG Merger Data Platform
              </h3>

              <p className="relative z-10 mt-2 text-sm font-medium text-cyan-300/80">
                End-to-End Databricks Lakehouse
              </p>

              <p className="relative z-10 mt-5 leading-7 text-zinc-400">
                Built an end-to-end lakehouse that integrates an acquired
                company&apos;s data into the parent company&apos;s Gold layer.
                The pipeline ingests OLTP data from AWS S3, standardizes it with
                PySpark, applies incremental Delta MERGE processing, and
                delivers governed data for analytics and AI.
              </p>

              <div className="relative z-10 mt-7 rounded-2xl border border-white/[0.07] bg-black/20 p-5">

                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-zinc-500">
                  <Workflow size={15} />
                  Lakehouse Flow
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-zinc-400">

                  <span className="rounded-lg border border-cyan-400/15 bg-cyan-400/[0.05] px-3 py-2">
                    AWS S3
                  </span>

                  <span className="text-zinc-700">→</span>

                  <span className="rounded-lg border border-blue-400/15 bg-blue-400/[0.05] px-3 py-2">
                    Unity Catalog
                  </span>

                  <span className="text-zinc-700">→</span>

                  <span className="rounded-lg border border-orange-400/15 bg-orange-400/[0.05] px-3 py-2">
                    PySpark
                  </span>

                  <span className="text-zinc-700">→</span>

                  <span className="rounded-lg border border-purple-400/15 bg-purple-400/[0.05] px-3 py-2">
                    Delta MERGE
                  </span>

                  <span className="text-zinc-700">→</span>

                  <span className="rounded-lg border border-emerald-400/15 bg-emerald-400/[0.05] px-3 py-2">
                    Gold + AI
                  </span>

                </div>

              </div>

              <div className="relative z-10 mt-7 grid gap-3 sm:grid-cols-2">

                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="text-lg font-semibold text-white">
                    182
                  </p>

                  <p className="mt-1 text-xs leading-5 text-zinc-500">
                    Historical daily files backfilled
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="text-lg font-semibold text-white">
                    Idempotent
                  </p>

                  <p className="mt-1 text-xs leading-5 text-zinc-500">
                    Safe incremental reruns with Delta MERGE
                  </p>
                </div>

              </div>

              <div className="relative z-10 mt-7 flex flex-wrap gap-2">

                {mergerProjectSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-xs text-zinc-400 transition duration-200 hover:border-cyan-400/20 hover:text-cyan-200"
                  >
                    {skill}
                  </span>
                ))}

              </div>

              <div className="relative z-10 mt-9 flex flex-wrap gap-3">

                <Link
                  href="/projects/fmcg-merger-data-platform"
                  className="group/button flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition duration-300 hover:scale-[1.03] hover:bg-zinc-200"
                >
                  View Case Study

                  <ArrowUpRight
                    size={16}
                    className="transition duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
                  />
                </Link>

                <a
                  href="https://github.com/vykuntakishore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-zinc-300 transition duration-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                >
                  <FaGithub size={18} />
                  GitHub
                </a>

              </div>

            </article>

          </StaggerItem>

          {/* PROJECT 02 */}
          <StaggerItem>

            <article className="group relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#080b11]/85 p-7 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-purple-400/25 hover:shadow-[0_20px_70px_rgba(168,85,247,0.08)] md:p-8">

              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-purple-400/[0.06] blur-3xl transition duration-500 group-hover:bg-purple-400/[0.10]" />

              <div className="relative z-10 flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-400/[0.07] text-purple-300">
                    <LineChart size={22} />
                  </div>

                  <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">
                    Project 02
                  </p>

                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-500 transition duration-300 group-hover:border-purple-400/30 group-hover:text-purple-300">
                  <ArrowUpRight size={19} />
                </div>

              </div>

              <h3 className="relative z-10 mt-8 text-2xl font-semibold leading-tight text-white md:text-3xl">
                Stock Market Analysis
              </h3>

              <p className="relative z-10 mt-2 text-sm font-medium text-purple-300/80">
                Azure Databricks Data Engineering & Analytics
              </p>

              <p className="relative z-10 mt-5 leading-7 text-zinc-400">
                Built an end-to-end Azure Databricks pipeline that analyzes
                25 years of daily stock-market data for 20 large-cap BSE
                companies using a Bronze, Silver, and Gold Medallion
                Architecture.
              </p>

              <div className="relative z-10 mt-7 rounded-2xl border border-white/[0.07] bg-black/20 p-5">

                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-zinc-500">
                  <Workflow size={15} />
                  Pipeline Flow
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-zinc-400">

                  <span className="rounded-lg border border-purple-400/15 bg-purple-400/[0.05] px-3 py-2">
                    yfinance
                  </span>

                  <span className="text-zinc-700">→</span>

                  <span className="rounded-lg border border-orange-400/15 bg-orange-400/[0.05] px-3 py-2">
                    Databricks
                  </span>

                  <span className="text-zinc-700">→</span>

                  <span className="rounded-lg border border-blue-400/15 bg-blue-400/[0.05] px-3 py-2">
                    PySpark
                  </span>

                  <span className="text-zinc-700">→</span>

                  <span className="rounded-lg border border-cyan-400/15 bg-cyan-400/[0.05] px-3 py-2">
                    Silver / Gold
                  </span>

                  <span className="text-zinc-700">→</span>

                  <span className="rounded-lg border border-emerald-400/15 bg-emerald-400/[0.05] px-3 py-2">
                    Analytics
                  </span>

                </div>

              </div>

              <div className="relative z-10 mt-7 grid gap-3 sm:grid-cols-3">

                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="text-lg font-semibold text-white">
                    25 Years
                  </p>

                  <p className="mt-1 text-xs leading-5 text-zinc-500">
                    Historical market data
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="text-lg font-semibold text-white">
                    20
                  </p>

                  <p className="mt-1 text-xs leading-5 text-zinc-500">
                    Large-cap companies
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="text-lg font-semibold text-white">
                    15+
                  </p>

                  <p className="mt-1 text-xs leading-5 text-zinc-500">
                    Financial features
                  </p>
                </div>

              </div>

              <div className="relative z-10 mt-7 flex flex-wrap gap-2">

                {stockProjectSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-xs text-zinc-400 transition duration-200 hover:border-purple-400/20 hover:text-purple-200"
                  >
                    {skill}
                  </span>
                ))}

              </div>

              <div className="relative z-10 mt-9 flex flex-wrap gap-3">

                <Link
                  href="/projects/stock-analysis"
                  className="group/button flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition duration-300 hover:scale-[1.03] hover:bg-zinc-200"
                >
                  View Case Study

                  <ArrowUpRight
                    size={16}
                    className="transition duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
                  />
                </Link>

                <a
                  href="https://github.com/vykuntakishore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-zinc-300 transition duration-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                >
                  <FaGithub size={18} />
                  GitHub
                </a>

              </div>

            </article>

          </StaggerItem>

          {/* PROJECT 03 */}
          <StaggerItem className="lg:col-span-2">

            <article className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#080b11]/75 p-7 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-emerald-400/20 hover:shadow-[0_18px_60px_rgba(16,185,129,0.06)] md:p-8">

              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-400/[0.04] blur-3xl" />

              <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">

                {/* Left */}
                <div>

                  <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300">
                      <BookOpenCheck size={22} />
                    </div>

                    <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">
                      Project 03
                    </p>

                  </div>

                  <h3 className="mt-7 text-2xl font-semibold text-white md:text-3xl">
                    Data Engineering Prep
                  </h3>

                  <p className="mt-2 text-sm font-medium text-emerald-300/80">
                    Structured Data Engineering Learning Repository
                  </p>

                  <p className="mt-5 max-w-3xl leading-7 text-zinc-400">
                    A structured hands-on repository covering Python, SQL,
                    dimensional modeling, Spark, PySpark, Airflow, Kafka,
                    AWS, Azure, GCP, Docker, CI/CD, and production-oriented
                    Data Engineering practices.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">

                    {prepProjectSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-xs text-zinc-400 transition duration-200 hover:border-emerald-400/20 hover:text-emerald-200"
                      >
                        {skill}
                      </span>
                    ))}

                  </div>

                </div>

                {/* Right */}
                <div className="rounded-2xl border border-white/[0.07] bg-black/20 p-6">

                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-zinc-500">
                    <Database size={15} />
                    Learning Path
                  </div>

                  <div className="mt-5 space-y-3 text-sm text-zinc-400">

                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
                      Python + SQL + Data Modeling
                    </div>

                    <div className="text-center text-zinc-700">
                      ↓
                    </div>

                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
                      Spark + PySpark + Airflow + Kafka
                    </div>

                    <div className="text-center text-zinc-700">
                      ↓
                    </div>

                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
                      AWS + Azure + GCP
                    </div>

                    <div className="text-center text-zinc-700">
                      ↓
                    </div>

                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
                      Docker + Testing + CI/CD
                    </div>

                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">

                    <Link
                      href="/projects/data-engineering-prep"
                      className="group/button flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition duration-300 hover:scale-[1.03] hover:bg-zinc-200"
                    >
                      View Case Study

                      <ArrowUpRight
                        size={16}
                        className="transition duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
                      />
                    </Link>

                    <a
                      href="https://github.com/harikishoreabbina/Data_Engineer_Prep"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-zinc-300 transition duration-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                    >
                      <FaGithub size={18} />
                      GitHub
                    </a>

                  </div>

                </div>

              </div>

            </article>

          </StaggerItem>

        </StaggerContainer>

      </Reveal>
    </section>
  );
}