"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldAlert, Ship, Database, MonitorPlay, BarChart3, CloudCog, Settings, Wrench, RefreshCw, HardDrive, Users, Activity } from "lucide-react";
import "./services.css";

export default function ServicesPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <main className="services-page">
      {/* Header section with Marine Image bg */}
      <section className="services-hero">
        <div className="services-hero-bg">
          <Image
            src="/marine_investigation_1773060029055.png"
            alt="Vast ocean representing marine & aviation exploration"
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
          <div className="services-overlay"></div>
        </div>
        <div className="services-hero-content section-wrapper">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="services-title"
          >
            Our Elite Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="services-subtitle"
          >
            Comprehensive analytics, hardware recovery, and independent investigations across the aerospace and maritime industries.
          </motion.p>
        </div>
      </section>

      {/* Services Listing Tabular/Grid Design */}
      <section className="section-wrapper">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="services-detail-list"
        >
          {/* Category: Accident Investigation & Data Recovery */}
          <motion.div variants={itemVariants} className="service-category" id="aviation">
            <h2 className="category-title">
               <ShieldAlert className="inline-icon" /> Accident Investigation & Data Recovery
            </h2>
            <div className="service-items">
              <div className="service-glass-item">
                <div className="service-header">
                  <ShieldAlert size={24} className="icon" />
                  <h3>Aviation Accident Investigation</h3>
                </div>
                <p>Technical support for aviation accidents, incidents, and legal proceedings drawing from decades of global TSB / NTSB experience.</p>
              </div>
              
              <div className="service-glass-item" id="marine">
                <div className="service-header">
                  <Ship size={24} className="icon" />
                  <h3>Marine Investigation</h3>
                </div>
                <p>Specialized independent investigation and scientific analytics services designed specifically for complex marine-related incidents and accidents.</p>
              </div>

              <div className="service-glass-item">
                <div className="service-header">
                  <HardDrive size={24} className="icon" />
                  <h3>Flight Recorder Labs (MARS)</h3>
                </div>
                <p>Industry pioneers in data recovery from severely crash-damaged flight recorders at the memory board and chip level.</p>
              </div>

              <div className="service-glass-item">
                <div className="service-header">
                  <Database size={24} className="icon" />
                  <h3>Replay & Investigation Services</h3>
                </div>
                <p>Independent FDR/CVR readouts, high-fidelity flight animations, and CVR audio analysis for ongoing incident investigations.</p>
              </div>
            </div>
          </motion.div>

          {/* Category: Flight Data Software */}
          <motion.div variants={itemVariants} className="service-category" id="software">
            <h2 className="category-title">
               <MonitorPlay className="inline-icon" /> Flight Data Software (Lumina Suite)
            </h2>
            <div className="service-items">
              <div className="service-glass-item">
                <div className="service-header">
                  <CloudCog size={24} className="icon" />
                  <h3>lumina|fda (FDM / FOQA)</h3>
                </div>
                <p>Modern web-based flight data monitoring software featuring rapid retrospective querying in seconds, predictive dashboards, and custom event definitions.</p>
              </div>

              <div className="service-glass-item">
                <div className="service-header">
                  <BarChart3 size={24} className="icon" />
                  <h3>lumina|2d</h3>
                </div>
                <p>A highly sophisticated engineering analysis tool for 2D plotting, tabular viewing, and deep-dive single-flight analysis for safety investigators.</p>
              </div>
              
              <div className="service-glass-item">
                <div className="service-header">
                  <MonitorPlay size={24} className="icon" />
                  <h3>lumina|3d</h3>
                </div>
                <p>Advanced 3D flight animation module utilizing web-based Cesium and X-Plane for photorealistic environments and accurate replica instrumentation.</p>
              </div>

              <div className="service-glass-item">
                <div className="service-header">
                  <Activity size={24} className="icon" />
                  <h3>lumina|E3</h3>
                </div>
                <p>An optional, integrated software module specifically focused on aircraft fuel efficiency, environmental impact, and performance cost savings analysis.</p>
              </div>
            </div>
          </motion.div>

          {/* Category: Regulatory Readouts */}
          <motion.div variants={itemVariants} className="service-category" id="amo">
            <h2 className="category-title">
               <Settings className="inline-icon" /> Regulatory Readouts (AMO)
            </h2>
            <div className="service-items">
               <div className="service-glass-item">
                <div className="service-header">
                  <RefreshCw size={24} className="icon" />
                  <h3>Annual Maintenance Readouts</h3>
                </div>
                <p>Routine regulatory readouts and authorized maintenance for FDR, CVR, and DLR models on commercial, corporate, fixed, and rotary-wing fleets.</p>
              </div>

              <div className="service-glass-item">
                <div className="service-header">
                  <Wrench size={24} className="icon" />
                  <h3>Initial Installation & Certification</h3>
                </div>
                <p>End-to-end support for the certification, configuration, and initial return-to-service of newly installed on-board flight recorders.</p>
              </div>

              <div className="service-glass-item">
                <div className="service-header">
                  <Settings size={24} className="icon" />
                  <h3>AOG (Aircraft on Ground) Services</h3>
                </div>
                <p>Expedited, high-priority flight recorder readout services for grounded aircraft requiring an immediate, certified return to service.</p>
              </div>
            </div>
          </motion.div>

          {/* Category: Consulting */}
          <motion.div variants={itemVariants} className="service-category" id="consulting">
            <h2 className="category-title">
               <Users className="inline-icon" /> Consulting Services
            </h2>
            <div className="service-items">
              <div className="service-glass-item">
                <div className="service-header">
                  <Users size={24} className="icon" />
                  <h3>Subject-Matter-Expert (SME) Days</h3>
                </div>
                <p>On-demand, direct access to technical pilots, aerospace engineers, and fuel/performance engineers to seamlessly augment your organization's internal capabilities.</p>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </section>
    </main>
  );
}
