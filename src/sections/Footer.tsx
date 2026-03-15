import { ArrowUpRight } from 'lucide-react';
import { toast } from 'sonner';

const footerLinks = {
  company: [
    { label: 'About Us', href: '#about' },
    { label: 'Careers', href: '#jobs' },
    { label: 'Press', href: '#about', isPlaceholder: true },
    { label: 'Blog', href: '#about', isPlaceholder: true },
  ],
  services: [
    { label: 'Job Search', href: '#jobs' },
    { label: 'Resume Building', href: '#services' },
    { label: 'Career Coaching', href: '#services' },
    { label: 'Interview Prep', href: '#services' },
  ],
  resources: [
    { label: 'Help Center', href: '#contact' },
    { label: 'Privacy Policy', href: '#', isDocument: true },
    { label: 'Terms of Service', href: '#', isDocument: true },
    { label: 'Contact', href: '#contact' },
  ],
};

export default function Footer() {
  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative pt-16 pb-8 overflow-hidden">
      {/* Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-3 mb-6">
              <img
                src="/logo.png"
                alt="BKS Career Growth"
                className="h-16 w-auto"
              />
            </a>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Empowering professionals to achieve their career goals through
              personalized guidance and industry connections.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Made with</span>
              <span className="text-orange-500">care</span>
              <span>for your career</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      if (link.isPlaceholder) {
                        toast.info(`${link.label} page is coming soon!`);
                      } else {
                        scrollToSection(link.href);
                      }
                    }}
                    className="text-muted-foreground hover:text-orange-500 transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-muted-foreground hover:text-orange-500 transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      if (link.isDocument) {
                        toast.info(`Opening ${link.label} document...`);
                      } else {
                        scrollToSection(link.href);
                      }
                    }}
                    className="text-muted-foreground hover:text-orange-500 transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} BKS Career Growth. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); toast.info('Opening Privacy Policy...'); }}
                className="text-sm text-muted-foreground hover:text-orange-500 transition-colors"
              >
                Privacy
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); toast.info('Opening Terms of Service...'); }}
                className="text-sm text-muted-foreground hover:text-orange-500 transition-colors"
              >
                Terms
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); toast.info('Opening Cookie Preferences...'); }}
                className="text-sm text-muted-foreground hover:text-orange-500 transition-colors"
              >
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
