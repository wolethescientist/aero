"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Target, Globe } from "lucide-react";
import "./about.css";

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-bg">
          <img 
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop" 
            alt="Commercial airliner in the sky" 
            className="about-hero-img" 
          />
          <div className="about-hero-overlay"></div>
        </div>
        <div className="about-hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="about-title"
          >
            About ApsaAero LLC
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="about-subtitle"
          >
            Setting the global standard for definitive safety analytics, independent hardware recovery, and technical expertise in the aerospace and maritime sectors.
          </motion.p>
        </div>
      </section>

      <section className="about-story section-wrapper">
        <div className="story-grid">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="story-text"
          >
            <h2>Our Mission</h2>
            <p>
              Founded on the principles of absolute accuracy and uncompromised integrity, ApsaAero LLC was established to bridge the gap between rapidly advancing data recording technology and the human expertise required to decipher it.
            </p>
            <p>
              Whether it involves extracting binary parameters from a severely compromised Flight Data Recorder via our MARS system, or providing independent visualization support for a complex maritime incident, our core mission remains identical: <strong>To illuminate the truth behind the data.</strong>
            </p>
            <p>
              Today, operators rely heavily on our proprietary web-based Lumina software suite to proactively monitor fleet trends, thereby preventing incidents before they occur.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="story-image-wrapper"
          >
            <img 
              src="https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?q=80&w=2067&auto=format&fit=crop" 
              alt="Professional engineers working together" 
              className="story-image"
            />
          </motion.div>
        </div>
      </section>

      <section className="values-section">
        <div className="section-wrapper">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="values-header"
          >
            <span className="values-label">What Drives Us</span>
            <h2 className="values-title">Our Core Values</h2>
            <p className="values-subtitle">The principles that define every investigation, every analysis, and every line of code we deliver.</p>
          </motion.div>

          <div className="values-timeline">
            
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="value-item"
            >
              <div className="value-number">01</div>
              <div className="value-accent"></div>
              <div className="value-content">
                <div className="value-icon-modern"><ShieldCheck size={28} /></div>
                <h3>Uncompromised Integrity</h3>
                <p>We provide completely independent, scientifically objective data analysis. Our conclusions are driven entirely by facts extracted directly from the recorded hardware — never influenced by external pressures.</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="value-item"
            >
              <div className="value-number">02</div>
              <div className="value-accent"></div>
              <div className="value-content">
                <div className="value-icon-modern"><Target size={28} /></div>
                <h3>Precision & Accuracy</h3>
                <p>From micro-soldering memory chips to developing high-fidelity 3D incident reconstructions, we understand that our analysis often carries profound legal and safety implications. Every data point matters.</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="value-item"
            >
              <div className="value-number">03</div>
              <div className="value-accent"></div>
              <div className="value-content">
                <div className="value-icon-modern"><Globe size={28} /></div>
                <h3>Global Readiness</h3>
                <p>Aviation and maritime safety is a 24/7 global endeavor. With AOG services and rapid response capabilities, our experts are prepared to support investigations worldwide without delay.</p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </main>
  );
}
