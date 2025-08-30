import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

      const res = await fetch(`${API_URL}/send-contact/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("✅ Message sent successfully!");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        // Show detailed error from backend if available
        if (data.twilio_error) {
          setStatus(
            `❌ WhatsApp error: ${data.twilio_error.error || "Unknown error"}`
          );
        } else if (data.detail) {
          setStatus(`❌ ${data.detail}`);
        } else {
          setStatus(`❌ ${data.message || "Failed to send message"}`);
        }
      }
    } catch (error) {
      console.error(error);
      setStatus(`❌ Error sending message: ${error.message || error}`);
    }
  };

  return (
    <section id="contact" className="py-16">
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
        <h2 className="text-2xl font-bold">Contact</h2>
        <p className="mt-2 text-slate-300">
          Let’s build something great together.
        </p>

        <motion.form
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-4 grid gap-3"
          onSubmit={handleSubmit}
        >
          <input
            className="rounded-xl bg-slate-950/60 p-3 outline-none ring-brand-500/40 focus:ring-2"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            className="rounded-xl bg-slate-950/60 p-3 outline-none ring-brand-500/40 focus:ring-2"
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            className="h-32 rounded-xl bg-slate-950/60 p-3 outline-none ring-brand-500/40 focus:ring-2"
            placeholder="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <button
            disabled={status === "Sending..."}
            className="rounded-2xl bg-brand-500 px-5 py-3 font-semibold text-white hover:bg-brand-600 transition disabled:opacity-50"
          >
            {status === "Sending..." ? "Sending..." : "Send"}
          </button>
        </motion.form>

        {status && <p className="mt-2 text-sm text-slate-300">{status}</p>}

        <div className="mt-4 text-sm text-slate-400">
          Or email:{" "}
          <a
            className="text-brand-400 hover:underline"
            href="mailto:monishstt@gmail.com"
          >
            monishstt@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
