import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";


import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-white text-gray">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Section */}
          <div>
            <h2 className="text-2xl font-bold text-gray">
              Rozagar<span className="text-blue-500">Setu</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray">
              RozagarSetu connects job seekers with the right opportunities
              and helps employers find the right talent. Build your future
              with us.
            </p>

            <div className="mt-5 flex gap-4">
              <a
                href="#"
                aria-label="Facebook"
                className="rounded-full bg-blue-500 p-3 transition  text-white"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="rounded-full  p-3 transition bg-pink-600 text-white"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="rounded-full  p-3 transition bg-blue-700 text-white"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                aria-label="X"
                className="rounded-full  p-3 transition bg-black text-white"
              >
                <FaXTwitter />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a href="/" className="transition hover:text-blue-400">
                  Home
                </a>
              </li>
              <li>
                <a href="/jobs" className="transition hover:text-blue-400">
                  Find Jobs
                </a>
              </li>
              <li>
                <a
                  href="/categories"
                  className="transition hover:text-blue-400"
                >
                  Job Categories
                </a>
              </li>
              <li>
                <a href="/about" className="transition hover:text-blue-400">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="transition hover:text-blue-400">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* For Job Seekers */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              For Job Seekers
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="/register"
                  className="transition hover:text-blue-400"
                >
                  Create an Account
                </a>
              </li>
              <li>
                <a
                  href="/jobs"
                  className="transition hover:text-blue-400"
                >
                  Browse Jobs
                </a>
              </li>
              <li>
                <a
                  href="/profile"
                  className="transition hover:text-blue-400"
                >
                  My Profile
                </a>
              </li>
              <li>
                <a
                  href="/saved-jobs"
                  className="transition hover:text-blue-400"
                >
                  Saved Jobs
                </a>
              </li>
              <li>
                <a
                  href="/help"
                  className="transition hover:text-blue-400"
                >
                  Help & Support
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Contact Us
            </h3>

            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-blue-400" />
                <span>India</span>
              </li>

              <li className="flex items-start gap-3">
                <FaEnvelope className="mt-1 shrink-0 text-blue-400" />
                <a
                  href="mailto:support@rozagarsetu.com"
                  className="break-all transition hover:text-blue-400"
                >
                  support@rozagarsetu.com
                </a>
              </li>

              <li className="flex items-start gap-3">
                <FaPhoneAlt className="mt-1 shrink-0 text-blue-400" />
                <a
                  href="tel:+910000000000"
                  className="transition hover:text-blue-400"
                >
                  Contact Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 border-t border-slate-800 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-gray-400 md:flex-row md:text-left">
            <p>
              © {new Date().getFullYear()} RozagarSetu. All rights reserved.
            </p>

            <div className="flex flex-wrap justify-center gap-5">
              <a
                href="/privacy-policy"
                className="transition hover:text-blue-400"
              >
                Privacy Policy
              </a>

              <a
                href="/terms"
                className="transition hover:text-blue-400"
              >
                Terms & Conditions
              </a>

              <a
                href="/disclaimer"
                className="transition hover:text-blue-400"
              >
                Disclaimer
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;