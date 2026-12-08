import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Database,
  GitBranch,
  Layers3,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Workflow,
  BrainCircuit,
} from "lucide-react";

import { FaGithub } from "react-icons/fa6";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "FMCG Merger Data Platform | Vykunta Kishore",
  description:
    "End-to-end Databricks lakehouse project integrating an acquired company's data into a parent company's Gold layer using Unity Catalog, PySpark, Delta MERGE, Lakeflow Jobs, AI/BI dashboards, and Databricks Genie.",
};

const technologies = [
  "Databricks",
  "PySpark",
  "Delta Lake",
  "Delta MERGE",
  "Unity Catalog",
  "Lakeflow Jobs",
  "AWS S3",
  "Medallion Architecture",
  "AI/BI Dashboard",
  "Databricks Genie",
];

const projectHighlights = [
  {
    value: "182",
    label: "Historical daily order files backfilled",
  },
  {
    value: "Bronze → Gold",
    label: "End-to-end Medallion Architecture",
  },
  {
    value: "4 Tasks",
    label: "Dependent Lakeflow Job workflow",
  },
  {
    value: "Idempotent",
    label: "Safe reruns without duplicate results",
  },
];

const architectureSteps = [
  {
    title: "Acquired Company Data",
    text: "Operational data from the acquired business is exported as files and delivered to AWS S3.",
    icon: Database,
  },
  {
    title: "Unity Catalog",
    text: "Databricks accesses the incoming data through a governed Unity Catalog external location.",
    icon: ShieldCheck,
  },
  {
    title: "Bronze Layer",
    text: "Raw source files are ingested and preserved with minimal transformation for traceability.",
    icon: Layers3,
  },
  {
    title: "Silver Layer",
    text: "PySpark cleans, standardizes, deduplicates, and conforms the acquired company's data to the parent company's model.",
    icon: Sparkles,
  },
  {
    title: "Gold Layer",
    text: "Business-ready dimensions and facts are produced and incrementally merged into the existing parent Gold model.",
    icon: Database,
  },
  {
    title: "Analytics & AI",
    text: "An enriched Gold view powers an AI/BI dashboard and a Databricks Genie space for natural-language analysis.",
    icon: BrainCircuit,
  },
];

const challenges = [
  "Different column names between the parent and acquired company",
  "customer_id stored as integer in one source and string in another",
  "Duplicate records and inconsistent city names",
  "Product-name spelling issues and inconsistent values",
  "Missing division information in the acquired company's source data",
  "Daily order data that needed to integrate with an existing monthly fact table",
];

const engineeringSolutions = [
  {
    title: "Conformed Data Model",
    text: "Mapped and standardized the acquired company's data into the parent's existing dimensional model instead of forcing downstream reports to change.",
  },
  {
    title: "Historical Backfill",
    text: "Processed 182 historical daily order files to bring the acquired company's previous activity into the parent lakehouse.",
  },
  {
    title: "Incremental Processing",
    text: "After the initial backfill, new daily files are processed incrementally instead of rebuilding the complete dataset.",
  },
  {
    title: "Selective Re-Aggregation",
    text: "Only affected months are recalculated when new daily orders arrive, avoiding unnecessary full-history processing.",
  },
  {
    title: "Delta MERGE",
    text: "Used staging tables and Delta MERGE to upsert changed data safely into the parent Gold fact table.",
  },
  {
    title: "Idempotent Reruns",
    text: "Added deduplication and file-processing guards so rerunning the pipeline does not create duplicate business results.",
  },
];

export default function MergerDataPlatformPage() {
  return (
    <>
      <Navbar />

      <main className="page-flow min-h-screen text-white">
        <section className="px-6 pb-24 pt-24 md:px-12 lg:px-20">
          <div className="mx-auto w-full max-w-7xl">

            {/* Back */}
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:-translate-x-1 hover:text-white"
            >
              <ArrowLeft size={18} />
              Back to Projects
            </Link>

            {/* Hero */}
            <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">

              {/* Left */}
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/80">
                  Featured Project
                </p>

                <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">
                  FMCG Merger Data Platform
                </h1>

                <p className="mt-4 text-lg font-medium text-cyan-300/80">
                  End-to-End Databricks Lakehouse for Acquisition Data Integration
                </p>

                <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
                  Built a Databricks lakehouse that integrates an acquired
                  company&apos;s operational data into the parent company&apos;s
                  existing Gold layer while preserving downstream reporting,
                  enabling incremental processing, and delivering governed data
                  for analytics and AI.
                </p>

                {/* Technology Tags */}
                <div className="mt-7 flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-zinc-300 transition hover:border-cyan-400/20 hover:text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="https://github.com/vykuntakishore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-semibold text-black transition duration-300 hover:scale-[1.03] hover:bg-zinc-200"
                  >
                    <FaGithub size={20} />
                    View GitHub
                    <ArrowUpRight size={18} />
                  </a>

                  <a
                    href="#architecture"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 font-medium text-zinc-200 transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.05] hover:text-white"
                  >
                    View Architecture
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div className="relative overflow-hidden rounded-[1.75rem] border border-cyan-400/15 bg-[#080b11]/80 p-6 backdrop-blur-md">

                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-400/[0.08] blur-3xl" />

                <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">
                  Project Summary
                </p>

                <div className="mt-5 space-y-4">
                  {[
                    ["Business Case", "Company acquisition integration"],
                    ["Architecture", "Bronze / Silver / Gold Lakehouse"],
                    ["Processing", "Historical + incremental"],
                    ["Orchestration", "Lakeflow Jobs"],
                    ["Consumption", "AI/BI Dashboard + Genie"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-start justify-between gap-6 border-b border-white/[0.06] pb-3 last:border-0 last:pb-0"
                    >
                      <span className="text-sm text-zinc-500">
                        {label}
                      </span>

                      <span className="max-w-[220px] text-right text-sm font-medium leading-6 text-zinc-200">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Highlight Metrics */}
            <section className="mt-16">

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {projectHighlights.map((item) => (
                  <article
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"
                  >
                    <p className="text-2xl font-semibold text-white">
                      {item.value}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-zinc-500">
                      {item.label}
                    </p>
                  </article>
                ))}
              </div>

            </section>

            {/* Business Problem */}
            <section className="mt-20">

              <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                01 / Business Problem
              </p>

              <div className="mt-6 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">

                <div>
                  <h2 className="text-3xl font-bold text-white md:text-4xl">
                    Two companies. Two data models. One reporting platform.
                  </h2>
                </div>

                <div>
                  <p className="leading-8 text-zinc-400">
                    The scenario models a parent company with an established
                    Databricks lakehouse acquiring another company whose
                    reporting data is structured differently. Management wants
                    the acquired company&apos;s performance visible alongside
                    the parent company without rebuilding the existing analytics
                    model.
                  </p>

                  <div className="mt-7 space-y-3">
                    {challenges.map((challenge) => (
                      <div
                        key={challenge}
                        className="flex items-start gap-3 text-zinc-300"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-1 shrink-0 text-cyan-300"
                        />

                        <span className="leading-7">
                          {challenge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </section>

            {/* Architecture */}
            <section
              id="architecture"
              className="mt-20 scroll-mt-28"
            >

              <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                02 / Architecture
              </p>

              <h2 className="mt-5 text-3xl font-bold text-white md:text-4xl">
                End-to-End Lakehouse Architecture
              </h2>

              <p className="mt-4 max-w-3xl leading-8 text-zinc-400">
                The architecture separates ingestion, cleaning, conformance,
                business transformation, orchestration, governance, and
                analytics into clear layers.
              </p>

              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                {architectureSteps.map((item) => {
                  const Icon = item.icon;

                  return (
                    <article
                      key={item.title}
                      className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-white/[0.04]"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.05] text-cyan-300">
                        <Icon size={21} />
                      </div>

                      <h3 className="mt-5 text-lg font-semibold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-6 text-zinc-500">
                        {item.text}
                      </p>
                    </article>
                  );
                })}

              </div>

            </section>

            {/* Pipeline Flow */}
            <section className="mt-20">

              <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                03 / Pipeline Flow
              </p>

              <h2 className="mt-5 text-3xl font-bold text-white md:text-4xl">
                From Landing Files to Gold Analytics
              </h2>

              <div className="mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.02] p-6 md:p-8">

                <div className="hidden items-center gap-3 lg:grid lg:grid-cols-11">
                  {[
                    "AWS S3",
                    "→",
                    "Unity Catalog",
                    "→",
                    "Bronze",
                    "→",
                    "Silver",
                    "→",
                    "Delta MERGE",
                    "→",
                    "Gold",
                  ].map((item, index) =>
                    item === "→" ? (
                      <div
                        key={index}
                        className="text-center text-zinc-600"
                      >
                        →
                      </div>
                    ) : (
                      <div
                        key={`${item}-${index}`}
                        className="rounded-xl border border-white/10 bg-black/20 p-4 text-center text-sm text-zinc-200"
                      >
                        {item}
                      </div>
                    )
                  )}
                </div>

                <div className="flex flex-col items-center gap-3 lg:hidden">
                  {[
                    "AWS S3",
                    "Unity Catalog",
                    "Bronze",
                    "Silver",
                    "Delta MERGE",
                    "Gold",
                  ].map((item, index) => (
                    <div
                      key={item}
                      className="w-full text-center"
                    >
                      <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-zinc-200">
                        {item}
                      </div>

                      {index < 5 && (
                        <div className="py-2 text-zinc-600">
                          ↓
                        </div>
                      )}
                    </div>
                  ))}
                </div>

              </div>

            </section>

            {/* Engineering Approach */}
            <section className="mt-20">

              <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                04 / Engineering Approach
              </p>

              <h2 className="mt-5 text-3xl font-bold text-white md:text-4xl">
                Incremental, Idempotent, and Safe to Rerun
              </h2>

              <p className="mt-4 max-w-3xl leading-8 text-zinc-400">
                A major focus of the project was building the pipeline like a
                production system rather than a one-time transformation.
              </p>

              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                {engineeringSolutions.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-[#080b11]/65 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-white/[0.03]"
                  >
                    <RefreshCw
                      size={21}
                      className="text-cyan-300"
                    />

                    <h3 className="mt-5 text-lg font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-zinc-500">
                      {item.text}
                    </p>
                  </article>
                ))}

              </div>

            </section>

            {/* Failure & Fix */}
            <section className="mt-20 grid gap-10 lg:grid-cols-2">

              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                  05 / Failure & Fix
                </p>

                <h2 className="mt-5 text-3xl font-bold text-white md:text-4xl">
                  The Pipeline Failed on a Rerun
                </h2>
              </div>

              <div>
                <p className="leading-8 text-zinc-400">
                  During testing, a daily file that had already been processed
                  was uploaded again. The rerun produced duplicate rows and
                  exposed a key weakness in the initial implementation.
                </p>

                <p className="mt-5 leading-8 text-zinc-400">
                  I fixed the issue by introducing deduplication logic and a
                  guard that skips processing when the landing folder is empty
                  or the incoming file has already been loaded.
                </p>

                <div className="mt-7 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.04] p-6">

                  <div className="flex items-center gap-3">
                    <GitBranch
                      size={22}
                      className="text-emerald-300"
                    />

                    <p className="font-semibold text-white">
                      Final Result
                    </p>
                  </div>

                  <p className="mt-3 leading-7 text-zinc-400">
                    The pipeline became idempotent. It can now be rerun safely
                    without changing the final business results or creating
                    duplicate records.
                  </p>

                </div>
              </div>

            </section>

            {/* Orchestration */}
            <section className="mt-20">

              <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                06 / Orchestration
              </p>

              <h2 className="mt-5 text-3xl font-bold text-white md:text-4xl">
                Lakeflow Jobs
              </h2>

              <p className="mt-4 max-w-3xl leading-8 text-zinc-400">
                The pipeline is orchestrated as a Lakeflow Job with dependent
                tasks so dimensions are processed before downstream fact-table
                updates.
              </p>

              <div className="mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.02] p-6 md:p-8">

                <div className="grid gap-4 md:grid-cols-4">

                  {[
                    "Prepare Dimensions",
                    "Load Dimensions",
                    "Prepare Facts",
                    "Merge Facts",
                  ].map((task, index) => (
                    <div
                      key={task}
                      className="relative rounded-xl border border-white/10 bg-black/20 p-5 text-center"
                    >
                      <p className="text-xs uppercase tracking-[0.18em] text-zinc-600">
                        Task {index + 1}
                      </p>

                      <p className="mt-2 font-medium text-zinc-200">
                        {task}
                      </p>
                    </div>
                  ))}

                </div>

              </div>

            </section>

            {/* Analytics & AI */}
            <section className="mt-20">

              <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                07 / Analytics & AI
              </p>

              <h2 className="mt-5 text-3xl font-bold text-white md:text-4xl">
                One Gold Layer for Dashboards and Genie
              </h2>

              <div className="mt-8 grid gap-5 md:grid-cols-3">

                {[
                  {
                    title: "Enriched Gold View",
                    text: "Created a clean business-ready view combining the parent and acquired company's data.",
                  },
                  {
                    title: "AI/BI Dashboard",
                    text: "Delivered integrated reporting so management can compare both businesses in one analytics experience.",
                  },
                  {
                    title: "Databricks Genie",
                    text: "Added a Genie space that allows business users to ask questions about the Gold data using natural language.",
                  },
                ].map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"
                  >
                    <h3 className="text-lg font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 leading-7 text-zinc-400">
                      {item.text}
                    </p>
                  </article>
                ))}

              </div>

            </section>

            {/* Learnings */}
            <section className="mt-20">

              <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                08 / Key Learnings
              </p>

              <h2 className="mt-5 text-3xl font-bold text-white md:text-4xl">
                What This Project Taught Me
              </h2>

              <div className="mt-8 space-y-4">

                {[
                  "Build incremental pipelines so they are safe to rerun.",
                  "Use staging tables and MERGE instead of relying on one-time writes.",
                  "Conform acquired data to the existing enterprise model when possible.",
                  "Reprocess only the business partitions that actually changed.",
                  "Design Gold-layer data carefully because both dashboards and AI tools depend on it.",
                  "Treat data quality and idempotency as part of pipeline design, not as afterthoughts.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-zinc-300"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-cyan-300"
                    />

                    <span className="leading-7">
                      {item}
                    </span>
                  </div>
                ))}

              </div>

            </section>

            {/* Final CTA */}
            <section className="mt-20 rounded-[2rem] border border-cyan-400/15 bg-gradient-to-br from-cyan-400/[0.06] via-transparent to-purple-400/[0.04] p-8 md:p-10">

              <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-cyan-300/70">
                    Explore More
                  </p>

                  <h2 className="mt-3 text-2xl font-semibold text-white md:text-3xl">
                    View my Data Engineering work on GitHub.
                  </h2>
                </div>

                <a
                  href="https://github.com/vykuntakishore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-6 py-3 font-semibold text-black transition duration-300 hover:scale-[1.03] hover:bg-zinc-200"
                >
                  <FaGithub size={20} />
                  Open GitHub
                  <ArrowUpRight size={18} />
                </a>

              </div>

            </section>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}