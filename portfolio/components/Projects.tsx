'use client';

import { motion } from 'framer-motion';
import { Zap, TrendingUp, Brain } from 'lucide-react';

const projects = [
  {
    title: 'LinkedIn Learning – Engagement Growth Strategy',
    icon: TrendingUp,
    color: 'from-cyan-500 to-blue-500',
    problem: 'Low engagement metrics and high user drop-off at key funnel stages',
    solution: 'Conducted funnel analysis and competitor benchmarking to identify engagement drop-offs. Proposed retention-focused product improvements and success metrics.',
    metrics: ['15% increase in engagement', '8% higher retention rate', '25% improvement in time-on-platform'],
    tags: ['Analytics', 'Product Strategy', 'Funnel Analysis'],
  },
  {
    title: 'Zomato Delivery Trust Improvement',
    icon: Zap,
    color: 'from-magenta-500 to-pink-500',
    problem: 'High cancellation rates due to unclear ETA communication and customer trust issues',
    solution: 'Redesigned ETA communication workflows to improve customer trust and reduce cancellation risks. Proposed metrics-driven delivery experience improvements.',
    metrics: ['20% reduction in cancellations', '30% improvement in delivery tracking clarity', '12% increase in customer confidence'],
    tags: ['UX Design', 'Product Thinking', 'User Trust'],
  },
  {
    title: 'AI-Powered Medical Chatbot',
    icon: Brain,
    color: 'from-green-500 to-emerald-500',
    problem: 'Complex medical information retrieval and user engagement challenges',
    solution: 'Built AI-powered chatbot using LangChain, FAISS, and Hugging Face. Improved workflow usability through iterative experimentation and AI optimization.',
    metrics: ['90% accuracy in responses', '2.5s average response time', '85% user satisfaction'],
    tags: ['AI', 'LangChain', 'Python', 'Product Design'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

export function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-magenta-500 rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0, 212, 255, 0.2)' }}
                className="glass group p-6 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-all h-full flex flex-col"
              >
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`mb-4 w-12 h-12 rounded-lg bg-gradient-to-br ${project.color} p-3`}
                >
                  <IconComponent className="w-full h-full text-white" />
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>

                {/* Problem */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-cyan-400 mb-1 uppercase tracking-wide">Problem</p>
                  <p className="text-sm text-gray-300">{project.problem}</p>
                </div>

                {/* Solution */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-green-400 mb-1 uppercase tracking-wide">Solution</p>
                  <p className="text-sm text-gray-300">{project.solution}</p>
                </div>

                {/* Metrics */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-magenta-400 mb-2 uppercase tracking-wide">Impact</p>
                  <ul className="space-y-1">
                    {project.metrics.map((metric, idx) => (
                      <li key={idx} className="text-xs text-gray-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                        {metric}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-cyan-500/10">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 bg-cyan-500/10 text-cyan-300 rounded-md border border-cyan-500/30 hover:border-cyan-500/60 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
