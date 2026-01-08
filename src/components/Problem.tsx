"use client";

import { motion } from "framer-motion";
import { Clock, AlertTriangle, TrendingUp } from "lucide-react";

export default function Problem() {
    const problems = [
        {
            icon: <Clock size={32} />,
            title: "Detection Lag",
            desc: "Current systems rely on laggy hospital data. Outbreaks are often detected 2-3 weeks too late."
        },
        {
            icon: <TrendingUp size={32} />,
            title: "Reactive Response",
            desc: "Hospitals get overwhelmed by patient surges before authorities can mobilize resources."
        },
        {
            icon: <AlertTriangle size={32} />,
            title: "Medicine Shortages",
            desc: "Without prediction, pharmacies run out of critical medicines (ORS, Platelets) during spikes."
        }
    ];

    return (
        <section className="section" id="problem">
            <div className="container">
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-6"
                    >
                        Why Current Methods <span className="text-gradient">Fail</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        style={{ maxWidth: "600px", margin: "0 auto" }}
                    >
                        Traditional disease surveillance is too slow to stop fast-moving outbreaks like Dengue or Cholera.
                    </motion.p>
                </div>

                <div className="grid">
                    {problems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="glass-card problem-card"
                        >
                            <div className="icon-box mb-6">{item.icon}</div>
                            <h3 className="mb-4">{item.title}</h3>
                            <p className="leading-relaxed text-muted">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2.5rem;
          margin-top: 2rem;
        }

        .problem-card {
          padding: 2.5rem;
          /* Background handled by global .glass-card */
        }

        .icon-box {
          display: inline-flex;
          padding: 1rem;
          background: var(--primary-light);
          color: var(--primary);
          border-radius: 1rem;
          margin-bottom: 1.5rem;
          transition: all 0.3s ease;
          box-shadow: 0 4px 10px rgba(0,0,0,0.05);
        }

        .problem-card:hover .icon-box {
          transform: scale(1.1) rotate(5deg);
          background: var(--primary);
          color: white;
          box-shadow: 0 10px 20px var(--primary-glow);
        }
      `}</style>
        </section>
    );
}
