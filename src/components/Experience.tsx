"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const experiences = [
  {
    company: "Koantek",
    role: "Data Engineer",
    period: "Jun 2025 – Present",
    location: "Illinois, United States · Remote",
    dotClass: "bg-blue-400",
    logo: "/koantek-logo.png",

    bullets: [
      "Built Azure Databricks and Azure Synapse pipelines on ADLS Gen2 that bring 15+ enterprise source feeds into analytics-ready and AI/ML-ready datasets.",

      "Reduced unnecessary full-data reprocessing by about 30% by moving recurring pipelines to incremental loads using PySpark and Delta Lake.",

      "Built reusable, feature-ready datasets for AI/ML teams by combining multiple sources and applying business rules in PySpark.",

      "Reduced downstream data issues by adding 15+ automated data-quality checks for nulls, duplicates, schema changes, and record counts before data reached analytics and ML users.",

      "Cut Databricks deployment time from roughly half a day to under 30 minutes by automating validation and releases with Azure DevOps CI/CD.",
    ],

    skills: [
      "Azure Databricks",
      "PySpark",
      "Delta Lake",
      "ADLS Gen2",
      "Azure Synapse",
      "Azure DevOps",
      "CI/CD",
      "Data Quality",
      "AI / ML Datasets",
    ],
  },

  {
    company: "EXL",
    role: "Data Analyst",
    period: "Sep 2024 – Mar 2025",
    location: "Glassboro, New Jersey · Remote",
    dotClass: "bg-cyan-400",
    logo: "/exl-logo.png",

    bullets: [
      "Reduced weekly client report preparation from 2 days to under 4 hours by building reusable Databricks SQL workflows that cleaned, joined, and summarized data from 3 source tables.",

      "Delivered 6 Power BI dashboards used by 40+ client managers with star-schema models, DAX week-over-week measures, and row-level security by region.",

      "Improved dashboard refresh reliability to 98% on-time delivery by building curated reporting tables in Azure Databricks on ADLS.",

      "Supported daily reporting and resolved 15+ ad hoc requests per month by monitoring Azure Data Factory loads and coordinating fixes with engineering and BI teams.",
    ],

    skills: [
      "Databricks SQL",
      "Power BI",
      "DAX",
      "Star Schema",
      "Azure Data Factory",
      "ADLS",
      "Row-Level Security",
      "Reporting",
    ],
  },

  {
    company: "LTIMindtree",
    role: "Data Analyst",
    period: "Feb 2022 – Jul 2023",
    location: "Hyderabad, Telangana, India · On-site",
    dotClass: "bg-purple-400",
    logo: "/ltimindtree-logo.png",

    bullets: [
      "Collected, cleaned, and transformed large datasets using SQL, Python, PySpark, and Spark SQL for analytics and reporting.",

      "Built Apache Spark ETL workflows that consolidated data from multiple source systems into centralized reporting datasets.",

      "Developed and maintained 10+ Power BI dashboards for business KPIs and operational metrics, reducing manual reporting effort by 40%.",
    ],

    skills: [
      "Python",
      "SQL",
      "PySpark",
      "Spark SQL",
      "Apache Spark",
      "Power BI",
      "ETL",
    ],
  },

  {
    company: "Aadhyaa Skills Research and Development",
    role: "Summer Intern",
    period: "Jun 2021 – Jul 2021",
    location: "Chennai, Tamil Nadu, India · Hybrid",
    dotClass: "bg-zinc-500",
    logo: "/aadhya-logo.jpeg",

    bullets: [
      "Worked with NI LabVIEW for sensor data acquisition, monitoring, automation, and data logging using NI DAQ hardware.",

      "Built and tested Virtual Instruments for sensor calibration, signal visualization, validation, and measurement analysis.",

      "Gained exposure to signal conditioning, machine vision, image processing, and basic machine learning concepts.",
    ],

    skills: [
      "NI LabVIEW",
      "NI DAQ",
      "Data Acquisition",
      "Signal Processing",
      "Sensor Validation",
    ],
  },

  {
    company: "Tessolve",
    role: "Intern",
    period: "Jun 2021",
    location: "Tadepalli, Andhra Pradesh, India · Remote",
    dotClass: "bg-zinc-600",
    logo: "/tessolve-logo.png",

    bullets: [
      "Completed hands-on training in Embedded Systems, IoT, and Industrial Automation.",

      "Worked with sensor interfacing, data acquisition, monitoring, and connected-device concepts used in automation systems.",

      "Built an understanding of how hardware, sensors, communication, software, and control systems work together in real-world applications.",
    ],

    skills: [
      "Embedded Systems",
      "IoT",
      "Industrial Automation",
      "Sensor Interfacing",
      "Data Acquisition",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="portfolio-section w-full max-w-full overflow-x-hidden px-6 py-20 md:px-12 md:py-24 lg:px-20"
    >
      <div className="mx-auto w-full min-w-0 max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: false,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
            Experience
          </p>

          <h2 className="mt-6 text-3xl font-bold text-white md:text-5xl">
            Professional Journey
          </h2>

          <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-400 md:text-lg">
            Experience across Data Engineering, analytics, Databricks,
            PySpark, Delta Lake, Azure cloud platforms, Power BI,
            ETL/ELT pipelines, data quality, and AI-ready datasets.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-14">

          <div className="absolute left-[7px] top-2 hidden h-full w-px bg-white/10 md:block" />

          <div className="space-y-10">

            {experiences.map((experience, index) => (
              <motion.div
                key={`${experience.company}-${experience.period}`}
                initial={{
                  opacity: 0,
                  y: 55,
                  scale: 0.98,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                viewport={{
                  once: false,
                  amount: 0.12,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative md:pl-12"
              >

                {/* Timeline Dot */}
                <div
                  className={`absolute left-0 top-3 hidden h-4 w-4 rounded-full border-4 border-[#05070b] md:block ${experience.dotClass}`}
                />

                <motion.div
                  whileHover={{
                    y: -4,
                    scale: 1.004,
                  }}
                  transition={{
                    duration: 0.22,
                    ease: "easeOut",
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#080b11]/70 p-6 backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/[0.035] md:p-8"
                >

                  {/* Soft Glow */}
                  <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-white/[0.025] blur-3xl" />

                  <div className="relative z-10 flex flex-col gap-7 md:flex-row md:items-start md:justify-between">

                    {/* Logo + Company */}
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                      <div className="flex h-28 w-36 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white p-2 md:h-32 md:w-44">

                        <Image
                          src={experience.logo}
                          alt={`${experience.company} logo`}
                          width={180}
                          height={120}
                          className="max-h-24 max-w-[96%] object-contain md:max-h-28"
                        />

                      </div>

                      <div className="min-w-0">

                        <h3 className="break-words text-2xl font-semibold text-white md:text-3xl">
                          {experience.company}
                        </h3>

                        <p className="mt-2 text-lg text-zinc-400">
                          {experience.role}
                        </p>

                      </div>

                    </div>

                    {/* Date + Location */}
                    <div className="md:max-w-[250px] md:text-right">

                      <p className="text-sm font-medium text-zinc-300">
                        {experience.period}
                      </p>

                      <p className="mt-2 text-sm leading-6 text-zinc-600">
                        {experience.location}
                      </p>

                    </div>

                  </div>

                  {/* Responsibilities */}
                  <ul className="relative z-10 mt-8 space-y-3 leading-7 text-zinc-400">

                    {experience.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3"
                      >
                        <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600" />

                        <span>
                          {bullet}
                        </span>
                      </li>
                    ))}

                  </ul>

                  {/* Skills */}
                  {experience.skills.length > 0 && (
                    <div className="relative z-10 mt-7 flex flex-wrap gap-2">

                      {experience.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-xs text-zinc-400 transition duration-200 hover:border-white/20 hover:text-zinc-200"
                        >
                          {skill}
                        </span>
                      ))}

                    </div>
                  )}

                </motion.div>

              </motion.div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}