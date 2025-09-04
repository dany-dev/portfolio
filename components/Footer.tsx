'use client';

import { Github, Linkedin, Mail, Heart, Code2 } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com',
      label: 'GitHub'
    },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/daniyalhussainsiddiqui/',
      label: 'LinkedIn'
    },
    {
      icon: Mail,
      href: 'mailto:dhussainsiddiqui18@gmail.com',
      label: 'Email'
    }
  ];

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-3 mb-6 md:mb-0">
            <div className="p-2 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-lg">
              <Code2 className="w-6 h-6 text-blue-400" />
            </div>
            <span className="text-xl font-bold text-white">Daniyal Hussain</span>
          </div>

          <div className="flex items-center gap-6 mb-6 md:mb-0">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all duration-300 transform hover:scale-110"
                aria-label={link.label}
              >
                <link.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800 text-center">
          <p className="flex items-center justify-center gap-2 text-slate-400">
            <span>© {currentYear} Daniyal Hussain. Made with</span>
            <Heart className="w-4 h-4 text-red-400 fill-current" />
            <span>and lots of coffee.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}