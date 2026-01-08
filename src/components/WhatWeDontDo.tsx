"use client";

import { ShieldAlert } from "lucide-react";

export default function WhatWeDontDo() {
    const points = [
        "We provide advisory signals, NOT medical diagnoses.",
        "We simplify data for preparedness, NOT individual prescriptions.",
        "We support public health, NOT replace doctor consultations."
    ];

    return (
        <section className="section bg-soft">
            <div className="container">
                <div className="disclaimer-container">
                    <div className="icon-header">
                        <ShieldAlert size={40} className="text-accent" />
                    </div>

                    <h2 className="mb-6">System Scope & Compliance</h2>

                    <div className="points-list">
                        {points.map((text, index) => (
                            <div key={index} className="point-row">
                                <span className="bullet">•</span>
                                <span>{text}</span>
                            </div>
                        ))}
                    </div>

                    <div className="advisory-badge mt-8">
                        Public Health Advisory Only
                    </div>
                </div>
            </div>

            <style jsx>{`
        .bg-soft {
          /* background: #fff1f2; Rose 50 */
        }

        .disclaimer-container {
          background: white;
          border-radius: 2rem;
          padding: 4rem 2rem;
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          border: 1px solid var(--border);
          position: relative;
          overflow: hidden;
        }

        .disclaimer-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 6px;
          background: linear-gradient(90deg, var(--accent), var(--secondary));
        }

        .text-accent { color: var(--accent); }

        .icon-header {
          width: 5rem;
          height: 5rem;
          background: var(--accent-soft);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
        }
        
        .points-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          font-size: 1.125rem;
          color: var(--text-muted);
          max-width: 600px;
          margin: 0 auto;
          text-align: left;
        }

        .point-row {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .bullet {
          color: var(--accent);
          font-weight: bold;
          font-size: 1.5rem;
          line-height: 1;
        }

        .advisory-badge {
          display: inline-block;
          background: var(--text-main);
          color: white;
          padding: 0.5rem 1.5rem;
          border-radius: 2rem;
          font-size: 0.875rem;
          font-weight: 600;
          opacity: 0.9;
        }
      `}</style>
        </section>
    );
}
