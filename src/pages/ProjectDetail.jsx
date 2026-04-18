import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageTransition from '@/components/PageTransition'
import { projects } from '@/data/projects'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <PageTransition>
        <div className="max-w-4xl mx-auto px-6 pt-32 pb-24 text-center">
          <h1 className="font-heading text-3xl font-bold text-text-primary mb-4">
            Project Not Found
          </h1>
          <Link to="/projects" className="btn-primary">
            Back to Projects
          </Link>
        </div>
      </PageTransition>
    )
  }

  const { title, stack, description, details, status, github, demo, paper } = project

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-24">
        {/* Back */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-text-muted hover:text-text-primary text-sm mb-10 transition-colors group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">&larr;</span>
          All Projects
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            {status === 'in-progress' && (
              <span className="tag-gold text-xs px-2.5 py-1 rounded-full">In Progress</span>
            )}
            {status === 'completed' && (
              <span className="tag text-xs px-2.5 py-1 rounded-full border-green-800/50 text-green-500 bg-green-500/5">
                Completed
              </span>
            )}
          </div>
          <h1 className="font-heading text-4xl font-bold text-text-primary mb-3">{title}</h1>
          <p className="text-text-muted text-lg">{description}</p>
        </motion.div>

        {/* Stack */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {stack.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-border mb-10" />

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-10"
        >
          <h2 className="font-heading text-lg font-semibold text-text-primary mb-4">
            Overview
          </h2>
          <p className="text-text-muted leading-relaxed">{details}</p>
        </motion.div>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-3"
        >
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              GitHub &rarr;
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Live Demo &rarr;
            </a>
          )}
          {paper && (
            <a href={paper} download className="btn-outline">
              Download Report &rarr;
            </a>
          )}
        </motion.div>
      </div>
    </PageTransition>
  )
}
