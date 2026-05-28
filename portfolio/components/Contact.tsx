'use client';

import { motion } from 'framer-motion';
import { Mail, Send, Code2, Share2, ExternalLink } from 'lucide-react';

const socialLinks = [
  {
    name: 'LinkedIn',
    icon: Send,
    url: 'https://linkedin.com',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'GitHub',
    icon: Code2,
    url: 'https://github.com',
    color: 'from-gray-700 to-gray-900',
  },
  {
    name: 'Twitter',
    icon: Share2,
    url: 'https://twitter.com',
    color: 'from-blue-400 to-cyan-400',
  },
  {
    name: 'Email',
    icon: Mail,
    url: 'mailto:contact@example.com',
    color: 'from-magenta-500 to-pink-500',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6 },
  },
};

export function Contact() {
  return (
    <section id="contact" className="relative py-20 md:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Let&apos;s Connect</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-magenta-500 rounded-full mx-auto mb-6" />
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            I&apos;m always open to interesting conversations about product management, AI, and innovation. Let&apos;s build something amazing together!
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-wrap justify-center gap-6"
        >
          {socialLinks.map((social, index) => {
            const IconComponent = social.icon;
            return (
              <motion.a
                key={index}
                variants={itemVariants}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  scale: 1.1,
                  boxShadow: `0 15px 35px rgba(0, 212, 255, 0.4)`,
                }}
                whileTap={{ scale: 0.95 }}
                className="glass p-6 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-all group"
              >
                <motion.div
                  whileHover={{ y: -5 }}
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${social.color} p-3 mb-3 mx-auto`}
                >
                  <IconComponent className="w-full h-full text-white" />
                </motion.div>
                <p className="text-sm font-semibold text-white text-center group-hover:text-cyan-300 transition-colors">
                  {social.name}
                </p>
                <ExternalLink className="w-4 h-4 text-cyan-400 mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            );
          })}
        </motion.div>

        {/* Email CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-4">Or send me an email directly:</p>
          <motion.a
            href="mailto:contact@example.com"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 212, 255, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-black font-bold rounded-lg hover:shadow-lg transition-shadow glass"
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
