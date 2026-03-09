"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronRight, Activity, HardDrive, Ship, PlaneTakeoff, PlayCircle, ShieldCheck } from "lucide-react";
import "./home.css";

export default function Home() {
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 500], [0, 150]);
  const opacityHero = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <main className="main-content">
      {/* Dynamic Hero Section */}
      <section className="hero">
        <motion.div 
          className="hero-background" 
          style={{ y: yHero, opacity: opacityHero }}
        >
          <img
            src="https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=2070&auto=format&fit=crop"
            alt="Commercial airplane wing over clouds at dusk"
            className="hero-img"
          />
          <div className="hero-overlay"></div>
        </motion.div>

        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span> Next-Generation Safety Analytics
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-title"
          >
            Illuminating the Truth <br /> Behind the Data.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-subtitle-light"
          >
            ApsaAero LLC provides enterprise-grade flight data monitoring (FOQA), independent hardware-level accident investigation, and comprehensive regulatory readouts for global aviation and maritime operations.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hero-actions"
          >
            <Link href="/services/software" className="btn-primary-hero">
              Explore Our Services <ArrowRight className="ml-2" size={18} />
            </Link>
            <Link href="/contact" className="btn-secondary-hero">
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="trust-banner">
        <div className="trust-container">
          <p className="trust-text">Delivering certified data insights for commercial fleets, regulatory bodies, and legal teams worldwide.</p>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="services-section">
        <div className="section-wrapper">
          <div className="services-header">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-title dark-text"
            >
              Comprehensive Data Solutions
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-description"
            >
              From routine annual parameter verifications to chip-off data recovery from destroyed hardware, our engineering team manages the entire data lifecycle.
            </motion.p>
          </div>

          <div className="services-grid">
            
            {/* Service Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="service-card"
            >
              <div className="service-card-image">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="Flight Data Software UI Dashboard" />
              </div>
              <div className="service-card-content">
                <div className="service-icon"><Activity size={24} /></div>
                <h3>Lumina Flight Software (FOQA/FDM)</h3>
                <p>Deploy our advanced web-based suite for high-speed retrospective querying, automated safety dashboards, and photorealistic 3D flight animation reconstructions.</p>
                <Link href="/services/software" className="service-link">View Platform Details <ChevronRight size={16} /></Link>
              </div>
            </motion.div>

            {/* Service Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="service-card"
            >
              <div className="service-card-image">
                <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop" alt="Hardware chip recovery lab" />
              </div>
              <div className="service-card-content">
                <div className="service-icon"><HardDrive size={24} /></div>
                <h3>Hardware Recovery & Labs</h3>
                <p>Pioneering the Memory Access Retrieval System (MARS) to physically bypass destroyed interface controllers, reading raw hex data directly from damaged memory boards.</p>
                <Link href="/services/investigation" className="service-link">Explore Lab Services <ChevronRight size={16} /></Link>
              </div>
            </motion.div>

            {/* Service Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="service-card"
            >
              <div className="service-card-image">
                <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" alt="Aviation regulatory compliance engineering" />
              </div>
              <div className="service-card-content">
                <div className="service-icon"><ShieldCheck size={24} /></div>
                <h3>Regulatory Readouts (FDR/CVR)</h3>
                <p>Authorized maintenance audits for annual compliance, initial aircraft integrations, and rapid 24/7 Aircraft-on-Ground (AOG) e-read return-to-service checks.</p>
                <Link href="/services/regulatory-readouts" className="service-link">View AMO Clearances <ChevronRight size={16} /></Link>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Feature Showcase / Why Choose Us */}
      <section className="why-choose-us">
        <div className="wcu-bg-glow"></div>
        <div className="section-wrapper feature-split">
          <div className="feature-text">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="section-title text-left text-white"
            >
              Objective Marine &<br />Aerospace Analytics
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="feature-desc text-light"
            >
               When a significant multi-million dollar incident occurs, standard operational logs fail to provide the exact physics-based reality of the event. ApsaAero provides complete investigative separation from internal pressures.
            </motion.p>
            <ul className="feature-list-modern">
              <motion.li
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="feature-item-modern"
              >
                <div className="feature-item-icon"><PlaneTakeoff size={22} /></div>
                <div className="feature-item-body">
                  <h4>Aircraft Accident Modeling</h4>
                  <span>Trajectory mapping and engineering unit transcription.</span>
                </div>
                <div className="feature-item-arrow"><ArrowRight size={16} /></div>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="feature-item-modern"
              >
                <div className="feature-item-icon"><Ship size={22} /></div>
                <div className="feature-item-body">
                  <h4>Marine VDR Analytics</h4>
                  <span>Hydro-dynamic graphing synchronized with severe weather telemetry.</span>
                </div>
                <div className="feature-item-arrow"><ArrowRight size={16} /></div>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className="feature-item-modern"
              >
                <div className="feature-item-icon"><PlayCircle size={22} /></div>
                <div className="feature-item-body">
                  <h4>Subject Matter Experts (SME Days)</h4>
                  <span>Deploy dedicated technical pilots and software engineers instantly.</span>
                </div>
                <div className="feature-item-arrow"><ArrowRight size={16} /></div>
              </motion.li>
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55 }}
            >
              <Link href="/services/consulting" className="btn-primary mt-4">Consult with our Experts</Link>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="feature-visual-stack"
          >
            <div className="feature-image-glow"></div>
            <div className="feature-image-frame">
              <img
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop"
                alt="Data analysts reviewing incident trajectories"
                className="feature-image"
              />
            </div>
            <div className="feature-stats-row">
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Global Response</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Independent</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">30+</span>
                <span className="stat-label">Years Experience</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
