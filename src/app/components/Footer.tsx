import { Link } from "react-router";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import spiceLogo from "@/assets/e19e47b11408a3d86de918679f0cbe4f82cdc6c0.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--spice-black)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <img
              src={spiceLogo}
              alt="Spice Media"
              className="h-16 w-auto brightness-0 invert"
            />
            <p className="text-gray-400 text-sm">
              Visual storytelling studio capturing life's most meaningful
              moments with clarity, emotion, and intention.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com/spicemedia"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[var(--spice-orange)] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/spicemedia"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[var(--spice-orange)] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/work"
                  className="text-gray-400 hover:text-[var(--spice-orange)] transition-colors"
                >
                  Our Work
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-[var(--spice-orange)] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-400 hover:text-[var(--spice-orange)] transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/pricing"
                  className="text-gray-400 hover:text-[var(--spice-orange)] transition-colors"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-gray-400 hover:text-[var(--spice-orange)] transition-colors"
                >
                  Journal
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Wedding Photography</li>
              <li>Cultural Ceremonies</li>
              <li>Portrait Sessions</li>
              <li>Corporate Events</li>
              <li>Family Photography</li>
              <li>Videography</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2 text-gray-400">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Mitunguu, Meru County, Kenya</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} className="flex-shrink-0" />
                <a
                  href="tel:+254700000000"
                  className="text-gray-400 hover:text-[var(--spice-orange)] transition-colors"
                >
                  +254 700 000 000
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} className="flex-shrink-0" />
                <a
                  href="mailto:info@spicemedia.co.ke"
                  className="text-gray-400 hover:text-[var(--spice-orange)] transition-colors"
                >
                  info@spicemedia.co.ke
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} Spice Media. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
