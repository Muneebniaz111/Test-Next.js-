'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollPosition, setLastScrollPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPosition = window.scrollY;

      if (currentScrollPosition > lastScrollPosition && currentScrollPosition > 50) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }

      setLastScrollPosition(currentScrollPosition);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollPosition]);

  return (
    <nav className={`navbar ${isHidden ? 'hidden' : ''}`}>
      <div className="container-fluid px-4">
        <Link href="/" className="navbar-brand">
          <Image
            src="/Aqareo1.png"
            alt="AQAREO Icon"
            className="navbar-brand-icon"
            width={50}
            height={50}
          />
          <span className="navbar-brand-text">AQAREO</span>
        </Link>
        <div className="navbar-nav">
          <Link href="#search" className="nav-link">
            Search
          </Link>
          <Link href="#about" className="nav-link">
            About Us
          </Link>
          <Link href="#blog" className="nav-link">
            Blog
          </Link>
          <Link href="#contact" className="btn-contact">
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
}
