"use client";

import { Activity, Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative gradient at top */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary-light to-transparent opacity-30"></div>

      <div className="container relative z-10">
        <div className="footer-content">
          <div className="flex flex-col items-center justify-center mb-8">
            <div className="brand flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Activity size={24} className="text-primary-light" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">SanjeevaniAI</span>
            </div>
            <span className="version">v1.0 Public Beta</span>
          </div>

          <div className="disclaimer text-center max-w-lg mx-auto mb-10 text-slate-400 leading-relaxed text-sm">
            Advisory system for public health preparedness only.
            <span className="block mt-1">Not a substitute for professional medical advice.</span>
          </div>

          {/* Social Links (Placeholder) */}
          <div className="flex gap-6 mb-12">
            <a href="#" className="social-link"><Twitter size={20} /></a>
            <a href="#" className="social-link"><Github size={20} /></a>
            <a href="#" className="social-link"><Linkedin size={20} /></a>
          </div>

          <div className="copyright text-center pt-8 border-t border-slate-800 text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} SanjeevaniAI Project. All rights reserved.
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          padding: 5rem 0 2rem;
          margin-top: auto;
          background: #0f172a; /* Slate 900 */
        }
        
        .version {
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--primary-light);
          background: rgba(20, 184, 166, 0.1);
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          border: 1px solid rgba(20, 184, 166, 0.2);
        }

        .input-group {
          position: relative;
          max-width: 300px;
          margin: 0 auto;
        }

        .social-link {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94a3b8;
          transition: all 0.2s ease;
        }
        
        .social-link:hover {
          background: rgba(255,255,255,0.1);
          color: white;
          transform: translateY(-2px);
        }
        
        /* Tailwind utility classes replacements if not using full Tailwind */
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .items-center { align-items: center; }
        .justify-center { justify-content: center; }
        .gap-3 { gap: 0.75rem; }
        .gap-6 { gap: 1.5rem; }
        .p-2 { padding: 0.5rem; }
        .pt-8 { padding-top: 2rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-8 { margin-bottom: 2rem; }
        .mb-10 { margin-bottom: 2.5rem; }
        .mb-12 { margin-bottom: 3rem; }
        .mt-1 { margin-top: 0.25rem; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .rounded-xl { border-radius: 0.75rem; }
        .text-2xl { font-size: 1.5rem; }
        .font-bold { font-weight: 700; }
        .tracking-tight { letter-spacing: -0.025em; }
        .text-sm { font-size: 0.875rem; }
        .text-slate-400 { color: #94a3b8; }
        .text-slate-500 { color: #64748b; }
        .text-primary-light { color: var(--primary-light); }
        .bg-primary\/10 { background-color: rgba(20, 184, 166, 0.1); }
        .border-t { border-top-width: 1px; }
        .border-slate-800 { border-color: #1e293b; }
        .absolute { position: absolute; }
        .top-0 { top: 0; }
        .left-0 { left: 0; }
        .right-0 { right: 0; }
        .h-\[1px\] { height: 1px; }
        .opacity-30 { opacity: 0.3; }
        .bg-gradient-to-r { background-image: linear-gradient(to right, var(--tw-gradient-stops)); }
        .from-transparent { --tw-gradient-from: transparent; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to); }
        .via-primary-light { --tw-gradient-to: rgba(204, 251, 241, 0); --tw-gradient-stops: var(--tw-gradient-from), var(--primary-light), var(--tw-gradient-to); }
        .to-transparent { --tw-gradient-to: transparent; }
        
        .block { display: block; }
      `}</style>
    </footer>
  );
}

