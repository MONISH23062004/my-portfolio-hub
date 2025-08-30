import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-16">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
        >
          <h2 className="text-2xl font-bold grad-text">About Me</h2>
          <p className="mt-3 text-slate-300">
            I am Monish, an aspiring Software Developer with expertise in
            Python, C#, and web technologies like React and ASP.NET. I have
            hands-on experience in building full-stack applications, deploying
            solutions on AWS, and implementing CI/CD pipelines using Docker and
            GitHub Actions. I have also worked on ETL pipelines using dbt and
            Snowflake for data transformation and analytics. Passionate about
            problem-solving and innovation, I aim to create efficient and
            scalable solutions while continuously enhancing my technical skills.
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-slate-300 font-bold">
            <li>
              <strong className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                Languages:
              </strong>{" "}
              Python, C#
            </li>
            <li>
              <strong className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                Web Technologies:
              </strong>{" "}
              React, HTML5, CSS3, ASP.NET (Web Forms)
            </li>
            <li>
              <strong className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                Databases & Data Tools:
              </strong>{" "}
              Microsoft SQL Server, PostgreSQL, Snowflake, dbt
            </li>
            <li>
              <strong className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                DevOps & Cloud:
              </strong>{" "}
              Docker, GitHub Actions, AWS (EC2, S3, Elastic Beanstalk, ECR)
            </li>
            <li>
              <strong className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                Tools & IDEs:
              </strong>{" "}
              VS Code, PyCharm, Jupyter Notebook
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
        >
          <h2 className="text-2xl font-bold grad-text">Highlights</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300">
            <li>
              Hands-on experience with AWS services including{" "}
              <strong> EC2, S3, Elastic Beanstalk and ECR </strong> for
              deployment and container image management
            </li>
            <li>
              Proficient in containerizing applications using
              <strong> Docker </strong>and setting up <strong>CI/CD </strong>
              pipelines with <strong>GitHub Actions</strong> for automated
              deployments
            </li>
            <li>
              Built full-stack applications using <strong> React </strong>{" "}
              (frontend), <strong> FastAPI </strong>
              (Python backend), and PostgreSQL
            </li>
            <li>
              Experience in building<strong> ELT pipelines</strong> using{" "}
              <strong>dbt</strong> for data transformation and{" "}
              <strong>Snowflake</strong> for cloud-based analytics
            </li>
            <li>
              Worked with <strong>C# and ASP.NET Web Forms</strong> to develop
              secure form-based applications integrated with{" "}
              <strong>Microsoft SQL Server</strong>
            </li>
            <li>
              Developed desktop-based applications using{" "}
              <strong> Python Tkinter</strong> for GUI functionality
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
