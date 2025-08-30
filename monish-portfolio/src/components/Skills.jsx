import { motion } from "framer-motion";

const items = [
  "Python",
  "C#",
  "React",
  "HTML5",
  "ASP.NET Web Forms",
  "JavaScript",
  "SQL Server",
  "PostgreSQL",
  "Snowflake",
  "dbt",
  "Docker",
  "GitHub Actions",
  "AWS (EC2, S3, Elastic Beanstalk, ECR)",
];

export default function Skills() {
  return (
    <section id="skills" className="py-16">
      <h2 className="text-center text-2xl font-bold">Skills</h2>
      <div className="mx-auto mt-6 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {items.map((s, i) => (
          <motion.div
            key={s}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.03 }}
            className="rounded-2xl border border-slate-800 bg-slate-900/40 px-3 py-2 text-center text-sm font-bold"
          >
            {s}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
