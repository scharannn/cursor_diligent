'use client';

import { motion } from 'framer-motion';

const skillCategories = [
  {
    category: 'Product',
    color: 'from-cyan-500 to-blue-500',
    skills: ['Requirement Gathering', 'Feature Prioritization', 'Workflow Optimization', 'UAT Testing', 'Agile & Scrum', 'Jira'],
  },
  {
    category: 'Analytics',
    color: 'from-magenta-500 to-pink-500',
    skills: ['Power BI', 'Excel', 'SQL Basics', 'Product Metrics', 'Funnel Analysis', 'A/B Testing'],
  },
  {
    category: 'Design',
    color: 'from-green-500 to-emerald-500',
    skills: ['Figma', 'Wireframing', 'UX Flows', 'Stakeholder Management', 'User Research', 'Prototyping'],
  },
  {
    category: 'AI & Technical',
    color: 'from-yellow-500 to-orange-500',
    skills: ['Generative AI', 'LangChain', 'FAISS', 'Hugging Face', 'APIs', 'Python', 'Pandas', 'NumPy'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const categoryVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const skillVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4 },
  },
  hover: {
    scale: 1.05,
    boxShadow: '0 10px 25px rgba(0, 212, 255, 0.3)',
  },
};

export function Skills() {
  return (
    <section id="skills" className="relative py-20 md:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Skills & Expertise</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-magenta-500 rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((skillCat, index) => (
            <motion.div
              key={index}
              variants={categoryVariants}
              className="glass p-6 md:p-8 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-colors"
            >
              <h3 className={`text-2xl font-bold bg-gradient-to-r ${skillCat.color} bg-clip-text text-transparent mb-6`}>
                {skillCat.category}
              </h3>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3"
              >
                {skillCat.skills.map((skill, idx) => (
                  <motion.span
                    key={idx}
                    variants={skillVariants}
                    whileHover="hover"
                    className="px-4 py-2 bg-gradient-to-br from-cyan-500/10 to-magenta-500/10 text-cyan-300 rounded-lg border border-cyan-500/30 hover:border-cyan-500/60 transition-all font-medium text-sm"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
