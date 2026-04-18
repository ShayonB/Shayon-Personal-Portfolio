import { motion } from 'framer-motion'
import PageTransition from '@/components/PageTransition'
import AnimatedSection from '@/components/AnimatedSection'

const skills = {
  Languages: ['Python', 'Java', 'JavaScript', 'HTML/CSS', 'OCaml', 'C'],
  'Frameworks & Tools': [
    'React',
    'Node.js',
    'Firebase',
    'scikit-learn',
    'pandas',
    'XGBoost',
    'Streamlit',
    'Git',
    'Zustand',
  ],
  Concepts: [
    'Machine Learning',
    'RAG',
    'LLMs',
    'Data Analysis',
    'Full-Stack Development',
    'High-Performance Computing',
  ],
}

export default function About() {
  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        {/* Header */}
        <AnimatedSection className="mb-16">
          <p className="text-accent-red font-mono text-xs uppercase tracking-widest mb-3">
            About Me
          </p>
          <h1 className="section-heading mb-6">Who I Am</h1>
          <p className="text-text-muted text-base leading-relaxed max-w-2xl">
            I&apos;m a sophomore at the University of Maryland studying Computer Science, with a
            deep interest in AI engineering and machine learning. I love building systems that are
            both technically elegant and genuinely useful — from intelligent academic tools to
            climate research simulations.
          </p>
        </AnimatedSection>

        {/* Photo + Bio row */}
        <AnimatedSection className="flex flex-col sm:flex-row gap-10 items-start mb-16">
          {/* Photo placeholder */}
          <div className="shrink-0">
            <div className="w-36 h-36 rounded-full bg-card border-2 border-accent-red/30 flex items-center justify-center overflow-hidden">
              <span className="font-heading text-4xl font-bold text-accent-red">SB</span>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-text-primary mb-3">
              Shayon Biswas
            </h2>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              I&apos;m currently focused on building AI-powered applications and conducting
              climate research. My work spans from full-stack React apps with Firebase backends
              to ML pipelines trained on large Kaggle datasets.
            </p>
            <p className="text-text-muted text-sm leading-relaxed">
              As a Peer Learning Mentor in UMD&apos;s FIRE program, I&apos;ve also helped
              first-year students navigate research methods and data analysis — a role I find as
              rewarding as the research itself.
            </p>
          </div>
        </AnimatedSection>

        {/* Education */}
        <AnimatedSection className="mb-16">
          <h2 className="font-heading text-xl font-semibold text-text-primary mb-6 flex items-center gap-3">
            <span className="w-6 h-px bg-accent-red" />
            Education
          </h2>
          <div className="card">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div>
                <h3 className="font-semibold text-text-primary">University of Maryland, College Park</h3>
                <p className="text-text-muted text-sm mt-0.5">B.S. Computer Science</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-text-muted text-sm">Expected May 2027</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Skills */}
        <AnimatedSection className="mb-16">
          <h2 className="font-heading text-xl font-semibold text-text-primary mb-6 flex items-center gap-3">
            <span className="w-6 h-px bg-accent-red" />
            Skills
          </h2>
          <div className="flex flex-col gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <p className="text-text-muted text-xs font-mono uppercase tracking-wider mb-3">
                  {category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="tag"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Contact */}
        <AnimatedSection>
          <h2 className="font-heading text-xl font-semibold text-text-primary mb-6 flex items-center gap-3">
            <span className="w-6 h-px bg-accent-red" />
            Contact
          </h2>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://github.com/ShayonB"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/shayonbiswas"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              LinkedIn
            </a>
            <a href="mailto:sbiswas3@terpmail.umd.edu" className="btn-outline">
              sbiswas3@terpmail.umd.edu
            </a>
          </div>
        </AnimatedSection>
      </div>
    </PageTransition>
  )
}
