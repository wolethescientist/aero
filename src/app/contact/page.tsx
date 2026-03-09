"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import "./contact.css";

export default function ContactPage() {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-bg">
          <img 
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=2074&auto=format&fit=crop" 
            alt="Contact us desk" 
            className="contact-hero-img" 
          />
          <div className="contact-hero-overlay"></div>
        </div>
        <div className="contact-hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="contact-title"
          >
            Get In Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="contact-subtitle"
          >
            Reach out to our engineering and support teams for inquiries, AOG services, or consulting engagements.
          </motion.p>
        </div>
      </section>

      <section className="section-wrapper contact-container">
        <div className="contact-grid">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-info"
          >
            <h2>Contact Information</h2>
            <p className="contact-info-desc">
              Whether you need rapid response data recovery, or you're looking to integrate our Lumina software suite into your organization's workflow—we are ready to assist you.
            </p>
            
            <div className="info-block">
              <div className="info-icon"><MapPin size={24} /></div>
              <div className="info-text">
                <h3>Our Headquarters</h3>
                <p>8 The Green Ste B<br />Dover, DE 19901<br />United States</p>
              </div>
            </div>

            <div className="info-block">
              <div className="info-icon"><Phone size={24} /></div>
              <div className="info-text">
                <h3>Phone</h3>
                <p>302-394-7463</p>
              </div>
            </div>

            <div className="info-block">
              <div className="info-icon"><Mail size={24} /></div>
              <div className="info-text">
                <h3>Email</h3>
                <p>info@apsaaero.com</p>
              </div>
            </div>
            
            <div className="aog-notice mt-4">
               <strong>AOG Priority:</strong> If this is an Aircraft-On-Ground emergency read-out request, please include "AOG" firmly in the subject line.
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-form-card"
          >
            <h2>Send us a Message</h2>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="John Doe" />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="john@company.com" />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" placeholder="How can we help you?" />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows={5} placeholder="Include brief details about your organization and requirements..."></textarea>
              </div>

              <button className="btn-primary form-submit" onClick={() => alert("This is a demo frontend. Form submission is not implemented.")}>
                Send Message <Send size={18} className="ml-2" />
              </button>
            </form>
          </motion.div>

        </div>
      </section>
    </main>
  );
}
