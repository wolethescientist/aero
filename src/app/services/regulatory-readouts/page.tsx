"use client";

import { motion } from "framer-motion";
import { RefreshCw, Wrench, Settings } from "lucide-react";
import "../service-layout.css";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const } }
};

const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const } }
};

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const } }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] as const } }
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

const listItem = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" as const } }
};

export default function RegulatoryReadoutsPage() {
  return (
    <main>
      <section className="service-detail-hero">
        <div className="service-hero-bg">
          <img 
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2070&auto=format&fit=crop" 
            alt="Aircraft diagnostics" 
            className="service-hero-img" 
          />
          <div className="service-hero-overlay"></div>
        </div>
        <div className="service-hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="service-hero-title"
          >
            Regulatory Readouts
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="service-hero-subtitle"
          >
            Fully certified Approved Maintenance Organization (AMO) audits for routine and highly-critical FDR / CVR regulatory requirements.
          </motion.p>
        </div>
      </section>

      <div className="subservices-container">
        
        {/* Card 1: Annual Maintenance Readouts */}
        <div className="subservice-card">
          <motion.div 
            variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
            className="subservice-info"
          >
            <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-icon">
              <RefreshCw size={36} />
            </motion.div>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-title">Annual Maintenance Readouts</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-desc">
              Operating under strict AMO certificates, ApsaAero provides thousands of fully authorized annual audits. Regulatory bodies require that flight recorders are checked routinely to verify functionality ahead of a potential incident. We rapidly retrieve, parse, and verify the binary data from Flight Data Recorders (FDR), Cockpit Voice Recorders (CVR), and Datalink Recorders (DLR).
            </motion.p>
            <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-list">
              <motion.li variants={listItem}>Certification for a vast array of fixed-wing passenger aircraft and corporate rotary-wing fleets</motion.li>
              <motion.li variants={listItem}>Executing highly detailed parameter validation matrices against expected OEM documentation</motion.li>
              <motion.li variants={listItem}>Issuing fully documented, regulatory-compliant maintenance certificates directly to operations</motion.li>
            </motion.ul>
          </motion.div>
          <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="subservice-image-wrapper">
             <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" alt="Engineer carefully inspecting instrumentation" />
          </motion.div>
        </div>

        {/* Card 2: Initial Installation & Certification */}
        <div className="subservice-card reverse">
          <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="subservice-image-wrapper desktop-first">
             <img src="https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=2070&auto=format&fit=crop" alt="A commercial aircraft stationed idle at the hanger awaiting clearance" />
          </motion.div>
          <motion.div 
            variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
            className="subservice-info"
          >
            <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-icon">
              <Wrench size={36} />
            </motion.div>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-title">Initial Installation & Certification</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-desc">
               Upgrading avionics or installing completely new flight recorders into an aircraft is a major engineering undertaking. The raw data being mapped must match perfectly with the aircraft's control surfaces. Our engineers provide end-to-end support for the initial integration, configuration, and hardware certification of newly installed flight data recorders into the aircraft.
            </motion.p>
            <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-list">
              <motion.li variants={listItem}>Full verification that all required parameters are successfully recorded per certification mandates</motion.li>
              <motion.li variants={listItem}>Executing thorough surface-control sweeps and sensor communication checks</motion.li>
              <motion.li variants={listItem}>Ensuring the OEM specifications map cleanly and securely to human-readable values</motion.li>
            </motion.ul>
          </motion.div>
        </div>

        {/* Card 3: AOG Services */}
        <div className="subservice-card">
          <motion.div 
            variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
            className="subservice-info"
          >
            <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-icon">
              <Settings size={36} />
            </motion.div>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-title">AOG (Aircraft on Ground) Services</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-desc">
              When a mandatory regulatory readout is the only thing keeping an aircraft grounded, hours translate directly to enormous operational costs. When operators declare an "Aircraft on Ground" scenario, time is the single most critical factor. Our ultra-responsive AOG service instantly pauses other tasks to prioritize an extremely rapid turnaround for e-read files sent globally over secure channels.
            </motion.p>
            <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-list">
              <motion.li variants={listItem}>Immediate data intake via secure global transfer networks 24/7/365</motion.li>
              <motion.li variants={listItem}>Expedited priority processing queue superseding standard workflows</motion.li>
              <motion.li variants={listItem}>Facilitating the absolute fastest certified return to service possible without compromising accuracy</motion.li>
            </motion.ul>
          </motion.div>
          <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="subservice-image-wrapper">
             <img src="https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=2070&auto=format&fit=crop" alt="A commercial aircraft stationed idle at the hanger awaiting clearance" />
          </motion.div>
        </div>

      </div>
    </main>
  );
}
