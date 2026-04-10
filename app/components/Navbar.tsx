"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/" },
  { name: "Contact", href: "/" },
  { name: "Blog", href: "/" },
  { name: "Careers", href: "/" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative z-50 bg-white">
      <div className="container mx-auto px-6 py-6 lg:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative h-5 w-[139px]">
            <Image
              src="/images/logo-dark.svg"
              alt="Digitalbank Logo"
              fill
              className="object-contain"
              priority
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden space-x-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="group relative text-neutral-grayish-blue transition-colors hover:text-primary-dark-blue lg:py-6"
              >
                <span className="relative z-10">{link.name}</span>
                <span className="absolute bottom-0 left-0 h-1 w-full scale-x-0 bg-gradient-to-r from-primary-lime-green to-primary-bright-cyan transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </div>

          {/* Request Invite Button */}
          <button className="btn-gradient hidden lg:block">Request Invite</button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden"
            aria-label="Toggle menu"
          >
            <Image
              src={isOpen ? "/images/icon-close.svg" : "/images/icon-hamburger.svg"}
              alt="Menu"
              width={isOpen ? 18 : 24}
              height={isOpen ? 19 : 11}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 top-[80px] z-40 h-[calc(100vh-80px)] bg-gradient-to-b from-primary-dark-blue/70 to-transparent transition-opacity duration-300 lg:hidden ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Menu Box */}
      <div
        className={`absolute left-6 right-6 top-[88px] z-50 rounded-lg bg-white py-8 shadow-2xl transition-all duration-300 lg:hidden ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0 pointer-events-none"
          }`}
      >
        <ul className="flex flex-col items-center space-y-6">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className="text-lg font-medium text-primary-dark-blue"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
