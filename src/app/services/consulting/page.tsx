"use client";

import { motion } from "framer-motion";
import { Users, BookOpen, Clock } from "lucide-react";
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

export default function ConsultingPage() {
  return (
    <main>
      <section className="service-detail-hero">
        <div className="service-hero-bg">
          <img 
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084&auto=format&fit=crop" 
            alt="Consultants reviewing analytics in a meeting room" 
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
            SME Days & Consulting
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="service-hero-subtitle"
          >
            Gain direct, on-demand access to our dedicated technical pilots, performance analysts, and aerospace engineers to augment your internal safety structure.
          </motion.p>
        </div>
      </section>

      <div className="subservices-container">
        
        {/* Card 1: SME Days */}
        <div className="subservice-card">
          <motion.div 
            variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
            className="subservice-info"
          >
            <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-icon">
              <Users size={36} />
            </motion.div>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-title">Dedicated SME (Subject Matter Expert) Days</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-desc">
              Instead of placing the entire burden of highly complex data analysis on internal safety teams, ApsaAero allows you to proactively purchase "SME Days" to augment your long-term capacity. When you hit a sudden bottleneck, face a completely novel reporting requirement, or need to run deep statistical risk analyses across the fleet, you can instantly assign our high-level engineers and technical pilots to your organization on an as-needed framework.
            </motion.p>
            <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-list">
              <motion.li variants={listItem}>Flexibly deploy aerospace, marine, and software engineers to ongoing internal projects seamlessly</motion.li>
              <motion.li variants={listItem}>Collaborate closely with technical pilots for objective flight phase analysis separated from crew discipline</motion.li>
              <motion.li variants={listItem}>Completely eliminate the massive overhead costs of maintaining full-time niche experts internally</motion.li>
            </motion.ul>
          </motion.div>
          <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="subservice-image-wrapper">
             <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" alt="Professionals discussing data strategy and implementation details over laptops" />
          </motion.div>
        </div>

        {/* Card 2: Policy & FOQA Framework Consulting */}
        <div className="subservice-card reverse">
          <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="subservice-image-wrapper desktop-first">
             <img src="https://images.unsplash.com/photo-1504384308090-c89971002875?q=80&w=2070&auto=format&fit=crop" alt="Reviewing safety policy and framework documents physically" />
          </motion.div>
          <motion.div 
            variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
            className="subservice-info"
          >
            <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-icon">
              <BookOpen size={36} />
            </motion.div>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-title">Policy & FOQA Framework Consulting</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-desc">
              Starting a Flight Data Monitoring network from the ground up requires navigating intensely complex regulatory environments, privacy laws, and powerful pilot union agreements. We act as objective guides, relying on years of global rollout experience. We assist directly with FOQA document creation, event definition threshold tuning, and organizational safety policy rollouts.
            </motion.p>
             <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-list">
              <motion.li variants={listItem}>Advising safely on gatekeeper privacy policies between unions and management</motion.li>
              <motion.li variants={listItem}>Scientific tuning of event thresholds to eliminate false positives and alert fatigue</motion.li>
              <motion.li variants={listItem}>Creating robust Standard Operating Procedures (SOPs) for data handling and secure transfer</motion.li>
            </motion.ul>
          </motion.div>
        </div>

        {/* Card 3: Rapid Event Diagnosis */}
        <div className="subservice-card">
          <motion.div 
            variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
            className="subservice-info"
          >
            <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-icon">
              <Clock size={36} />
            </motion.div>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-title">Rapid Event Diagnosis</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-desc">
              When an anomalous safety event triggers an alert manually or automatically, it may require highly specialized physics modelling or obscure proprietary datamap interpretation to decipher. SME time can be rapidly allocated to analyze the specific flight snapshot in Lumina, returning an authoritative, unbiased determination back to your flight ops team within hours.
            </motion.p>
             <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-list">
              <motion.li variants={listItem}>Immediate escalation pathways for critical, unexplained telemetry behaviors</motion.li>
              <motion.li variants={listItem}>Bridging the gap between software alerts and actual physical risk factors</motion.li>
              <motion.li variants={listItem}>Providing high-fidelity readouts confirming exactly what occurred during the specific aircraft event</motion.li>
            </motion.ul>
          </motion.div>
          <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="subservice-image-wrapper">
             <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="Rapid response data analytics interpretation" />
          </motion.div>
        </div>

      </div>
    </main>
  );
}
