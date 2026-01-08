"use client";

import { motion } from "framer-motion";
import { Activity, ArrowRight, ShieldCheck, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="section hero-section">
      {/* Background - Soft & Clean */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none"></div>
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <div className="container relative z-10">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="badge-pill">
              <span className="badge-dot"></span>
              <span className="badge-text">Live Outbreak Monitoring System</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hero-title mb-6"
          >
            Detect Disease Outbreaks <br />
            <span className="text-gradient">Before Hospitals Fill Up</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hero-subtitle mb-10"
          >
            SanjeevaniAI harnesses real-time community signals via SMS and WhatsApp to
            predict outbreaks and medicine shortages <span className="font-semibold text-main">days in advance</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="actions"
          >
            <button className="btn btn-primary">
              Report Symptoms
              <ArrowRight size={18} style={{ marginLeft: "8px" }} />
            </button>
            <button className="btn btn-secondary">
              <PlayCircle size={20} style={{ marginRight: "8px" }} />
              See How It Works
            </button>
          </motion.div>

          {/* Stats / Trust Badges - Fixed Alignment */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="trust-bar"
          >
            <div className="trust-item">
              <ShieldCheck size={18} className="text-teal-600" />
              <span>Trusted by Public Health Depts</span>
            </div>
            <div className="divider"></div>
            <div className="trust-item">
              <Activity size={18} className="text-rose-500" />
              <span>94% Prediction Accuracy</span>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          min-height: 85vh; /* Slightly reduced to keep content higher */
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          position: relative;
          padding-top: 80px;
          padding-bottom: 40px;
        }

        .hero-content {
          max-width: 900px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* Badge Pill */
        .badge-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          background: white;
          border: 1px solid var(--border);
          padding: 0.5rem 1rem;
          border-radius: 100px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.02);
          margin-bottom: 2.5rem;
        }

        .badge-dot {
          width: 6px;
          height: 6px;
          background-color: #ef4444;
          border-radius: 50%;
          box-shadow: 0 0 0 2px #fee2e2;
          animation: pulse 2s infinite;
        }

        .badge-text {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          letter-spacing: 0.02em;
          text-transform: uppercase;
        }

        /* Typography */
        .hero-title {
          font-size: 4rem; /* Bigger impact */
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.04em;
          color: var(--text-main);
          margin-bottom: 1.5rem;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--text-muted);
          line-height: 1.6;
          max-width: 600px; /* Tighter width for readability */
        }

        .text-main { color: var(--text-main); }
        .font-semibold { font-weight: 600; }

        .text-gradient {
            background: linear-gradient(135deg, #0f766e 0%, #0891b2 100%); /* Deep Teal to Cyan */
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        /* Actions/Buttons */
        .actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.25rem;
          margin-bottom: 3.5rem;
          margin-top: 1rem;
        }

        .btn-secondary {
          background: white;
          color: var(--text-main);
          border: 1px solid #e2e8f0;
          box-shadow: 0 1px 2px rgba(0,0,0,0.02);
        }
        
        .btn-secondary:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
          transform: translateY(-1px);
        }

        /* Trust Bar */
        .trust-bar {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem; /* Tighter gap */
          padding: 0.75rem 1.5rem;
          background: rgba(255, 255, 255, 0.5);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(226, 232, 240, 0.6);
          border-radius: 100px;
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-muted);
        }
        
        .divider {
          width: 3px;
          height: 3px;
          background: #cbd5e1;
          border-radius: 50%;
        }

        .text-teal-600 { color: #0d9488; }
        .text-rose-500 { color: #f43f5e; }

        /* Backgrounds */
        .blob {
          position: absolute;
          filter: blur(100px);
          z-index: 0;
          opacity: 0.3;
          border-radius: 50%;
          pointer-events: none;
        }

        .blob-1 {
          top: -20%;
          left: -10%;
          width: 800px;
          height: 800px;
          background: #ccfbf1; /* Teal 100 */
        }

        .blob-2 {
          bottom: -10%;
          right: -10%;
          width: 600px;
          height: 600px;
          background: #ffdfe4; /* Rose 100 */
        }

        .bg-grid-pattern {
           background-image: linear-gradient(#0f172a 1px, transparent 1px),
          linear-gradient(to right, #0f172a 1px, transparent 1px);
          background-size: 40px 40px;
        }

        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
          70% { box-shadow: 0 0 0 5px rgba(239, 68, 68, 0); }
          100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 2.75rem; }
          .actions { flex-direction: column; gap: 1rem; width: 100%; padding: 0 1rem; }
          .btn { width: 100%; }
          .trust-bar { flex-direction: column; gap: 0.75rem; background: none; border: none; backdrop-filter: none; }
          .divider { display: none; }
        }
      `}</style>
    </section>
  );
}

