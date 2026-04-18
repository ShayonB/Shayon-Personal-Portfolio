import PageTransition from '@/components/PageTransition'
import AnimatedSection from '@/components/AnimatedSection'
import ProjectCard from '@/components/ProjectCard'
import { projects } from '@/data/projects'

export default function Projects() {
  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-24">
        <AnimatedSection className="mb-12">
          <p className="text-accent-red font-mono text-xs uppercase tracking-widest mb-3">
            My Work
          </p>
          <h1 className="section-heading mb-4">Projects</h1>
          <p className="text-text-muted text-base max-w-xl">
            A collection of projects spanning AI/ML, full-stack development, and data analysis.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </PageTransition>
  )
}
