import React from 'react';
import { motion } from 'framer-motion';

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerColumns: FooterColumn[] = [
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '#team' },
        { label: 'Team', href: '#team' },
        { label: 'Careers', href: '#contact' },
      ],
    },
    {
      title: 'Product',
      links: [
        { label: 'Supplier IQ', href: '#solution' },
        { label: 'Features', href: '#product' },
        { label: 'Technology', href: '#technology' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Blog', href: '#contact' },
        { label: 'Case Studies', href: '#contact' },
        { label: 'Documentation', href: '#contact' },
      ],
    },
    {
      title: 'Contact',
      links: [
        { label: 'info@lumaralabs.eu', href: 'mailto:info@lumaralabs.eu', external: true },
        { label: 'Request Demo', href: '#contact' },
      ],
    },
  ];

  const legalLinks: FooterLink[] = [
    { label: 'Privacy Policy', href: '#contact' },
    { label: 'Terms of Service', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        const offsetTop = (element as HTMLElement).offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth',
        });
      }
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, external?: boolean) => {
    if (!external && href.startsWith('#')) {
      e.preventDefault();
      scrollToSection(href);
    }
  };

  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {footerColumns.map((column, index) => (
            <motion.div
              key={column.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="text-xs sm:text-sm font-semibold text-white uppercase tracking-wider mb-3 sm:mb-4">
                {column.title}
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href, link.external)}
                      className="text-neutral-300 hover:text-primary-400 transition-colors duration-200 text-xs sm:text-sm inline-block py-1 min-h-[44px] flex items-center"
                      {...(link.external && {
                        target: '_blank',
                        rel: 'noopener noreferrer',
                      })}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-neutral-700 mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-center md:text-left">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, '#hero')}
              className="flex items-center group min-h-[44px]"
              aria-label="Lumara Labs Home"
            >
              <img 
                src="/images/lumara-logo.png" 
                alt="Lumara Labs" 
                className="h-16 sm:h-20 md:h-24 w-auto group-hover:scale-105 transition-transform duration-200"
              />
            </a>
          </motion.div>

          {/* Legal Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center space-x-4 sm:space-x-6"
          >
            {legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-xs sm:text-sm text-neutral-400 hover:text-primary-400 transition-colors duration-200 py-2 min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xs sm:text-sm text-neutral-400"
          >
            © {currentYear} Lumara Labs. All rights reserved.
          </motion.div>
        </div>
      </div>
    </footer>
  );
};
