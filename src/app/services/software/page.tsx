"use client";

import { motion } from "framer-motion";
import { CloudCog, BarChart3, MonitorPlay, Activity } from "lucide-react";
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

export default function SoftwarePage() {
  return (
    <main>
      <section className="service-detail-hero">
        <div className="service-hero-bg">
          <img 
            src="https://images.unsplash.com/photo-1601597111158-2fceff292cdc?q=80&w=2070&auto=format&fit=crop" 
            alt="Data analytics screen map" 
            className="service-hero-img" 
          />
          <div className="service-hero-overlay" style={{ background: "linear-gradient(to bottom right, rgba(0, 86, 179, 0.9) 0%, rgba(15, 23, 42, 0.7) 100%)" }}></div>
        </div>
        <div className="service-hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="service-hero-title"
          >
            Flight Data Software (Lumina)
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="service-hero-subtitle"
          >
            The industry's most powerful and responsive software suite designed for modern FDM, FOQA, and 3D flight rendering.
          </motion.p>
        </div>
      </section>

      <div className="subservices-container">
        
        {/* Card 1: lumina|fda */}
        <div className="subservice-card">
          <motion.div 
            variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
            className="subservice-info"
          >
            <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-icon">
              <CloudCog size={36} />
            </motion.div>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-title">lumina|fda (FDM / FOQA)</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-desc">
              Meet our flagship web-based flight data monitoring platform. Frustrated by legacy software that takes hours to process a single event change? Utilizing a deeply optimized modern database architecture, <strong>lumina|fda</strong> allows safety teams to query tens of thousands of completed flights retroactively in mere seconds. No more waiting for overnight reprocessing—results are immediate, clear, and highly actionable.
            </motion.p>
            <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-list">
              <motion.li variants={listItem}>Intuitive user interfaces allowing safety managers to define custom events visually, avoiding code</motion.li>
              <motion.li variants={listItem}>Real-time highly customizable statistical dashboards tracking specific fleet risks (e.g. Unstable Approaches)</motion.li>
              <motion.li variants={listItem}>Automated wireless data transfer system compatibility directly from the aircraft gate via QAR</motion.li>
              <motion.li variants={listItem}>Automated pilot gating systems for anonymous reporting</motion.li>
            </motion.ul>
          </motion.div>
          <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="subservice-image-wrapper">
             <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="Web application showing clear dashboards and data points on a screen" />
          </motion.div>
        </div>

        {/* Card 2: lumina|2d */}
        <div className="subservice-card reverse">
          <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="subservice-image-wrapper desktop-first">
             <img src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2076&auto=format&fit=crop" alt="Detailed charting graphs analyzing peaks and valleys of data" />
          </motion.div>
          <motion.div 
            variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
            className="subservice-info"
          >
            <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-icon">
              <BarChart3 size={36} />
            </motion.div>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-title">lumina|2d</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-desc">
              When an anomalous event triggers, investigators need the ability to dive deeper into the microscopic telemetry of the flight. <strong>lumina|2d</strong> is the plot and tabular viewing environment of choice for air safety investigators globally. The software connects directly to raw flight data sources (ARINC 717, CSV files, and ADS-B data) and translates complex binary codes into human-readable engineering unit graphs beautifully.
            </motion.p>
            <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-list">
              <motion.li variants={listItem}>Instant overlay of multiple flight parameters into customizable graphs</motion.li>
              <motion.li variants={listItem}>Synchronized map tracing alongside the parameter plotter for visual context</motion.li>
              <motion.li variants={listItem}>Fast zooming, panning, and micro-second data inspection capabilities</motion.li>
            </motion.ul>
          </motion.div>
        </div>

        {/* Card 3: lumina|3d */}
        <div className="subservice-card">
          <motion.div 
            variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
            className="subservice-info"
          >
            <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-icon">
              <MonitorPlay size={36} />
            </motion.div>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-title">lumina|3d</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-desc">
              Move beyond spreadsheets with an unparalleled, high-fidelity 3D incident animation environment. Driven purely by recorded hardware data, <strong>lumina|3d</strong> recreates flights precisely within advanced rendering engines like Cesium or X-Plane. The software injects the specific aircraft model alongside realistically mapped Earth terrain, placing the viewer inside the virtual cockpit to watch perfectly replicated OEM gauge instrumentation react exactly as it did during the real event.
            </motion.p>
            <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-list">
              <motion.li variants={listItem}>Photorealistic virtual environments generated directly from flight data hardware inputs</motion.li>
              <motion.li variants={listItem}>Exterior pursuit camera views and exact internal HUD replicas</motion.li>
              <motion.li variants={listItem}>Calculates visual positioning for accurate shadowing and realistic sun angles</motion.li>
            </motion.ul>
          </motion.div>
          <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="subservice-image-wrapper">
             <img src="https://images.unsplash.com/photo-1628126235206-5260b9ea6441?q=80&w=2070&auto=format&fit=crop" alt="High fidelity flight rendering dashboard" />
          </motion.div>
        </div>

        {/* Card 4: lumina|E3 */}
        <div className="subservice-card reverse">
          <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="subservice-image-wrapper desktop-first">
             <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop" alt="Airliner wing flying smoothly through a beautiful sunset, emphasizing fuel efficiency" />
          </motion.div>
          <motion.div 
            variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
            className="subservice-info"
          >
            <motion.div variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-icon">
              <Activity size={36} />
            </motion.div>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-title">lumina|E3 (Fuel Efficiency)</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-desc">
              Flight safety goes hand-in-hand with sustainability and operational efficiency. <strong>lumina|E3</strong> is an advanced monitoring module dedicated to reducing operating costs and lowering the corporate carbon footprint. It analyzes entire operations to identify specific, recurring flight phases where fuel was unnecessarily consumed—pinpointing actionable corrections without compromising flight safety.
            </motion.p>
            <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="subservice-list">
              <motion.li variants={listItem}>Detailed analysis of APU (Auxiliary Power Unit) usage on ground operations</motion.li>
              <motion.li variants={listItem}>Monitoring and reporting on single-engine taxi adherence operations</motion.li>
              <motion.li variants={listItem}>Profiling altitude steps, continuous descent approaches, and idle thrust metrics</motion.li>
              <motion.li variants={listItem}>Delivering direct Return on Investment (ROI) to operations by slashing fuel waste</motion.li>
            </motion.ul>
          </motion.div>
        </div>

      </div>
    </main>
  );
}
