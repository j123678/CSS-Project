/* 
 *  Done By: Student ID: S10267388H 
 *  Student Name: Joel Tan 
 *  Implemented: Full development of the page, including layout, design, and functionality. 
 */

"use client"; // Ensures this is a Client Component

// Import required dependencies
import { useState, useEffect } from "react"; // ✅ Fixes "useState is not defined" error
import "./globals.css"; // ✅ Import global styles
import Link from "next/link"; // ✅ Import Link component for navigation

// RootLayout component defines the overall layout
export default function RootLayout({ children }) {
  // Prevents hydration errors using state
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // Ensures content is only rendered on the client side
  }, []);

  if (!isClient) return null; // Prevents rendering mismatched server content

  return (
    <html suppressHydrationWarning lang="en"> {/* ✅ Fixes hydration issues */}
      <body>
        
        {/* Navigation Bar */}
        <nav className="navbar">
          <div className="nav-container">
            
            {/* Website Logo */}
            <div className="nav-logo">
              <Link href="/">HuYaverse Games Hub</Link> {/* Clicking redirects to homepage */}
            </div>

            {/* Navigation Links */}
            <div className="nav-links">
              <Link href="/">Home</Link>
              <Link href="/news">News</Link>
              <Link href="/videos">Videos</Link>
              <Link href="/streams">Live Streams</Link>
              <Link href="/community">Community</Link>
            </div>
          </div>
        </nav>

        {/* Main Content Section */}
        <main>{children}</main>

        {/* Footer Section */}
        <footer className="footer">
          <div className="subscribe">
            <h2>Subscribe for the Latest News</h2>
            <p>Stay updated with the latest information, character news, and in-game events.</p>
            
            {/* Subscription Input */}
            <div className="subscribeForm">
              <input type="email" placeholder="Enter your email" /> {/* Email input field */}
              <button>Subscribe Now</button> {/* Subscribe button */}
            </div>
          </div>

          {/* Footer Links */}
          <div className="footerLinks">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
            <Link href="#">About Us</Link>
            <Link href="#">Contact Us</Link>
            <Link href="#">Help Center</Link>
          </div>

          {/* Copyright Text */}
          <p className="copyright">© 2025 HuYaverse. All Rights Reserved.</p> {/* Displays copyright notice */}
          
        </footer>

      </body>
    </html>
  );
}
