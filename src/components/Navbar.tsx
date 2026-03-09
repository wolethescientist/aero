"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <Link href="/" className="logo">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#0056b3"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="logo-icon"
          >
            <path d="M12 2L2 12l10 10 10-10L12 2z" />
            <path d="M12 12l5-5-5-5" />
            <path d="M12 12l-5 5 5 5" />
          </svg>
          <span className="logo-text">ApsaAero LLC</span>
        </Link>
        
        <div className="nav-links desktop-only">
          <Link href="/">Home</Link>
          
          <div 
            className="dropdown-wrapper" 
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button className="dropdown-trigger" onClick={() => setDropdownOpen(!dropdownOpen)}>
              Services <ChevronDown size={16} className={`dropdown-icon ${dropdownOpen ? "open" : ""}`} />
            </button>
            <div className={`dropdown-menu ${dropdownOpen ? "active" : ""}`}>
              <Link href="/services/investigation" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                <div className="dropdown-content">
                  <span className="dropdown-title">Aviation & Marine Investigation</span>
                  <span className="dropdown-desc">Expert incident analysis & data recovery.</span>
                </div>
                <ChevronRight size={16} />
              </Link>
              <Link href="/services/software" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                <div className="dropdown-content">
                  <span className="dropdown-title">Flight Data Software (Lumina)</span>
                  <span className="dropdown-desc">Advanced FDM, FOQA, & 3D animations.</span>
                </div>
                <ChevronRight size={16} />
              </Link>
              <Link href="/services/regulatory-readouts" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                <div className="dropdown-content">
                  <span className="dropdown-title">Regulatory Readouts</span>
                  <span className="dropdown-desc">Annual maintenance & initial certifications.</span>
                </div>
                <ChevronRight size={16} />
              </Link>
              <Link href="/services/consulting" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                <div className="dropdown-content">
                  <span className="dropdown-title">Consulting (SME Days)</span>
                  <span className="dropdown-desc">Direct access to technical pilots & engineers.</span>
                </div>
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>

          <Link href="/about">About Us</Link>
          <Link href="/contact" className="btn-contact">Contact Us</Link>
        </div>

        <button 
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <Link href="/" className="mobile-link" onClick={() => setMenuOpen(false)}>Home</Link>
          <div className="mobile-dropdown-group">
            <div className="mobile-dropdown-header">Services</div>
            <div className="mobile-dropdown-links">
              <Link href="/services/investigation" className="mobile-sublink" onClick={() => setMenuOpen(false)}>Aviation & Marine Investigation</Link>
              <Link href="/services/software" className="mobile-sublink" onClick={() => setMenuOpen(false)}>Flight Data Software (Lumina)</Link>
              <Link href="/services/regulatory-readouts" className="mobile-sublink" onClick={() => setMenuOpen(false)}>Regulatory Readouts</Link>
              <Link href="/services/consulting" className="mobile-sublink" onClick={() => setMenuOpen(false)}>Consulting / SME Days</Link>
            </div>
          </div>
          <Link href="/about" className="mobile-link" onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link href="/contact" className="btn-contact-mobile" onClick={() => setMenuOpen(false)}>Contact Us</Link>
        </div>
      )}
    </nav>
  );
}
