'use client';

import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 border-t border-cyan-500/10 glass">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Left side - Logo and tagline */}
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 20, scale: 1.1 }}
              className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-magenta-500 p-2"
            >
              <Zap className="w-full h-full text-white" />
            </motion.div>
            <div>
              <p className="text-white font-bold">Sri Sai Charan Kumar</p>
              <p className="text-xs text-gray-400">Product Manager | AI Enthusiast</p>
            </div>
          </div>

          {/* Center - Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-sm text-gray-400"
          >
            © {currentYear} All rights reserved. Crafted with <span className="text-cyan-400">✨</span>
          </motion.p>

          {/* Right side - Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center gap-6"
          >
            <a
              href="#about"
              className="text-sm text-gray-400 hover:text-cyan-400 transition-colors"
            >
              Privacy
            </a>
            <a
              href="#about"
              className="text-sm text-gray-400 hover:text-cyan-400 transition-colors"
            >
              Terms
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom decorative line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-8 h-px bg-gradient-to-r from-cyan-500 via-magenta-500 to-transparent"
        />
      </div>
    </footer>
  );
}
