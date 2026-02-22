import Link from "next/link";
import { Leaf, Globe, Share2, Rss } from "lucide-react";

const footerLinks = {
  explore: [
    { href: "/remedies", label: "Browse Herbs" },
    { href: "/diseases", label: "Symptom Checker" },
    { href: "/about", label: "Ayurveda" },
    { href: "/about", label: "TCM" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/about", label: "Expert Board" },
    { href: "/about", label: "Careers" },
    { href: "/about", label: "Contact" },
  ],
  legal: [
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
    { href: "#", label: "Medical Disclaimer" },
    { href: "#", label: "Cookie Policy" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-surface-border bg-dark">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="rounded-lg bg-primary/10 p-2">
                <Leaf className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xl font-bold text-white">
                Herbal<span className="text-primary">Wisdom</span>
              </span>
            </Link>
            <p className="text-sm text-dark-400 leading-relaxed">
              Connecting you with nature&apos;s pharmacy. Discover holistic healing traditions
              backed by modern research.
            </p>
            <div className="flex gap-3">
              <a href="#" className="rounded-lg bg-surface-light p-2 text-dark-400 hover:text-primary hover:bg-surface-lighter transition-colors">
                <Globe className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-lg bg-surface-light p-2 text-dark-400 hover:text-primary hover:bg-surface-lighter transition-colors">
                <Share2 className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-lg bg-surface-light p-2 text-dark-400 hover:text-primary hover:bg-surface-lighter transition-colors">
                <Rss className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-dark-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-dark-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-dark-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-surface-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-dark-500">
            © 2024 HerbalWisdom Inc. All rights reserved.
          </p>
          <p className="text-xs text-dark-500 text-center">
            Disclaimer: Content is for informational purposes only and is not medical advice. Always consult a healthcare professional.
          </p>
        </div>
      </div>
    </footer>
  );
}
