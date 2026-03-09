import Link from "next/link";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-glass">
      <div className="footer-container">
        <div className="footer-col">
          <div className="logo">
            {/* Same Logo SVG Placeholder */}
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="logo-icon"
            >
              <path d="M12 2L2 12l10 10 10-10L12 2z" />
              <path d="M12 12l5-5-5-5" />
              <path d="M12 12l-5 5 5 5" />
            </svg>
            <span>ApsaAero LLC</span>
          </div>
          <p className="footer-desc">
            Pioneering the future of aviation and marine data investigation, safety analytics, and advanced predictive maintenance.
          </p>
        </div>
        
        <div className="footer-col">
          <h3>Services</h3>
          <Link href="/services#aviation">Aviation Investigation</Link>
          <Link href="/services#marine">Marine Investigation</Link>
          <Link href="/services#software">Flight Data Software</Link>
          <Link href="/services#amo">Regulatory Readouts</Link>
        </div>

        <div className="footer-col">
          <h3>Company</h3>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/privacy">Privacy Policy</Link>
        </div>

        <div className="footer-col">
          <h3>Contact</h3>
          <p>Email: info@apsaaero.com</p>
          <p>Phone: 302-394-7463</p>
          <p>Address: 8 The Green Ste B, Dover, DE 19901</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} ApsaAero LLC. All rights reserved.</p>
      </div>
    </footer>
  );
}
