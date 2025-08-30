import { motion } from "framer-motion";

const data = [
  {
    title: "React UI Deployment on AWS with CI/CD",
    desc: "React + FastAPI app with PostgreSQL, containerized using Docker, deployed on AWS EC2 & ECR with CI/CD pipelines.",
    tech: ["React", "AWS", "Docker", "GitHub Actions"],
    link: "https://github.com/MONISH23062004/My-React-App",
  },
  {
    title: "ELT Data Pipeline for Ecommerce Analytics",
    desc: "Data transformation pipeline using dbt, Snowflake for analytics, and GitHub Actions for automation.",
    tech: ["Python", "dbt", "Snowflake", "SQL"],
    link: "https://github.com/MONISH23062004/Data-Analysis-of-ecommerce-sales-using-ELT-pipeline-with-CI-CD-integration",
  },
  {
    title: "Transform Layer for GST & Total Cost in ELT Pipeline",
    desc: "Implemented custom transformations in dbt to calculate GST and total cost, integrated with Snowflake for analytics.",
    tech: ["dbt", "Snowflake", "SQL"],
    link: "https://github.com/MONISH23062004/Transform-layer-in-ELT-Pipeline-for-GST-and-Total-cost-using-DBT-and-snowflake",
  },
  {
    title: "Student Data Management",
    desc: "Secure student data system with CRUD operations, authentication, and admin dashboard.",
    tech: ["ASP.NET Web Forms", "MS SQL"],
    link: "https://github.com/MONISH23062004/Pupil-Portal-using-ASP.NET-Web-Forms-",
  },
  {
    title: "Precision Fabric Printing System",
    desc: "Web + STM32 automation with AI-driven fault detection, ink usage calculation, and real-time alerts.",
    tech: ["ASP.NET", "React", "SQL", "STM32"],
    link: "https://github.com/MONISH23062004/Precision-Automated-Rotary-Fabric-Printing-System",
  },
  {
    title: "Hotel Management System",
    desc: "Desktop application for hotel reservations, billing, and reporting with user-friendly UI.",
    tech: ["Python", "Tkinter", "MySQL/XAMPP"],
    link: "https://github.com/MONISH23062004/Hotel-Management-System-using-Python",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16">
      <h2 className="text-center text-2xl font-bold ">Projects</h2>
      <div className="mx-auto mt-6 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((p, i) => (
          <motion.a
            href={p.link}
            key={p.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 hover:-translate-y-1 hover:border-brand-500/60 hover:shadow-lg transition"
          >
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((techItem, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-semibold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent"
                  >
                    {techItem}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-2 text-slate-300">{p.desc}</p>
            <div className="mt-3 text-sm text-brand-400">View</div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
