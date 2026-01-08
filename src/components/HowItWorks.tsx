"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Cpu, BellRing, X, ArrowRight, CheckCircle, Database, Shield } from "lucide-react";

export default function HowItWorks() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const steps = [
    {
      id: 1,
      icon: <MessageSquare size={28} />,
      title: "Community Signals",
      desc: "People report symptoms via anonymized WhatsApp and SMS messages.",
      details: {
        heading: "Crowdsourced Health Data",
        content: "We aggregate thousands of anonymous reports daily through secure WhatsApp chatbots and SMS lines. This creates a real-time heat map of symptoms before patients even visit a clinic.",
        features: ["Anonymous Reporting", "WhatsApp & SMS Integration", "Geo-tagged Data Points"]
      }
    },
    {
      id: 2,
      icon: <Cpu size={28} />,
      title: "AI Analysis",
      desc: "SanjeevaniAI processes this data in real-time to detect abnormal spikes.",
      details: {
        heading: "Predictive Modeling",
        content: "Our Transformer-based models analyze symptom velocity and geospatial patterns to differentiate between normal seasonal flu and potential outbreak clusters like Dengue or Cholera.",
        features: ["Real-time Anomaly Detection", "Epidemiological Forecasting", "False Positive Filtering"]
      }
    },
    {
      id: 3,
      icon: <BellRing size={28} />,
      title: "Early Warning",
      desc: "Hospitals and pharmacies receive alerts 3-5 days before the surge.",
      details: {
        heading: "Actionable Intelligence",
        content: "Public health officials and hospital administrators receive automated alerts with predicted caseloads, allowing them to stock up on medicines (ORS, Platelets) and mobilize staff.",
        features: ["Hospital Capacity Alerts", "Pharmacy Stock Recommendations", "3-5 Day Lead Time"]
      }
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="mb-4">How It Works</h2>
          <p className="subtitle">Click on any step to explore the technology behind it.</p>
        </div>

        <div className="steps-wrapper">
          {/* Connecting Line (Desktop) */}
          <div className="connecting-line"></div>

          <div className="steps-grid">
            {steps.map((step) => (
              <motion.div
                layoutId={`card-container-${step.id}`}
                key={step.id}
                onClick={() => setSelectedId(step.id)}
                className="step-item"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div layoutId={`card-icon-${step.id}`} className="step-icon">
                  {step.icon}
                  <div className="step-badge">{step.id}</div>
                </motion.div>
                <motion.h3 layoutId={`card-title-${step.id}`} className="mb-3">{step.title}</motion.h3>
                <motion.p layoutId={`card-desc-${step.id}`}>{step.desc}</motion.p>

                <motion.div
                  className="learn-more-btn"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  Learn more
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {selectedId && (
            <Modal selectedId={selectedId} setSelectedId={setSelectedId} steps={steps} />
          )}
        </AnimatePresence>
      </div>

      <style jsx>{`
        .subtitle {
          color: var(--text-muted);
          margin: 0 auto;
          max-width: 600px;
        }

        .steps-wrapper {
          position: relative;
          max-width: 1000px;
          margin: 4rem auto 0;
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          position: relative;
          z-index: 2;
        }

        .connecting-line {
          position: absolute;
          top: 3rem; 
          left: 15%;
          right: 15%;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--primary-light) 20%, var(--primary-light) 80%, transparent);
          z-index: 1;
        }

        .step-item {
          text-align: center;
          padding: 2rem 1.5rem;
          background: rgba(255,255,255,0.01); /* Transparent for hit area */
          border-radius: 1.5rem;
          cursor: pointer;
          transition: background 0.3s ease;
        }
        
        .step-item:hover {
            background: rgba(255,255,255,0.5);
        }

        .step-icon {
          width: 6rem;
          height: 6rem;
          background: white;
          border: 1px solid var(--border);
          border-radius: 2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          position: relative;
          color: var(--primary);
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
        }

        .step-badge {
          position: absolute;
          top: -10px;
          right: -10px;
          width: 2rem;
          height: 2rem;
          background: var(--secondary);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.875rem;
          border: 3px solid white;
        }
        
        .learn-more-btn {
            margin-top: 1rem;
            font-size: 0.875rem;
            color: var(--primary);
            font-weight: 600;
        }
        
        @media (max-width: 768px) {
          .steps-grid {
            grid-template-columns: 1fr;
            gap: 4rem;
          }
          .connecting-line {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}

import { createPortal } from "react-dom";
import { useEffect } from "react";

function Modal({ selectedId, setSelectedId, steps }: { selectedId: number; setSelectedId: (id: number | null) => void; steps: any[] }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  if (typeof document === "undefined") return null;

  return createPortal(
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="overlay"
        onClick={() => setSelectedId(null)}
      />
      <div className="modal-container">
        {steps.map((step) => (
          step.id === selectedId && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
              key={step.id}
              className="modal"
            >
              <button className="close-btn" onClick={() => setSelectedId(null)}>
                <X size={24} />
              </button>

              <div className="modal-header">
                <motion.div className="modal-icon">
                  {step.icon}
                </motion.div>
                <div className="modal-title-box">
                  <motion.h3 className="modal-title">{step.title}</motion.h3>
                  <motion.p className="modal-subtitle">{step.desc}</motion.p>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="modal-content"
              >
                <h4>{step.details.heading}</h4>
                <p className="content-text">{step.details.content}</p>

                <div className="features-list">
                  {step.details.features.map((feature: string, i: number) => (
                    <div key={i} className="feature-item">
                      <CheckCircle size={16} className="text-secondary" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )
        ))}
      </div>

    </>,
    document.body
  );
}
