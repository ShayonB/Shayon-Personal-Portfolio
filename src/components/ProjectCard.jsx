import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function ProjectCard({ project, index = 0 }) {
  const { slug, title, stack, description, status } = project

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.08 }}
    >
      <Link
        to={`/projects/${slug}`}
        className="card group flex flex-col gap-4 h-full hover:shadow-[0_0_24px_rgba(224,58,62,0.08)] block"
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading font-semibold text-text-primary group-hover:text-accent-red transition-colors text-lg leading-snug">
            {title}
          </h3>
          {status === 'in-progress' && (
            <span className="shrink-0 tag-gold text-xs px-2 py-0.5 rounded-full">
              In Progress
            </span>
          )}
        </div>

        <p className="text-text-muted text-sm leading-relaxed flex-1">{description}</p>

        <div className="flex flex-wrap gap-1.5 mt-auto">
          {stack.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-1.5 text-accent-red text-xs font-medium mt-1 group-hover:gap-3 transition-all">
          View Details
          <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
        </div>
      </Link>
    </motion.div>
  )
}
