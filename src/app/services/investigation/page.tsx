"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Ship, HardDrive, Database } from "lucide-react";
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

export default function InvestigationPage() {
  return (
    <main>
      <section className="service-detail-hero">
        <div className="service-hero-bg">
          <img 
            src="https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=2070&auto=format&fit=crop" 
            alt="Aviation engineering overview" 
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
            Aviation & Marine Investigation
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="service-hero-subtitle"
          >
            Unmatched expertise in memory-level data recovery and independent safety analytics, guiding legal and operational decisions globally.
          </motion.p>
        </div>
      </section>

      <div className="subservices-container">
        
        {/* Card 1: Aviation Accident Investigation */}
        <div className="subservice-card">
          <motion.div 
            variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
            className="subservice-info"
          >
            <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-icon">
              <ShieldAlert size={36} />
            </motion.div>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-title">Aviation Accident Investigation</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-desc">
              Drawing upon decades of collective experience investigating major global aviation disasters alongside international bodies like the NTSB and TSB, ApsaAero offers a profound, uncompromised level of technical support for aviation incidents and high-stakes legal proceedings. We reconstruct the exact sequence of events leading up to an accident using complex trajectory mapping, forensic analysis, and advanced physics-based modeling.
            </motion.p>
            <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-list">
              <motion.li variants={listItem}>Comprehensive technical pilot & engineering support</motion.li>
              <motion.li variants={listItem}>Flight path trajectory mapping and complex 3D physics modeling</motion.li>
              <motion.li variants={listItem}>Specialized CVR (Cockpit Voice Recorder) noise filtering and transcription</motion.li>
              <motion.li variants={listItem}>Completely independent representation tailored for legal & regulatory boards</motion.li>
            </motion.ul>
          </motion.div>
          <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="subservice-image-wrapper">
             <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2070&auto=format&fit=crop" alt="Aviation engine accident investigation detail" />
          </motion.div>
        </div>

        {/* Card 2: Marine Investigation */}
        <div className="subservice-card reverse">
          <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="subservice-image-wrapper desktop-first">
             <img src="https://images.unsplash.com/photo-1493962853295-0fd70327578a?q=80&w=2070&auto=format&fit=crop" alt="Mega container vessel cutting through the ocean" />
          </motion.div>
          <motion.div 
            variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
            className="subservice-info"
          >
            <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-icon">
              <Ship size={36} />
            </motion.div>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-title">Marine Investigation</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-desc">
              ApsaAero has directly adapted its highly exact aerospace data analysis methodologies applied to maritime operations. When a major maritime incident occurs, standard operating logs are deeply insufficient. We provide specialized analytics and scientific extraction of the Voyage Data Recorders (VDRs) to precisely recreate the final moments, translating complex rudder telemetry and hydrodynamic parameters into actionable insights.
            </motion.p>
             <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-list">
              <motion.li variants={listItem}>Voyage Data Recorder (VDR) Deep Extraction & Analysis</motion.li>
              <motion.li variants={listItem}>Charting and graphing of hydro-dynamic vessel parameters over time</motion.li>
              <motion.li variants={listItem}>Precise synchronization with operational environmental data (tides, currents, extreme weather)</motion.li>
              <motion.li variants={listItem}>Damage assessment modeling for collision and grounding events</motion.li>
            </motion.ul>
          </motion.div>
        </div>

        {/* Card 3: Flight Recorder Labs (MARS) */}
        <div className="subservice-card">
          <motion.div 
            variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
            className="subservice-info"
          >
            <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-icon">
              <HardDrive size={36} />
            </motion.div>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-title">Flight Recorder Labs (MARS)</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-desc">
               ApsaAero is recognized as an industry pioneer in the successful recovery of data from severely burned, water-logged, or crash-damaged flight recorders. Utilizing our state-of-the-art Memory Access Retrieval System (MARS), our engineers can physically bypass destroyed memory controller chips. We use advanced microscopic de-soldering strategies to read the pure binary hex data directly from the memory boards, rendering the impossible readable.
            </motion.p>
            <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-list">
              <motion.li variants={listItem}>Chip-off forensic recovery for completely destroyed or submerged recorders</motion.li>
              <motion.li variants={listItem}>Rebuilding damaged internal file systems byte-by-byte</motion.li>
              <motion.li variants={listItem}>Direct binary translation bypassing damaged proprietary interfaces</motion.li>
            </motion.ul>
          </motion.div>
          <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="subservice-image-wrapper">
             <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop" alt="Microelectronic processor and circuit board repair" />
          </motion.div>
        </div>

        {/* Card 4: Replay & Investigation Services */}
        <div className="subservice-card reverse">
          <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="subservice-image-wrapper desktop-first">
             <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2068&auto=format&fit=crop" alt="Server room and robust database storage centers" />
          </motion.div>
          <motion.div 
            variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
            className="subservice-info"
          >
             <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-icon">
               <Database size={36} />
             </motion.div>
             <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-title">Replay & Investigation Services</motion.h2>
             <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-desc">
               In the immediate aftermath of an incident, flight operations and legal teams require authoritative data, separated from conjecture. We offer our highly secure lab environment and world-class analysis experts for immediate post-incident readout services. Our facility securely intakes raw data frames, filters them, and produces perfectly synchronized engineering-unit plots, layered neatly with transcribed CVR audio.
             </motion.p>
             <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-list">
              <motion.li variants={listItem}>Immediate data decryption and decoding via our proprietary datamap libraries</motion.li>
              <motion.li variants={listItem}>Synchronized overlays of flight paths, telemetry, and ATC audio</motion.li>
              <motion.li variants={listItem}>Secure, encrypted delivery of final analysis straight to stakeholders</motion.li>
            </motion.ul>
          </motion.div>
        </div>

      </div>
    </main>
  );
}
